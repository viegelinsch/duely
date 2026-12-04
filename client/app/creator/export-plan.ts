/**
 * Public-export boundary between the appointment model and the iCalendar output.
 *
 * The accepted KL08 contracts are enforced here, before the generator runs and
 * before `StorageService.saveText` is reached:
 * - D3/D16: country-holiday exclusions need a named event zone. A missing zone is
 *   filled with the mandatory default; an explicitly floating event is refused.
 * - D5/D15: the UI's final day is inclusive. The stored date label becomes an
 *   explicit end-of-day cutoff, and an exact imported cutoff keeps its meaning.
 * - D6: an all-day model end is already exclusive and is never shifted here.
 * - D13: COUNT must be a positive integer and UNTIL may not precede the first
 *   start day.
 * - D14: corrections require complete finite coverage. The retained collision
 *   engine only scans to 2080 when no UNTIL is present, so a COUNT-ending series
 *   whose bound crosses that date is refused instead of exported partially.
 * - KL11: a start inside a spring-forward gap has no wall time to publish, so the
 *   plan reports it. The written digits keep their §3.3.5 meaning (offset before
 *   the gap), which is the instant the model stores; only the clock reading a
 *   consumer displays can differ.
 * - KL44: a series with no end is published through the retained 2080 horizon
 *   instead of as an unbounded rule, so the finite VTIMEZONE the export writes
 *   covers every instance it generates (§3.6.5). The case that still refuses is
 *   the one needing computed corrections, which the correction engine cannot
 *   scan without a finite end.
 *
 * The module is pure: it validates and normalizes, it does not build an iCalendar
 * and it does not mutate the appointment.
 */

import { TZDate } from '@date-fns/tz';
import type { Appointment } from './appointment';
import type { RecurringSettings } from './recurring-settings';
import { formatWallDate, instantOfWall, wallDateFromParts, zoneWallDateTimeText } from '../shared/wall-clock';

const DAY = 86400000;
/** Mandatory fallback when no event timezone was selected. */
export const DEFAULT_EVENT_TIMEZONE = 'Europe/Berlin';
/**
 * Operational safeguard for a materialized plan. The editable +100-year daily
 * suggestion (36,525 starts) stays below this bound; nothing is truncated.
 */
export const MAX_PLANNED_OCCURRENCES = 50000;
/**
 * Last date the retained collision engine scans when a series has no UNTIL.
 * Finite UNTIL series are scanned through their own year, so only COUNT/NEVER
 * requests depend on this value.
 */
const CORRECTION_HORIZON = Date.UTC(2080, 11, 31);
/**
 * Last day a series without an end includes (KL44).
 *
 * RFC 5545 §3.6.5 requires the "VTIMEZONE" a recurring component names to
 * describe every instance that component generates, and this export publishes a
 * finite, measured table. An unbounded rule would leave the table behind at the
 * first daylight-saving change, so a series with no end is published through
 * this horizon instead. It is the same 2080 boundary the correction engine
 * already uses, so the table covers every instance the file can generate.
 */
export const SERIES_HORIZON = '2080-12-31';
const WEEKDAY_CODES = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'] as const;
const WORKDAY_CODES = ['MO', 'TU', 'WE', 'TH', 'FR'];
const WEEKEND_CODES = ['SA', 'SU'];

export type ExportIssueCode =
  | 'INVALID_START'
  | 'INVALID_INTERVAL'
  | 'INVALID_COUNT'
  | 'INVALID_UNTIL'
  | 'UNTIL_BEFORE_START'
  | 'FINITE_END_REQUIRED'
  | 'CORRECTION_HORIZON'
  | 'FLOATING_HOLIDAYS'
  | 'INVALID_WEEKLY_DAYS'
  | 'INVALID_ALL_DAY_RANGE'
  | 'RESOURCE_LIMIT';

export type ExportNoticeCode =
  | 'INCLUSIVE_UNTIL'
  | 'DEFAULT_TIMEZONE'
  | 'SELECTOR_REWRITTEN'
  | 'WEEKDAY_ADDED'
  | 'NONEXISTENT_START'
  | 'SERIES_HORIZON';

/**
 * Blocking conditions the creator can add after the plan has passed.
 *
 * KL16: the holiday catalogue is a lazily loaded chunk. The route guard normally
 * resolves it before the creator exists, but a failed load must not turn into a
 * calendar written without the user's holiday exclusions, so the export reports
 * this instead of completing.
 *
 * KL33: the desktop build asks the main process to write the file, so a refused
 * or failed write is reported the same way. Cancelling the save dialogue is a
 * decision, not a failure, and reports nothing; the browser build cannot fail
 * here, because its download manager owns the write once it is handed over.
 */
