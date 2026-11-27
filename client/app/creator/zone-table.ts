/**
 * KL11: the finite VTIMEZONE table of one exported TZID.
 *
 * The generator writes `DTSTART;TZID=<zone>:<wall digits>` but emits no
 * VTIMEZONE of its own, so every exported calendar names a zone it never
 * defines (RFC 5545 §3.6.5). This module supplies the missing definition from
 * the runtime zone data that also backs `Intl`, which is the transition source
 * selected in the KL11-A1 study: no dependency, no bundled copy of tzdata and
 * no refresh obligation beyond the platform the app already runs on.
 *
 * One table serves both purposes the export needs:
 * - its validated `ZoneRules` resolve wall times while the plan is serialized,
 *   so a value is never written without the offsets that read it back;
 * - its VTIMEZONE text is handed to the generator, so a consumer resolves the
 *   very same observances instead of inventing a table of its own.
 *
 * The table is *finite*: one anchor observance at the window start plus one
 * observance per measured change, each with DTSTART, TZOFFSETFROM and
 * TZOFFSETTO and no RRULE, RDATE or TZNAME. Finiteness is deliberate. A
 * recurrence rule inside VTIMEZONE forces every consumer to expand it, and the
 * rules differ in how they treat the years outside it; a list of the measured
 * changes means the export states exactly what it measured and nothing else.
 */
import {
  DateBoundaryError,
  instantFromDate,
  resolveNamed,
  wallFromModel,
  zoneRules,
  type OffsetSegment,
  type ZoneRules
} from '../shared/date-boundary';
import { instantOfWall } from '../shared/wall-clock';
import type { PreparedEvent } from './export-plan';

const DAY = 86400000;
const SECOND = 1000;
/**
 * Sampling step of the change scan. Every IANA transition of the eras the
 * model can reach is further than a day from the next one, and the bisection
 * that follows each detection recovers the exact second either way.
 */
const STEP = DAY;
/**
 * Slack around the used instants. Both ends of {@link ZoneRules}' wall corridor
 * shrink by an offset, so a two-day margin keeps a start or end that sits
 * within 26 hours of the window edge representable.
 */
const PAD = 2 * DAY;
/** Last window end; keeps every observance DTSTART a four-digit year. */
const LIMIT = Date.UTC(9999, 11, 30);
/** Provenance recorded on the rules; the study's selected source, name only. */
const SOURCE = 'runtime ICU (Intl.DateTimeFormat longOffset)';

/** A finite table and the VTIMEZONE text that publishes it. */
export interface ZoneTable {
  readonly timezone: string;
  /** Covered instants, inclusive start and exclusive end. */
  readonly from: number;
  readonly to: number;
  readonly rules: ZoneRules;
  readonly vtimezone: string;
}

/**
 * An ICU-backed offset reader, in milliseconds east of UTC.
 *
 * `longOffset` is the only `Intl` shape that reports the offset itself rather
 * than a localized name, and it reports seconds for zones whose historical
 * offsets were not whole minutes. `GMT` alone is zero, which is what ICU prints
 * for UTC and for a zone at +00:00.
 */
function offsetReader(timezone: string): (instant: number) => number {
  let format: Intl.DateTimeFormat;
  try {
    format = new Intl.DateTimeFormat('en-US', {timeZone: timezone, timeZoneName: 'longOffset'});
  } catch {
    // A name ICU does not know is a rules error, never a silent +00:00 table.
    throw new DateBoundaryError('INVALID_RULES');
  }
  const reader = format;
  return (instant: number): number => {
    const name = reader.formatToParts(new Date(instant))
      .find(part => part.type === 'timeZoneName')?.value ?? '';
    const match = /^GMT(?:([+-])(\d{2}):(\d{2})(?::(\d{2}))?)?$/.exec(name);
    if (match === null) {
      throw new DateBoundaryError('INVALID_RULES');
    }
    if (match[1] === undefined) {
      return 0;
    }
    const milliseconds = Number(match[2]) * 3600000 + Number(match[3]) * 60000
      + Number(match[4] ?? '0') * SECOND;
    return match[1] === '-' ? -milliseconds : milliseconds;
  };
}

const segment = (start: number, end: number, offsetMilliseconds: number): OffsetSegment => ({
  start: instantFromDate(new Date(start)),
  end: instantFromDate(new Date(end)),
  offsetMilliseconds
});

