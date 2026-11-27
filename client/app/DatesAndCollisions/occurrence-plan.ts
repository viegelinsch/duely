import {
  dateFromInstant, dateFromModel, dateLabel, DateOnly, instantFromDate, Instant, modelFromDate,
  modelFromWall, namedOccurrence, namedSeed, NormalizedOccurrence, OccurrenceIdentity, resolveNamed,
  wallAtInstant, wallFromModel, WallTime, ZoneRules, zoneRules, floatingOccurrence
} from '../shared/date-boundary';

/** Standalone B2 boundary. No model hydration, ICS writing or legacy matcher calls. */
export type PlanErrorCode = 'INVALID_REQUEST' | 'FINITE_REQUIRED' | 'UNREPRESENTABLE_RANGE'
  | 'SELECTOR_MISMATCH' | 'HOLIDAY_ZONE_REQUIRED' | 'INCOMPLETE_HOLIDAYS' | 'RESOURCE_FAILURE';
export class OccurrencePlanError extends Error {
  constructor(public readonly code: PlanErrorCode) { super(code); this.name = 'OccurrencePlanError'; }
}
const fail = (code: PlanErrorCode): never => { throw new OccurrencePlanError(code); };
const DAY = 86400000;
export type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type MonthSelector = 'DAY' | 'LAST' | 'WEEK' | 'WEEKINV' | 'WORK' | 'WORKINV';
export type PlanEnd = {readonly kind: 'count'; readonly count: number}
  | {readonly kind: 'until'; readonly day: DateOnly}
  | {readonly kind: 'cutoff'; readonly instant: Instant};
export type PlanRecurrence =
  | {readonly frequency: 'DAILY'; readonly interval: number; readonly end: PlanEnd}
  | {readonly frequency: 'WEEKLY'; readonly interval: number; readonly end: PlanEnd;
    readonly weekdays: readonly Weekday[]; readonly weekStart: Weekday}
  | {readonly frequency: 'MONTHLY' | 'YEARLY'; readonly interval: number; readonly end: PlanEnd;
    readonly selector: MonthSelector};
export type PlanSeed =
  | {readonly kind: 'named'; readonly start: WallTime; readonly end: WallTime; readonly rules: ZoneRules}
  | {readonly kind: 'floating'; readonly start: WallTime; readonly end: WallTime}
  | {readonly kind: 'all-day'; readonly start: DateOnly; readonly endExclusive: DateOnly; readonly rules: ZoneRules};