export type ExportAvailabilityCode = 'CATALOGUE_UNAVAILABLE' | 'SAVE_FAILED';

/** A blocking condition reported with the appointment index it belongs to. */
export interface ExportIssue {
  readonly code: ExportIssueCode | ExportAvailabilityCode;
  readonly appointment: number;
  /** Optional i18n parameter (zone name, limit, ...). */
  readonly detail?: string;
}

/** A user-visible consequence of the accepted export contract. */
export interface ExportNotice {
  readonly code: ExportNoticeCode;
  readonly appointment: number;
  readonly detail?: string;
}

/** The recurring block handed to the generator, already in RFC form. */
export interface PreparedRecurrence {
  readonly freq: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY';
  readonly interval: number;
  readonly count?: number;
  readonly byDay?: readonly string[];
  readonly byMonth?: readonly number[];
  readonly byMonthDay?: readonly number[];
  readonly bySetPos?: number;
  readonly startOfWeek?: 'MO';
}

/** One validated appointment, ready for serialization. */
export interface PreparedEvent {
  readonly index: number;
  readonly appointment: Appointment;
  readonly allDay: boolean;
  readonly floating: boolean;
  readonly timezone?: string;
  readonly recurrence?: PreparedRecurrence;
  /**
   * Generator-ready UNTIL value: a real instant for a named event, a wall-clock
   * holder for a floating event, or a DATE label for an all-day event.
   */
  readonly until?: string | Date;
  /** The same cutoff as a wall-clock label, for collision-day bookkeeping. */
  readonly untilLabel?: string;
}

export interface ExportPlan {
  readonly ok: boolean;
  readonly issues: readonly ExportIssue[];
  readonly notices: readonly ExportNotice[];
  readonly prepared: readonly PreparedEvent[];
}

/** Raised by the public generator instead of emitting a partial calendar. */
export class ExportBlockedError extends Error {
  constructor(public readonly issues: readonly ExportIssue[]) {
    super('CALENDAR EXPORT BLOCKED\n' + issues.map(issue => `${issue.appointment + 1}: ${issue.code}`).join('\n'));
    this.name = 'ExportBlockedError';
  }
}

type Fields = {byDay?: string[]; byMonth?: number[]; byMonthDay?: number[]; bySetPos?: number};

function monthLength(year: number, month: number): number {
  const probe = new Date(0);
  probe.setUTCFullYear(year, month + 1, 0);
  return probe.getUTCDate();
}

function lastDayOfMonth(date: Date): number {
  return monthLength(date.getUTCFullYear(), date.getUTCMonth());
}