const offsetText = (milliseconds: number): string => {
  const total = Math.round(Math.abs(milliseconds) / SECOND);
  const pad = (value: number): string => String(value).padStart(2, '0');
  const seconds = total % 60;
  return (milliseconds < 0 ? '-' : '+') + pad(Math.floor(total / 3600))
    + pad(Math.floor((total % 3600) / 60)) + (seconds === 0 ? '' : pad(seconds));
};

/** `YYYYMMDDTHHmmss` of an instant read at a fixed offset, as an observance DTSTART. */
const localText = (instant: number, offsetMilliseconds: number): string => {
  const value = new Date(instant + offsetMilliseconds);
  const pad = (component: number): string => String(component).padStart(2, '0');
  const year = String(value.getUTCFullYear()).padStart(4, '0');
  if (year.length !== 4) {
    throw new DateBoundaryError('INVALID_RULES');
  }
  return year + pad(value.getUTCMonth() + 1) + pad(value.getUTCDate())
    + 'T' + pad(value.getUTCHours()) + pad(value.getUTCMinutes()) + pad(value.getUTCSeconds());
};

/**
 * The observances of a contiguous segment list.
 *
 * The first observance anchors the window with TZOFFSETFROM equal to
 * TZOFFSETTO, so a consumer reading any value inside the window has an offset
 * before the first measured change. Every later observance starts at its own
 * transition instant read at the offset *in force before it*, which is the
 * value RFC 5545 §3.6.5 requires for DTSTART. An offset increase is labelled
 * DAYLIGHT and a decrease STANDARD; the label is cosmetic, the offsets are not.
 */
function vtimezoneText(timezone: string, segments: readonly OffsetSegment[]): string {
  const lines = ['BEGIN:VTIMEZONE', 'TZID:' + timezone];
  segments.forEach((item, index) => {
    const before = index === 0
      ? item.offsetMilliseconds
      : segments[index - 1].offsetMilliseconds;
    const kind = index > 0 && item.offsetMilliseconds !== before
      ? item.offsetMilliseconds > before ? 'DAYLIGHT' : 'STANDARD'
      : 'STANDARD';
    lines.push('BEGIN:' + kind,
      'DTSTART:' + localText(item.start.value, before),
      'TZOFFSETFROM:' + offsetText(before),
      'TZOFFSETTO:' + offsetText(item.offsetMilliseconds),
      'END:' + kind);
  });
  lines.push('END:VTIMEZONE');
  return lines.join('\r\n');
}

/**
 * The finite table of `timezone` covering `[from, to)`.
 *
 * Sampling reads the offset at each step, and a step whose reading differs
 * from the one in force is bisected to the first whole second with the new
 * offset, so a table never claims a change at a coarse grid point.
 */
export function zoneTable(timezone: string, from: number, to: number): ZoneTable {
  const start = Math.floor(from / SECOND) * SECOND;
  const end = Math.min(Math.ceil(to / SECOND) * SECOND, LIMIT);
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start >= end) {
    throw new DateBoundaryError('INVALID_RULES');
  }
  const read = offsetReader(timezone);
  const anchor = read(start);
  const changes: {at: number; offset: number}[] = [];
  let offset = anchor;
  let cursor = start;
  while (cursor < end) {
    const next = Math.min(cursor + STEP, end);
    const candidate = read(next);
    if (candidate === offset) {
      cursor = next;
      continue;
    }
    let low = cursor;
    let high = next;
    while (high - low > SECOND) {
      const middle = low + Math.floor((high - low) / (2 * SECOND)) * SECOND;
      if (read(middle) === offset) {
        low = middle;
      } else {
        high = middle;
      }
    }
    changes.push({at: high, offset: candidate});
    offset = candidate;
    cursor = high;
  }
  const segments: OffsetSegment[] = [];
  let boundary = start;
  let current = anchor;
  for (const change of changes) {
    segments.push(segment(boundary, change.at, current));
    boundary = change.at;
    current = change.offset;
  }
  segments.push(segment(boundary, end, current));
  return Object.freeze({timezone, from: start, to: end,
    rules: zoneRules(timezone, SOURCE, segments), vtimezone: vtimezoneText(timezone, segments)});
}