export interface UserDay { readonly id: string; readonly day: DateOnly; readonly reason: string; }
export interface HolidayInterval {
  readonly id: string; readonly start: Instant; readonly end: Instant; readonly reason: string;
}
export interface HolidayBatch {
  readonly source: string; readonly complete: boolean;
  readonly start: Instant; readonly end: Instant; readonly intervals: readonly HolidayInterval[];
}
export interface HolidaySource {
  readonly id: string;
  /**
   * Supply every public-country interval intersecting this full real range,
   * including adjacent country years and intervals beginning before the range.
   * Completeness/provenance is the provider's obligation, not inferred from an empty list.
   * A timed point requests one millisecond of lookup coverage, not an event duration.
   */
  load(start: Instant, endExclusive: Instant): HolidayBatch;
}
export interface PlanRequest {
  readonly series: string; readonly seed: PlanSeed; readonly recurrence?: PlanRecurrence;
  readonly userDays?: readonly UserDay[]; readonly holidays?: readonly HolidaySource[];
}
export interface PlanNotice {
  readonly ordinal: number; readonly boundary: 'start' | 'end' | 'user-day';
  readonly adjustment: 'shifted-gap' | 'first-fold' | 'first-valid-day' | 'empty-civil-day';
  readonly nominal: WallTime | DateOnly; readonly instant: Instant;
}
export interface CollisionReason { readonly kind: 'user' | 'holiday'; readonly source: string; readonly id: string; readonly text: string; }
export interface PlannedOccurrence {
  readonly occurrence: NormalizedOccurrence;
  readonly aliases: readonly OccurrenceIdentity[];
  readonly reasons: readonly CollisionReason[];
  readonly excluded: boolean;
}
export interface OccurrencePlan {
  /** Complete nominal sequence before exclusions and merging, with positive ordinals. */
  readonly nominal: readonly NormalizedOccurrence[];
  /** Resolved interval order, then original ordinal. Coincident equal intervals merge. */
  readonly occurrences: readonly PlannedOccurrence[];
  readonly included: readonly PlannedOccurrence[];
  readonly excluded: readonly PlannedOccurrence[];
  readonly notices: readonly PlanNotice[];
}
const wall = (value: number): WallTime => wallFromModel(new Date(value));
const instant = (value: number): Instant => instantFromDate(new Date(value));
const day = (value: number): DateOnly => dateFromModel(new Date(value));
const weekday = (value: number): Weekday => ((new Date(value).getUTCDay() || 7) as Weekday);
const positive = (n: number): boolean => Number.isSafeInteger(n) && n > 0;
const validWeekday = (n: number): boolean => Number.isInteger(n) && n >= 1 && n <= 7;
const monthDays = (year: number, month: number): number => {
  const value = new Date(0); value.setUTCFullYear(year, month + 1, 0); return value.getUTCDate();
};
const civilDate = (year: number, month: number, date: number): number => {
  const value = new Date(0); value.setUTCFullYear(year, month, date); return +value;
};

/** First actual boundary at/after midnight, not timed gap-position shifting. */
function civilBoundary(value: DateOnly, rules: ZoneRules, ordinal: number,
                       boundary: PlanNotice['boundary'], notices: PlanNotice[]): Instant {
  const midnight = wall(+modelFromDate(value));
  if (midnight.value < rules.wallStart || midnight.value >= rules.wallEnd) return fail('UNREPRESENTABLE_RANGE');
  const exact = rules.segments.flatMap(segment => {
    const at = midnight.value - segment.offsetMilliseconds;
    return at >= segment.start.value && at < segment.end.value ? [at] : [];
  }).sort((a, b) => a - b);
  let result: Instant;
  if (!exact.length) {
    const candidates = rules.segments.flatMap(segment => {
      const at = Math.max(segment.start.value, midnight.value - segment.offsetMilliseconds);
      return at < segment.end.value && at + segment.offsetMilliseconds >= midnight.value ? [at] : [];
    });
    if (!candidates.length) return fail('UNREPRESENTABLE_RANGE');
    result = instant(candidates.reduce((a, b) => Math.min(a, b)));
    wallAtInstant(result, rules);
    notices.push(Object.freeze({ordinal, boundary, adjustment: 'first-valid-day', nominal: value, instant: result}));
  } else {
    result = instant(exact[0]);
    if (exact.length > 1) notices.push(Object.freeze({ordinal, boundary, adjustment: 'first-fold', nominal: value, instant: result}));
  }
  return result;
}

function selectedDate(year: number, month: number, seedDay: number, selector: MonthSelector): number | undefined {
  const original = new Date(seedDay), date = original.getUTCDate(), length = monthDays(year, month);
  if (selector === 'DAY') return date <= length ? civilDate(year, month, date) : undefined;
  if (selector === 'LAST') return civilDate(year, month, length);
  const seedLength = monthDays(original.getUTCFullYear(), original.getUTCMonth());
  const work = weekday(seedDay) <= 5;
  const matches = (value: number): boolean => selector === 'WEEK' || selector === 'WEEKINV'
    ? weekday(value) === weekday(seedDay) : (weekday(value) <= 5) === work;
  const seedMatches = Array.from({length: seedLength}, (_, i) => i + 1)
    .filter(d => matches(civilDate(original.getUTCFullYear(), original.getUTCMonth(), d)));
  const reverse = selector === 'WEEKINV' || selector === 'WORKINV';
  const position = reverse ? seedMatches.length - seedMatches.indexOf(date) : seedMatches.indexOf(date) + 1;
  const dates = Array.from({length}, (_, i) => civilDate(year, month, i + 1)).filter(matches);
  return dates[reverse ? dates.length - position : position - 1];
}