/** Validates a `YYYY-MM-DD` label and returns it unchanged, or null. */
function dateLabel(value: Date | string | undefined | null): string | null {
  if (value === undefined || value === null) {
    return null;
  }
  if (value instanceof Date) {
    return isValidDate(value) ? formatWallDate(value) : null;
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (match === null) {
    return null;
  }
  const year = Number(match[1]), month = Number(match[2]) - 1, day = Number(match[3]);
  const probe = new Date(0);
  probe.setUTCFullYear(year, month, day);
  return probe.getUTCFullYear() === year && probe.getUTCMonth() === month && probe.getUTCDate() === day
    ? value : null;
}

function isValidDate(value: Date): boolean {
  return Number.isFinite(value.getTime());
}

/** UTC wall day number, so the comparison never depends on the exporting host. */
function dayNumber(label: string): number {
  const [year, month, day] = label.split('-').map(Number);
  return Date.UTC(year, month - 1, day);
}

/** Monday-based weekday code of a UTC wall day. */
function weekdayCode(date: Date): string {
  return WEEKDAY_CODES[date.getUTCDay()];
}

/**
 * The real instant of `label` 23:59:59.999 in `timezone`.
 *
 * A single boundary resolution is not a recurrence-coverage claim: it uses the
 * installed zone rules exactly like the serializer's own UTC conversion does.
 */
function namedEndOfDay(timezone: string, label: string): Date {
  const [year, month, day] = label.split('-').map(Number);
  return new Date(new TZDate(year, month - 1, day, 23, 59, 59, 999, timezone).getTime());
}

/** A wall-clock holder for the same end-of-day, used by floating events. */
function wallEndOfDay(label: string): Date {
  const [year, month, day] = label.split('-').map(Number);
  return wallDateFromParts(year, month - 1, day, 23, 59, 59);
}

function resolveZone(event: Appointment): {floating: boolean; timezone?: string; defaulted: boolean} {
  if (event.floating === true || event.timezone === 'floating') {
    return {floating: true, defaulted: false};
  }
  if (!event.timezone) {
    return {floating: false, timezone: DEFAULT_EVENT_TIMEZONE, defaulted: true};
  }
  return {floating: false, timezone: event.timezone, defaulted: false};
}

/**
 * True when the wall clock of `value` occurs in `timezone`.
 *
 * KL11: a spring-forward change deletes a clock interval, so a start inside it
 * has no wall time to publish. Reading the value back through its own zone is
 * the whole test: `instantOfWall` resolves a deleted time with the offset before
 * the gap, exactly as RFC 5545 §3.3.5 tells a consumer to read the written
 * digits, so the instant survives while the clock reading does not. A repeated
 * hour on the fall-back day resolves to its first occurrence (§3.3.5 again) and
 * therefore counts as existing.
 */
function wallTimeExists(timezone: string, value: Date): boolean {
  return zoneWallDateTimeText(timezone, instantOfWall(timezone, value)) ===
    formatWallDate(value, "yyyyMMdd'T'HHmmss");
}

/** Position of `date` inside its own month's weekday or workday group. */
function groupPosition(date: Date, codes: readonly string[], fromEnd: boolean): number {
  const length = lastDayOfMonth(date);
  const code = weekdayCode(date);
  const wanted = codes.includes(code);
  let position = 0;
  for (let day = 1; day <= length; day++) {
    const probe = new Date(0);
    probe.setUTCFullYear(date.getUTCFullYear(), date.getUTCMonth(), fromEnd ? length - day + 1 : day);
    if (codes.includes(weekdayCode(probe)) === wanted) {
      position++;
      if (probe.getUTCDate() === date.getUTCDate()) {
        return position;
      }
    }
  }
  return position;
}

/** RFC fields for one of the model's month selectors. */
function monthFields(selector: string, date: Date, byMonth?: number[]): Fields {
  const day = date.getUTCDate();
  const code = weekdayCode(date);
  const month = byMonth === undefined ? {} : {byMonth};
  if (selector === 'MONTHINV') {
    // The model's inverse month rule is "last day of the month".
    return {...month, byMonthDay: [-1]};
  }
  if (selector === 'WEEK') {
    return {...month, byDay: [code], bySetPos: Math.floor((day - 1) / 7) + 1};
  }
  if (selector === 'WEEKINV') {
    return {...month, byDay: [code], bySetPos: -groupPosition(date, [code], true)};
  }
  return month;
}

/** Workday grouping ignores the weekend, so both variants need their own codes. */
function workFields(date: Date, fromEnd: boolean, byMonth: number[] | undefined): Fields {
  const work = WORKDAY_CODES.includes(weekdayCode(date));
  const codes = work ? WORKDAY_CODES : WEEKEND_CODES;
  const month = byMonth === undefined ? {} : {byMonth};
  return {...month, byDay: [...codes], bySetPos: (fromEnd ? -1 : 1) * groupPosition(date, codes, fromEnd)};
}

/**
 * Upper bound of the nominal starts and of the last possible start day.
 *
 * Bounds are deliberately conservative for the D14 horizon check: rejecting a
 * borderline request with an explanation is allowed, silently under-covering it
 * is not.
 */
function bounds(startDay: number, settings: RecurringSettings, untilDay?: number): {starts: number; lastDay: number} {
  const interval = settings.interval;
  const frequency = settings.frequency;
  if (settings.ends === 'COUNT') {
    const count = settings.count ?? 0;
    const stepDays = frequency === 'DAILY' ? interval
      : frequency === 'WEEKLY' ? interval * 7
        : frequency === 'MONTHLY' ? interval * 31 : interval * 366;
    return {starts: count, lastDay: startDay + Math.max(0, count - 1) * stepDays * DAY};
  }
  if (untilDay === undefined) {
    return {starts: 0, lastDay: startDay};
  }
  const days = Math.max(0, Math.floor((untilDay - startDay) / DAY));
  if (frequency === 'DAILY') {
    return {starts: Math.floor(days / interval) + 1, lastDay: untilDay};
  }
  if (frequency === 'WEEKLY') {
    return {starts: (Math.floor(days / (interval * 7)) + 1) * 7, lastDay: untilDay};
  }
  // Monthly steps are bounded by the shortest month and yearly steps by the
  // shortest year, so the estimate can only over-count starts.
  const steps = frequency === 'MONTHLY' ? (untilDay - startDay) / (28 * DAY) : (untilDay - startDay) / (365 * DAY);
  return {starts: Math.floor(steps / interval) + 1, lastDay: untilDay};
}

function prepareEvent(index: number, event: Appointment, issues: ExportIssue[],
                      notices: ExportNotice[]): PreparedEvent | null {
  const start = new Date(event.start);
  if (!isValidDate(start)) {
    issues.push({code: 'INVALID_START', appointment: index});
    return null;
  }
  const allDay = event.allDay === true;
  const zone = resolveZone(event);
  if (zone.defaulted) {
    notices.push({code: 'DEFAULT_TIMEZONE', appointment: index, detail: zone.timezone});
  }
  const settings = event.recurringSettings;
  const exclusions = settings?.exclusions ?? [];
  const hasHolidays = exclusions.some(exclusion => exclusion.type === 'holidays');
  const hasUserDates = exclusions.some(exclusion => exclusion.type === 'date');
  const startLabel = formatWallDate(start);
  const startDay = dayNumber(startLabel);
  if (!allDay && !zone.floating && !wallTimeExists(zone.timezone!, start)) {
    notices.push({code: 'NONEXISTENT_START', appointment: index, detail: zone.timezone});
  }

  let until: string | Date | undefined;
  let untilLabel: string | undefined;
  let recurrence: PreparedRecurrence | undefined;
  let capped = false;

  if (settings !== undefined && settings.frequency !== 'NEVER') {
    if (!Number.isSafeInteger(settings.interval) || settings.interval < 1) {
      issues.push({code: 'INVALID_INTERVAL', appointment: index});
      return null;
    }
    if (settings.ends === 'COUNT') {
      if (!Number.isSafeInteger(settings.count) || (settings.count ?? 0) < 1) {
        issues.push({code: 'INVALID_COUNT', appointment: index});
        return null;
      }
    } else if (settings.ends === 'UNTIL') {
      untilLabel = dateLabel(settings.untilDate) ?? undefined;
      if (untilLabel === undefined) {
        issues.push({code: 'INVALID_UNTIL', appointment: index});
        return null;
      }
      if (dayNumber(untilLabel) < startDay) {
        issues.push({code: 'UNTIL_BEFORE_START', appointment: index, detail: untilLabel});
        return null;
      }
      // D15: every stored date-only cutoff adopts the inclusive final-day meaning.
      notices.push({code: 'INCLUSIVE_UNTIL', appointment: index, detail: untilLabel});
    } else {
      // KL44: "no end" is published through the retained horizon, so every
      // VTIMEZONE the export names describes every instance it generates. The
      // reported day is the last one the series includes, so the client's own
      // collision view agrees with the file.
      untilLabel = SERIES_HORIZON;
      capped = true;
    }

    // D14/D16: corrections must be computable over the complete requested span.
    if (hasHolidays || hasUserDates) {
      if (settings.ends === 'NEVER') {
        issues.push({code: 'FINITE_END_REQUIRED', appointment: index});
        return null;
      }
      const lastDay = bounds(startDay, settings, untilLabel === undefined ? undefined : dayNumber(untilLabel)).lastDay;
      if (settings.ends === 'COUNT' && lastDay > CORRECTION_HORIZON) {
        issues.push({code: 'CORRECTION_HORIZON', appointment: index});
        return null;
      }
    }
    if (hasHolidays && zone.floating) {
      issues.push({code: 'FLOATING_HOLIDAYS', appointment: index});
      return null;
    }
    const limit = bounds(startDay, settings, untilLabel === undefined ? undefined : dayNumber(untilLabel)).starts;
    if (limit > MAX_PLANNED_OCCURRENCES) {
      issues.push({code: 'RESOURCE_LIMIT', appointment: index, detail: String(MAX_PLANNED_OCCURRENCES)});
      return null;
    }
    if (capped) {
      // Reported only once the series is known to be exportable: a blocked plan
      // must not also promise an export.
      notices.push({code: 'SERIES_HORIZON', appointment: index, detail: SERIES_HORIZON});
    }

    let selector = settings.repByMonthly ?? 'MONTH';
    if (settings.frequency === 'MONTHLY') {
      if (selector === 'MONTHINV' && start.getUTCDate() !== lastDayOfMonth(start)) {
        // The chosen rule would not schedule the entered start at all.
        selector = 'MONTH';
        notices.push({code: 'SELECTOR_REWRITTEN', appointment: index, detail: 'MONTHINV'});
      }
      recurrence = {freq: 'MONTHLY', interval: settings.interval,
        count: settings.ends === 'COUNT' ? settings.count : undefined,
        ...(selector === 'WORK' || selector === 'WORKINV'
          ? workFields(start, selector === 'WORKINV', undefined)
          : monthFields(selector, start))};
    } else if (settings.frequency === 'YEARLY') {
      const yearly = settings.repByYearly ?? 'DAYMONTHYEAR';
      const byMonth = [start.getUTCMonth() + 1];
      if (yearly === 'DAYMONTHYEARINV' && start.getUTCDate() !== lastDayOfMonth(start)) {
        // Same rule as the monthly last-day variant: keep the entered start and
        // fall back to the plain day/month rule, with a visible notice.
        recurrence = {freq: 'YEARLY', interval: settings.interval,
          count: settings.ends === 'COUNT' ? settings.count : undefined, byMonth};
        notices.push({code: 'SELECTOR_REWRITTEN', appointment: index, detail: 'DAYMONTHYEARINV'});
      } else if (yearly === 'DAYMONTHYEARINV') {
        recurrence = {freq: 'YEARLY', interval: settings.interval,
          count: settings.ends === 'COUNT' ? settings.count : undefined,
          byDay: ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'], byMonth, bySetPos: -1};
      } else if (yearly === 'WEEKYEAR') {
        recurrence = {freq: 'YEARLY', interval: settings.interval,
          count: settings.ends === 'COUNT' ? settings.count : undefined,
          ...monthFields('WEEK', start, byMonth)};
      } else if (yearly === 'WEEKINVYEAR') {
        recurrence = {freq: 'YEARLY', interval: settings.interval,
          count: settings.ends === 'COUNT' ? settings.count : undefined,
          ...monthFields('WEEKINV', start, byMonth)};
      } else if (yearly === 'WORKYEAR' || yearly === 'WORKINVYEAR') {
        recurrence = {freq: 'YEARLY', interval: settings.interval,
          count: settings.ends === 'COUNT' ? settings.count : undefined,
          ...workFields(start, yearly === 'WORKINVYEAR', byMonth)};
      } else {
        recurrence = {freq: 'YEARLY', interval: settings.interval,
          count: settings.ends === 'COUNT' ? settings.count : undefined, byMonth};
      }
    } else if (settings.frequency === 'WEEKLY') {
      const selected = [
        settings.monday ? 'MO' : null, settings.tuesday ? 'TU' : null, settings.wednesday ? 'WE' : null,
        settings.thursday ? 'TH' : null, settings.friday ? 'FR' : null, settings.saturday ? 'SA' : null,
        settings.sunday ? 'SU' : null
      ].filter((code): code is string => code !== null);
      if (selected.length === 0) {
        issues.push({code: 'INVALID_WEEKLY_DAYS', appointment: index});
        return null;
      }
      const seed = weekdayCode(start);
      if (!selected.includes(seed)) {
        selected.push(seed);
        notices.push({code: 'WEEKDAY_ADDED', appointment: index, detail: seed});
      }
      const mondayFirst = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
      recurrence = {freq: 'WEEKLY', interval: settings.interval,
        count: settings.ends === 'COUNT' ? settings.count : undefined,
        byDay: selected.sort((a, b) => mondayFirst.indexOf(a) - mondayFirst.indexOf(b)),
        startOfWeek: 'MO'};
    } else {
      recurrence = {freq: 'DAILY', interval: settings.interval,
        count: settings.ends === 'COUNT' ? settings.count : undefined};
    }

    if (untilLabel !== undefined) {
      until = allDay ? untilLabel
        : zone.floating ? wallEndOfDay(untilLabel)
          : namedEndOfDay(zone.timezone!, untilLabel);
    }
  }

  if (allDay) {
    const endLabel = dateLabel(event.end ?? null);
    if (endLabel === null || dayNumber(endLabel) <= startDay) {
      issues.push({code: 'INVALID_ALL_DAY_RANGE', appointment: index});
      return null;
    }
  }

  return Object.freeze({index, appointment: event, allDay, floating: zone.floating,
    timezone: zone.timezone, recurrence: recurrence === undefined ? undefined : Object.freeze(recurrence),
    until, untilLabel});
}

/** Validates every appointment and returns the complete decision, never a prefix. */
export function prepareExport(events: readonly Appointment[]): ExportPlan {
  const issues: ExportIssue[] = [];
  const notices: ExportNotice[] = [];
  const prepared: PreparedEvent[] = [];
  events.forEach((event, index) => {
    const result = prepareEvent(index, event, issues, notices);
    if (result !== null) {
      prepared.push(result);
    }
  });
  return Object.freeze({ok: issues.length === 0, issues: Object.freeze(issues),
    notices: Object.freeze(notices), prepared: Object.freeze(prepared)});
}
