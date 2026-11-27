/**
 * KL09-B1 foundation. A wall holder is not an instant, and DATE is not midnight
 * in UTC. These tagged immutable values keep those representations separate.
 * No recurrence expansion, UI conversion, persistence or export wiring occurs here.
 */
export interface WallTime { readonly kind: 'wall'; readonly value: number; }
export interface DateOnly { readonly kind: 'date'; readonly value: number; }
export interface Instant { readonly kind: 'instant'; readonly value: number; }

export type BoundaryErrorCode = 'INVALID_DATE' | 'INVALID_INSTANT' | 'INVALID_RULES'
  | 'OUTSIDE_COVERAGE' | 'UNSUPPORTED_CIVIL_MIDNIGHT' | 'NEGATIVE_DURATION' | 'INVALID_IDENTITY';

export class DateBoundaryError extends Error {
  constructor(public readonly code: BoundaryErrorCode) {
    super(code);
    this.name = 'DateBoundaryError';
  }
}

const DAY = 86400000;
const fail = (code: BoundaryErrorCode): never => { throw new DateBoundaryError(code); };
const validTime = (value: number): boolean => Number.isSafeInteger(value) && Number.isFinite(+new Date(value));
const validWall = (value: number): boolean => validTime(value)
  && new Date(value).getUTCFullYear() >= 0 && new Date(value).getUTCFullYear() <= 9999;

/** Four-digit Gregorian DATE representability, not an application horizon cap. */
export function wallFromModel(value: Date): WallTime {
  const time = +value;
  if (!validWall(time)) return fail('INVALID_DATE');
  return Object.freeze({kind: 'wall', value: time});
}

export function modelFromWall(value: WallTime): Date {
  if (value.kind !== 'wall' || !validWall(value.value)) return fail('INVALID_DATE');
  return new Date(value.value);
}