/** Calendar candidates; invalid month dates consume neither ordinal nor COUNT. */
function* candidates(start: number, rule: PlanRecurrence | undefined): Generator<number> {
  if (!rule) { yield start; return; }
  const firstDay = Math.floor(start / DAY) * DAY, clock = start - firstDay;
  if (rule.frequency === 'DAILY') {
    for (let index = 0; ; index++) {
      const value = start + index * rule.interval * DAY;
      if (!Number.isSafeInteger(value) || new Date(value).getUTCFullYear() > 9999) return;
      yield value;
    }
  } else if (rule.frequency === 'WEEKLY') {
    const week = firstDay - ((weekday(firstDay) - rule.weekStart + 7) % 7) * DAY;
    const weekdays = [...new Set(rule.weekdays)].sort((a, b) =>
      (a - rule.weekStart + 7) % 7 - (b - rule.weekStart + 7) % 7);
    for (let index = 0; ; index++) {
      const base = week + index * rule.interval * 7 * DAY;
      if (!Number.isSafeInteger(base) || new Date(base).getUTCFullYear() > 9999) return;
      for (const w of weekdays) {
        const value = base + ((w - rule.weekStart + 7) % 7) * DAY + clock;
        if (new Date(value).getUTCFullYear() > 9999) return;
        if (value >= start) yield value;
      }
    }
  } else {
    const date = new Date(start), firstMonth = date.getUTCFullYear() * 12 + date.getUTCMonth();
    for (let index = 0; ; index++) {
      const monthIndex = firstMonth + index * rule.interval * (rule.frequency === 'YEARLY' ? 12 : 1);
      const year = Math.floor(monthIndex / 12), month = monthIndex % 12;
      if (!Number.isSafeInteger(monthIndex) || year > 9999) return;
      const value = selectedDate(year, month, firstDay, rule.selector);
      if (value !== undefined && value + clock >= start) yield value + clock;
    }
  }
}

function validateRule(rule: PlanRecurrence | undefined, seed: PlanSeed, start: number): void {
  if (!rule) return;
  if (!positive(rule.interval) || !['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'].includes(rule.frequency)) return fail('INVALID_REQUEST');
  if (!rule.end || !['count', 'until', 'cutoff'].includes(rule.end.kind)) return fail('FINITE_REQUIRED');
  if (rule.end.kind === 'count' && !positive(rule.end.count)) return fail('INVALID_REQUEST');
  if (rule.end.kind === 'until') modelFromDate(rule.end.day);
  if (rule.end.kind === 'cutoff') {
    dateFromInstant(rule.end.instant);
    if (seed.kind !== 'named') return fail('INVALID_REQUEST');
  }
  if (rule.frequency === 'WEEKLY') {
    if (!validWeekday(rule.weekStart) || !rule.weekdays.length || !rule.weekdays.every(validWeekday)) return fail('INVALID_REQUEST');
    if (!rule.weekdays.includes(weekday(start))) return fail('SELECTOR_MISMATCH');
  }
  if (rule.frequency === 'MONTHLY' || rule.frequency === 'YEARLY') {
    if (!['DAY', 'LAST', 'WEEK', 'WEEKINV', 'WORK', 'WORKINV'].includes(rule.selector)) return fail('INVALID_REQUEST');
    const date = new Date(start);
    if (selectedDate(date.getUTCFullYear(), date.getUTCMonth(), Math.floor(start / DAY) * DAY, rule.selector)
      !== Math.floor(start / DAY) * DAY) return fail('SELECTOR_MISMATCH');
  }
}