/** Upper bound of the instants a prepared series can still reach. */
function seriesEnd(event: PreparedEvent, start: number, end: number): number {
  let bound = Math.min(end, LIMIT);
  const recurrence = event.recurrence;
  if (recurrence !== undefined && typeof recurrence.count === 'number') {
    // The same conservative step the export plan uses for its horizon check: a
    // month is at most 31 days and a year at most 366, so the bound can only
    // overshoot and the last occurrence is always inside it.
    const step = recurrence.freq === 'DAILY' ? recurrence.interval
      : recurrence.freq === 'WEEKLY' ? recurrence.interval * 7
        : recurrence.freq === 'MONTHLY' ? recurrence.interval * 31
          : recurrence.interval * 366;
    const days = Math.max(0, recurrence.count - 1) * step + 1;
    bound = Math.max(bound, Math.min(start + days * DAY, LIMIT));
  }
  if (event.untilLabel !== undefined) {
    const [year, month, day] = event.untilLabel.split('-').map(Number);
    bound = Math.max(bound, Math.min(Date.UTC(year, month - 1, day) + DAY, LIMIT));
  }
  return bound;
}

/** The instants one prepared event can occupy in its own zone. */
function eventWindow(event: PreparedEvent): {from: number; to: number} {
  const start = new Date(event.appointment.start);
  const end = new Date(event.appointment.end ?? event.appointment.start);
  if (event.allDay || event.timezone === undefined) {
    // A DATE value is zone-free, so its labels bound the window directly.
    const first = Math.min(+start, +end);
    return {from: first, to: seriesEnd(event, first, Math.max(+start, +end))};
  }
  const first = +instantOfWall(event.timezone, start);
  const last = Math.max(first, +instantOfWall(event.timezone, end));
  return {from: Math.min(first, last), to: seriesEnd(event, first, last)};
}

/**
 * Guard one written wall value against the table that will carry it.
 *
 * `instantOfWall` is the mapping the model already uses for storage, alarms and
 * collisions; `resolveNamed` is the mapping a consumer applies to the digits
 * inside the emitted VTIMEZONE. RFC 5545 §3.3.5 makes both choose the first
 * occurrence of a repeated hour and the offset before a gap, so the two must
 * agree. If they ever do not - a divergence between `@date-fns/tz` and ICU, or
 * a window that missed an instant - the export refuses to write a value whose
 * meaning it cannot certify.
 */
function guard(table: ZoneTable, wall: Date): void {
  const instant = +instantOfWall(table.timezone, wall);
  if (!(instant >= table.from && instant < table.to)) {
    throw new DateBoundaryError('OUTSIDE_COVERAGE');
  }
  if (resolveNamed(wallFromModel(wall), table.rules).instant.value !== instant) {
    throw new DateBoundaryError('OUTSIDE_COVERAGE');
  }
}

/**
 * One finite table per TZID used by a prepared export.
 *
 * The window of a zone is the union of its events' reach - start, end and every
 * instant a recurrence or an inclusive cutoff can still produce - padded on
 * both sides. Zones of a floating export never appear, and a zone no prepared
 * event uses is never sampled.
 */
export function exportTables(prepared: readonly PreparedEvent[]): ReadonlyMap<string, ZoneTable> {
  const windows = new Map<string, {from: number; to: number}>();
  for (const event of prepared) {
    const zone = event.timezone;
    if (zone === undefined) {
      continue;
    }
    const window = eventWindow(event);
    const merged = windows.get(zone);
    windows.set(zone, merged === undefined ? window
      : {from: Math.min(merged.from, window.from), to: Math.max(merged.to, window.to)});
  }
  const tables = new Map<string, ZoneTable>();
  for (const [zone, window] of windows) {
    const from = Math.floor((window.from - PAD) / DAY) * DAY;
    const to = Math.ceil((window.to + PAD) / DAY) * DAY;
    tables.set(zone, zoneTable(zone, from, to));
  }
  for (const event of prepared) {
    const zone = event.timezone;
    if (zone === undefined || event.allDay) {
      continue;
    }
    const table = tables.get(zone)!;
    guard(table, new Date(event.appointment.start));
    guard(table, new Date(event.appointment.end ?? event.appointment.start));
  }
  return tables;
}