export function dateOnly(value: string): DateOnly {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (match === null) return fail('INVALID_DATE');
  const date = new Date(0);
  date.setUTCFullYear(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (date.getUTCFullYear() !== Number(match[1]) || date.getUTCMonth() !== Number(match[2]) - 1
    || date.getUTCDate() !== Number(match[3])) return fail('INVALID_DATE');
  return Object.freeze({kind: 'date', value: +date});
}

export function dateFromModel(value: Date): DateOnly {
  const wall = modelFromWall(wallFromModel(value));
  wall.setUTCHours(0, 0, 0, 0);
  return Object.freeze({kind: 'date', value: +wall});
}

export function modelFromDate(value: DateOnly): Date {
  if (value.kind !== 'date' || !validWall(value.value) || value.value % DAY !== 0) return fail('INVALID_DATE');
  return new Date(value.value);
}

export function dateLabel(value: DateOnly): string {
  const date = modelFromDate(value);
  return date.getUTCFullYear().toString().padStart(4, '0') + '-'
    + (date.getUTCMonth() + 1).toString().padStart(2, '0') + '-'
    + date.getUTCDate().toString().padStart(2, '0');
}

/** An instant must be explicitly constructed; no wall-holder reinterpretation. */
export function instantFromDate(value: Date): Instant {
  if (!validTime(+value)) return fail('INVALID_INSTANT');
  return Object.freeze({kind: 'instant', value: +value});
}

export function dateFromInstant(value: Instant): Date {
  if (value.kind !== 'instant' || !validTime(value.value)) return fail('INVALID_INSTANT');
  return new Date(value.value);
}

/** Exact UTC interval and offset supplied by a complete finite zone-rule source. */
export interface OffsetSegment {
  readonly start: Instant;
  readonly end: Instant;
  readonly offsetMilliseconds: number;
}
export interface ZoneRules {
  readonly timezone: string;
  readonly source: string;
  readonly segments: readonly OffsetSegment[];
  readonly wallStart: number;
  readonly wallEnd: number;
}

/**
 * Validate and copy contiguous finite rules. The caller owns completeness and
 * provenance of the table; this is NOT a timezone database or a tzScan sampler.
 * The conservative wall corridor excludes candidates near either UTC boundary.
 * Millisecond offsets retain historical seconds; offsets are never rounded.
 */
export function zoneRules(timezone: string, source: string, segments: readonly OffsetSegment[]): ZoneRules {
  if (!timezone || !source || segments.length === 0) return fail('INVALID_RULES');
  try { new Intl.DateTimeFormat('en-US', {timeZone: timezone}); }
  catch { return fail('INVALID_RULES'); }
  const copied = segments.map((segment, index) => {
    const start = instantFromDate(dateFromInstant(segment.start));
    const end = instantFromDate(dateFromInstant(segment.end));
    const offset = segment.offsetMilliseconds;
    if (start.value >= end.value || !Number.isSafeInteger(offset)
      || !validTime(start.value + offset) || !validTime(end.value + offset)
      || (index > 0 && start.value !== segments[index - 1].end.value)) return fail('INVALID_RULES');
    return Object.freeze({start, end, offsetMilliseconds: offset});
  });
  const maxOffset = copied.reduce((offset, segment) => Math.max(offset, segment.offsetMilliseconds), -Infinity);
  const minOffset = copied.reduce((offset, segment) => Math.min(offset, segment.offsetMilliseconds), Infinity);
  const wallStart = copied[0].start.value + maxOffset;
  const wallEnd = copied[copied.length - 1].end.value + minOffset;
  if (wallStart >= wallEnd) return fail('INVALID_RULES');
  return Object.freeze({timezone, source, segments: Object.freeze(copied), wallStart, wallEnd});
}

export interface NamedResolution {
  readonly nominal: WallTime;
  readonly resolved: WallTime;
  readonly instant: Instant;
  readonly timezone: string;
  readonly adjustment: 'exact' | 'first-fold' | 'shifted-gap';
  readonly shiftMilliseconds: number;
  readonly candidates: readonly Instant[];
}

export function wallAtInstant(value: Instant, rules: ZoneRules): WallTime {
  dateFromInstant(value);
  const segment = rules.segments.find(item => value.value >= item.start.value && value.value < item.end.value);
  if (!segment) return fail('OUTSIDE_COVERAGE');
  return wallFromModel(new Date(value.value + segment.offsetMilliseconds));
}

/** Invert every supplied interval, choose the first fold, or shift by the actual gap. */
export function resolveNamed(value: WallTime, rules: ZoneRules): NamedResolution {
  const nominal = wallFromModel(modelFromWall(value));
  if (value.value < rules.wallStart || value.value >= rules.wallEnd) return fail('OUTSIDE_COVERAGE');
  const candidates = rules.segments.flatMap(segment => {
    const instant = value.value - segment.offsetMilliseconds;
    return instant >= segment.start.value && instant < segment.end.value ? [instantFromDate(new Date(instant))] : [];
  }).sort((a, b) => a.value - b.value);
  if (candidates.length > 0) return Object.freeze({nominal, resolved: nominal, instant: candidates[0],
    timezone: rules.timezone, adjustment: candidates.length === 1 ? 'exact' : 'first-fold',
    shiftMilliseconds: 0, candidates: Object.freeze(candidates)});
  for (let index = 1; index < rules.segments.length; index++) {
    const before = rules.segments[index - 1], after = rules.segments[index];
    const gapStart = after.start.value + before.offsetMilliseconds;
    const gapEnd = after.start.value + after.offsetMilliseconds;
    if (value.value >= gapStart && value.value < gapEnd) {
      const instant = instantFromDate(new Date(value.value - before.offsetMilliseconds));
      const shiftMilliseconds = after.offsetMilliseconds - before.offsetMilliseconds;
      const resolved = wallAtInstant(instant, rules);
      if (resolved.value !== value.value + shiftMilliseconds) return fail('OUTSIDE_COVERAGE');
      return Object.freeze({nominal, resolved, instant, timezone: rules.timezone,
        adjustment: 'shifted-gap', shiftMilliseconds, candidates: Object.freeze([])});
    }
  }
  return fail('OUTSIDE_COVERAGE');
}

export interface TimedSeed {
  readonly start: NamedResolution;
  readonly end: NamedResolution;
  readonly durationMilliseconds: number;
}
export function namedSeed(start: WallTime, end: WallTime, rules: ZoneRules): TimedSeed {
  const resolvedStart = resolveNamed(start, rules), resolvedEnd = resolveNamed(end, rules);
  const durationMilliseconds = resolvedEnd.instant.value - resolvedStart.instant.value;
  if (durationMilliseconds < 0) return fail('NEGATIVE_DURATION');
  return Object.freeze({start: resolvedStart, end: resolvedEnd, durationMilliseconds});
}

/** Internal identity, not a choice of ICS UID/RECURRENCE-ID or COUNT policy. */
export interface OccurrenceIdentity {
  readonly series: string;
  readonly ordinal: number;
  readonly nominalStart: WallTime | DateOnly;
}
export type NormalizedOccurrence =
  | {readonly kind: 'named'; readonly identity: OccurrenceIdentity; readonly start: NamedResolution;
    readonly end: Instant; readonly endWall: WallTime; readonly durationMilliseconds: number}
  | {readonly kind: 'floating'; readonly identity: OccurrenceIdentity; readonly start: WallTime;
    readonly end: WallTime; readonly durationMilliseconds: number}
  | {readonly kind: 'all-day'; readonly identity: OccurrenceIdentity; readonly start: DateOnly;
    readonly endExclusive: DateOnly; readonly timezone: string; readonly intervalStart: Instant;
    readonly intervalEnd: Instant};

function identity(series: string, ordinal: number, nominalStart: WallTime | DateOnly): OccurrenceIdentity {
  if (!series || !Number.isSafeInteger(ordinal) || ordinal < 1) return fail('INVALID_IDENTITY');
  return Object.freeze({series, ordinal, nominalStart});
}

export function namedOccurrence(series: string, ordinal: number, start: WallTime,
                                seed: TimedSeed, rules: ZoneRules): NormalizedOccurrence {
  if (seed.start.timezone !== rules.timezone || seed.end.timezone !== rules.timezone
    || !Number.isSafeInteger(seed.durationMilliseconds) || seed.durationMilliseconds < 0) return fail('INVALID_RULES');
  const resolution = resolveNamed(start, rules);
  const end = instantFromDate(new Date(resolution.instant.value + seed.durationMilliseconds));
  // Do not resolve the end wall time again: it may denote the SECOND fold instant.
  const endWall = wallAtInstant(end, rules);
  return Object.freeze({kind: 'named', identity: identity(series, ordinal, resolution.nominal),
    start: resolution, end, endWall, durationMilliseconds: seed.durationMilliseconds});
}

export function floatingOccurrence(series: string, ordinal: number, start: WallTime,
                                   end: WallTime): NormalizedOccurrence {
  const copiedStart = wallFromModel(modelFromWall(start)), copiedEnd = wallFromModel(modelFromWall(end));
  const durationMilliseconds = copiedEnd.value - copiedStart.value;
  if (durationMilliseconds < 0) return fail('NEGATIVE_DURATION');
  return Object.freeze({kind: 'floating', identity: identity(series, ordinal, copiedStart),
    start: copiedStart, end: copiedEnd, durationMilliseconds});
}

/** DATE identity stays zone-free. Input DTEND is already exclusive; no extra UI day is added. */
export function allDayOccurrence(series: string, ordinal: number, start: DateOnly,
                                 endExclusive: DateOnly, rules: ZoneRules): NormalizedOccurrence {
  const copiedStart = dateFromModel(modelFromDate(start)), copiedEnd = dateFromModel(modelFromDate(endExclusive));
  if (copiedEnd.value <= copiedStart.value) return fail('INVALID_DATE');
  const resolveMidnight = (value: DateOnly): Instant => {
    const resolution = resolveNamed(wallFromModel(modelFromDate(value)), rules);
    // KL08 did not select a policy for missing or repeated civil midnights.
    if (resolution.adjustment !== 'exact') return fail('UNSUPPORTED_CIVIL_MIDNIGHT');
    return resolution.instant;
  };
  return Object.freeze({kind: 'all-day', identity: identity(series, ordinal, copiedStart),
    start: copiedStart, endExclusive: copiedEnd, timezone: rules.timezone,
    intervalStart: resolveMidnight(copiedStart), intervalEnd: resolveMidnight(copiedEnd)});
}