type NumericInterval = {start: number; end: number; point: boolean};
function interval(occurrence: NormalizedOccurrence): NumericInterval {
  if (occurrence.kind === 'named') return {start: occurrence.start.instant.value, end: occurrence.end.value,
    point: occurrence.durationMilliseconds === 0};
  if (occurrence.kind === 'floating') return {start: occurrence.start.value, end: occurrence.end.value,
    point: occurrence.durationMilliseconds === 0};
  return {start: occurrence.intervalStart.value, end: occurrence.intervalEnd.value, point: false};
}
const overlaps = (event: NumericInterval, exclusion: {start: number; end: number}): boolean => event.point
  ? exclusion.start <= event.start && event.start < exclusion.end
  : event.start < event.end && event.start < exclusion.end && exclusion.start < event.end;

/** All-or-error: no generator/stream escapes before coverage and reasons are complete. */
export function buildOccurrencePlan(request: PlanRequest): OccurrencePlan {
  try { return build(request); }
  catch (error) {
    if (error instanceof RangeError) return fail('RESOURCE_FAILURE');
    throw error;
  }
}
function build(request: PlanRequest): OccurrencePlan {
  if (!request.series || !['named', 'floating', 'all-day'].includes(request.seed.kind)) return fail('INVALID_REQUEST');
  const input = request.seed, notices: PlanNotice[] = [];
  // Revalidate/copy tables once at entry. No runtime provider can mutate an accepted table.
  const rules = input.kind === 'floating' ? undefined : zoneRules(input.rules.timezone, input.rules.source, input.rules.segments);
  const start = input.kind === 'all-day' ? +modelFromDate(input.start) : +modelFromWall(input.start);
  const end = input.kind === 'all-day' ? +modelFromDate(input.endExclusive) : +modelFromWall(input.end);
  if (end < start || (input.kind === 'all-day' && end === start)) return fail('INVALID_REQUEST');
  const seed = input.kind === 'named' ? namedSeed(input.start, input.end, rules!) : undefined;
  if (seed) for (const [boundary, resolution] of [['start', seed.start], ['end', seed.end]] as const) {
    if (resolution.adjustment !== 'exact') notices.push(Object.freeze({ordinal: 1, boundary,
      adjustment: resolution.adjustment, nominal: resolution.nominal, instant: resolution.instant}));
  }
  const rule = request.recurrence;
  validateRule(rule, input, start);
  const userDays = (request.userDays ?? []).map(item => {
    if (!item.id || !item.reason) return fail('INVALID_REQUEST');
    return Object.freeze({...item, day: day(+modelFromDate(item.day))});
  });
  if (input.kind === 'floating' && request.holidays?.length) return fail('HOLIDAY_ZONE_REQUIRED');
  const nominal: NormalizedOccurrence[] = [];
  for (const value of candidates(start, rule)) {
    const label = day(value);
    if (rule?.end.kind === 'until' && label.value > rule.end.day.value) break;
    if (rule?.end.kind === 'cutoff') {
      // Stop only beyond a conservative wall projection of the exact cutoff.
      const maxOffset = rules!.segments.reduce((max, s) => Math.max(max, s.offsetMilliseconds), -Infinity);
      if (value > rule.end.instant.value + maxOffset) break;
      if (resolveNamed(wall(value), rules!).instant.value > rule.end.instant.value) continue;
    }
    const ordinal = nominal.length + 1;
    let occurrence: NormalizedOccurrence;
    if (input.kind === 'named') {
      occurrence = namedOccurrence(request.series, ordinal, wall(value), seed!, rules!);
      if (ordinal > 1 && occurrence.kind === 'named' && occurrence.start.adjustment !== 'exact') notices.push(Object.freeze({
        ordinal, boundary: 'start', adjustment: occurrence.start.adjustment, nominal: occurrence.start.nominal, instant: occurrence.start.instant}));
    } else if (input.kind === 'floating') {
      occurrence = floatingOccurrence(request.series, ordinal, wall(value), wall(value + end - start));
    } else {
      const endExclusive = day(value + end - start);
      const intervalStart = civilBoundary(label, rules!, ordinal, 'start', notices);
      const intervalEnd = civilBoundary(endExclusive, rules!, ordinal, 'end', notices);
      if (intervalEnd.value < intervalStart.value) return fail('UNREPRESENTABLE_RANGE');
      const identity = Object.freeze({series: request.series, ordinal, nominalStart: label});
      occurrence = Object.freeze({kind: 'all-day', identity, start: label, endExclusive,
        timezone: rules!.timezone, intervalStart, intervalEnd});
      if (intervalStart.value === intervalEnd.value) notices.push(Object.freeze({ordinal, boundary: 'start',
        adjustment: 'empty-civil-day', nominal: label, instant: intervalStart}));
    }
    nominal.push(occurrence);
    if (!rule || (rule.end.kind === 'count' && nominal.length === rule.end.count)) break;
  }
  if (!nominal.length || (rule?.end.kind === 'count' && nominal.length !== rule.end.count)) return fail('UNREPRESENTABLE_RANGE');
  // A finite UNTIL extending outside the DATE serialization domain cannot occur;
  // COUNT exhausting that domain fails above, never returning a shortened plan.
  const evaluated = nominal.map(occurrence => ({occurrence, ...interval(occurrence)}))
    .sort((a, b) => a.start - b.start || a.end - b.end || a.occurrence.identity.ordinal - b.occurrence.identity.ordinal);
  const exclusions: {start: number; end: number; reason: CollisionReason}[] = [];
  const realStart = evaluated[0].start;
  const realEnd = evaluated.reduce((last, item) => Math.max(last, item.end, item.point ? item.start + 1 : item.end), realStart);
  const minOffset = rules?.segments.reduce((min, s) => Math.min(min, s.offsetMilliseconds), Infinity) ?? 0;
  const maxOffset = rules?.segments.reduce((max, s) => Math.max(max, s.offsetMilliseconds), -Infinity) ?? 0;
  for (const item of userDays) {
    // Ignore unrelated dates outside the conservative full-span wall corridor.
    // Do not demand a timezone table for years that cannot overlap this request.
    if (item.day.value + DAY <= realStart + minOffset || item.day.value > realEnd + maxOffset) continue;
    const next = day(item.day.value + DAY);
    const a = rules ? civilBoundary(item.day, rules, 0, 'user-day', notices).value : item.day.value;
    const b = rules ? civilBoundary(next, rules, 0, 'user-day', notices).value : next.value;
    if (b < a) return fail('UNREPRESENTABLE_RANGE');
    exclusions.push({start: a, end: b, reason: Object.freeze({kind: 'user', source: 'user', id: item.id, text: item.reason})});
  }
  for (const provider of request.holidays ?? []) {
    if (!provider.id) return fail('INVALID_REQUEST');
    const batch = provider.load(instant(realStart), instant(realEnd));
    if (!batch.complete || !batch.source || +dateFromInstant(batch.start) > realStart || +dateFromInstant(batch.end) < realEnd)
      return fail('INCOMPLETE_HOLIDAYS');
    for (const item of batch.intervals) {
      const a = +dateFromInstant(item.start), b = +dateFromInstant(item.end);
      if (!item.id || !item.reason || b <= a) return fail('INVALID_REQUEST');
      exclusions.push({start: a, end: b, reason: Object.freeze({kind: 'holiday', source: provider.id, id: item.id, text: item.reason})});
    }
  }
  exclusions.sort((a, b) => a.start - b.start || a.end - b.end);
  const groups = new Map<string, {occurrence: NormalizedOccurrence; aliases: OccurrenceIdentity[]; reasons: Map<string, CollisionReason>}>();
  let cursor = 0;
  let active: typeof exclusions = [];
  for (const item of evaluated) {
    // Add all intervals that can reach this end; retain long intervals across later starts.
    while (cursor < exclusions.length && exclusions[cursor].start <= Math.max(item.start, item.end)) active.push(exclusions[cursor++]);
    active = active.filter(exclusion => exclusion.end > item.start);
    const key = JSON.stringify([item.occurrence.kind, item.start, item.end, item.point]);
    let group = groups.get(key);
    if (!group) { group = {occurrence: item.occurrence, aliases: [], reasons: new Map()}; groups.set(key, group); }
    group.aliases.push(item.occurrence.identity);
    for (const exclusion of active) if (overlaps(item, exclusion)) {
      const reason = exclusion.reason;
      group.reasons.set(JSON.stringify([reason.kind, reason.source, reason.id, reason.text]), reason);
    }
  }
  const occurrences = [...groups.values()].map(group => Object.freeze({occurrence: group.occurrence,
    aliases: Object.freeze(group.aliases.sort((a, b) => a.ordinal - b.ordinal)),
    reasons: Object.freeze([...group.reasons.values()].sort((a, b) =>
      JSON.stringify(a).localeCompare(JSON.stringify(b), 'en-US'))), excluded: group.reasons.size > 0}));
  return Object.freeze({nominal: Object.freeze(nominal), occurrences: Object.freeze(occurrences),
    included: Object.freeze(occurrences.filter(o => !o.excluded)), excluded: Object.freeze(occurrences.filter(o => o.excluded)),
    notices: Object.freeze(notices)});
}

export interface HolidayYear {
  readonly complete: boolean; readonly source: string; readonly intervals: readonly HolidayInterval[];
}

/**
 * Optional annual-source adapter. Each annual result must include ALL public
 * intervals intersecting that country civil year, even those labeled in another
 * year. A labels-only catalogue is not automatically certified by this adapter.
 * Explicit country rules select years from the full real span, not the event label.
 * The caller chooses/proves the backend and its supported years; no 2080 fallback.
 */
export function countryHolidaySource(id: string, input: ZoneRules, loadYear: (year: number) => HolidayYear): HolidaySource {
  const rules = zoneRules(input.timezone, input.source, input.segments);
  return Object.freeze({id, load: (start: Instant, end: Instant): HolidayBatch => {
    dateFromInstant(start); dateFromInstant(end);
    if (end.value < start.value || start.value < rules.segments[0].start.value
      || end.value > rules.segments[rules.segments.length - 1].end.value) return fail('INCOMPLETE_HOLIDAYS');
    const years = new Set<number>();
    for (const segment of rules.segments) {
      const a = Math.max(start.value, segment.start.value), b = Math.min(end.value, segment.end.value);
      if (a >= b) continue;
      const first = new Date(a + segment.offsetMilliseconds).getUTCFullYear();
      const last = new Date(b - 1 + segment.offsetMilliseconds).getUTCFullYear();
      if (first < 0 || last > 9999) return fail('UNREPRESENTABLE_RANGE');
      for (let year = first; year <= last; year++) years.add(year);
    }
    const intervals: HolidayInterval[] = [], sources: string[] = [];
    for (const year of [...years].sort((a, b) => a - b)) {
      const result = loadYear(year);
      if (!result.complete || !result.source) return fail('INCOMPLETE_HOLIDAYS');
      for (const item of result.intervals) intervals.push(item);
      sources.push(result.source);
    }
    return {start, end, intervals, complete: true, source: sources.join('; ') || rules.source};
  }});
}

/** Stable date-label projection for callers; never an ICS exclusion formatter. */
export function nominalDate(occurrence: NormalizedOccurrence): string {
  return dateLabel(day(occurrence.identity.nominalStart.value));
}
