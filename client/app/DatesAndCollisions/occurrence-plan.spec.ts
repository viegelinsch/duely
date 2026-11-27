import {
  buildOccurrencePlan, countryHolidaySource, HolidayInterval, HolidaySource, nominalDate, OccurrencePlanError,
  PlanRecurrence, PlanRequest, PlanSeed
} from './occurrence-plan';
import { dateOnly, instantFromDate, wallFromModel, zoneRules, ZoneRules } from '../shared/date-boundary';
import { HolidayCatalogService } from './HolidayCatalogService';
import { loadHolidayCatalogue } from './holiday-catalogue';

// KL16: the catalogue is a lazily imported chunk in the app; specs load it once.
beforeAll(async () => { await loadHolidayCatalogue(); });

const wall = (text: string) => wallFromModel(new Date(text + 'Z'));
const instant = (text: string) => instantFromDate(new Date(text));
const rules = (zone: string, start: string, end: string, first: number, changes: readonly [string, number][] = []): ZoneRules => {
  const entries: readonly [string, number][] = [[start, first], ...changes];
  return zoneRules(zone, 'independent literal fixture offsets, not a production database', entries.map(([time, offset], index) => ({
    start: instant(time), end: instant(entries[index + 1]?.[0] ?? end), offsetMilliseconds: offset * 60000
  })));
};
const utc = () => rules('UTC', '1900-01-01T00:00:00Z', '2200-01-01T00:00:00Z', 0);
const berlin = () => rules('Europe/Berlin', '2031-01-01T00:00:00Z', '2033-02-01T00:00:00Z', 60,
  [['2031-03-30T01:00:00Z', 120], ['2031-10-26T01:00:00Z', 60],
    ['2032-03-28T01:00:00Z', 120], ['2032-10-31T01:00:00Z', 60]]);
const apia = () => rules('Pacific/Apia', '2011-12-01T00:00:00Z', '2012-02-01T00:00:00Z', -600,
  [['2011-12-30T10:00:00Z', 840]]);
const floating = (start = '2032-01-01T09:00:00', end = '2032-01-01T10:00:00'): PlanSeed => ({kind: 'floating', start: wall(start), end: wall(end)});
const count = (frequency: 'DAILY', total: number, interval = 1): PlanRecurrence => ({frequency, interval, end: {kind: 'count', count: total}});
const request = (seed: PlanSeed, recurrence?: PlanRecurrence): PlanRequest => ({series: 'literal-series', seed, recurrence});
const dates = (value: PlanRequest) => buildOccurrencePlan(value).nominal.map(nominalDate);
const holiday = (id: string, start: string, end: string, reason = id): HolidayInterval => ({id, start: instant(start), end: instant(end), reason});
const source = (intervals: readonly HolidayInterval[], id = 'literal-country'): HolidaySource => ({id,
  load: (start, end) => ({start, end, source: 'literal complete fixture', complete: true, intervals})});
const error = (run: () => unknown, code: string) => {
  try { run(); throw Error('Expected explicit failure'); }
  catch (failure) { expect((failure as OccurrencePlanError).code).toBe(code); }
};

describe('KL09-B2 complete calendar candidates', () => {
  it('counts ordered daily starts before exclusions with no replenishment', () => {
    const value = {...request(floating(), count('DAILY', 3, 2)), userDays: [
      {id: 'one', day: dateOnly('2032-01-01'), reason: 'Vom Benutzer ausgeschlossen'},
      {id: 'three', day: dateOnly('2032-01-03'), reason: 'Vom Benutzer ausgeschlossen'}]};
    const plan = buildOccurrencePlan(value);
    expect(plan.nominal.map(nominalDate)).toEqual(['2032-01-01', '2032-01-03', '2032-01-05']);
    expect(plan.included.map(o => nominalDate(o.occurrence))).toEqual(['2032-01-05']);
    expect(plan.excluded.map(o => [nominalDate(o.occurrence), o.reasons.map(r => r.text)]))
      .toEqual([['2032-01-01', ['Vom Benutzer ausgeschlossen']], ['2032-01-03', ['Vom Benutzer ausgeschlossen']]]);
  });

  it('uses actual weekly cardinality, unique weekdays and explicit Monday week anchoring', () => {
    expect(dates(request(floating('2032-01-05T09:00:00', '2032-01-05T10:00:00'), {
      frequency: 'WEEKLY', interval: 2, weekdays: [3, 1, 3], weekStart: 1, end: {kind: 'count', count: 5}
    }))).toEqual(['2032-01-05', '2032-01-07', '2032-01-19', '2032-01-21', '2032-02-02']);
  });

  it('distinguishes Sunday and Monday interval anchoring without a host default', () => {
    const seed = floating('2032-01-04T09:00:00', '2032-01-04T10:00:00');
    const make = (weekStart: 1 | 7): PlanRecurrence => ({frequency: 'WEEKLY', interval: 2,
      weekdays: [7, 1], weekStart, end: {kind: 'count', count: 4}});
    expect(dates(request(seed, make(1)))).toEqual(['2032-01-04', '2032-01-12', '2032-01-18', '2032-01-26']);
    expect(dates(request(seed, make(7)))).toEqual(['2032-01-04', '2032-01-05', '2032-01-18', '2032-01-19']);
  });

  it('skips invalid month dates without consuming COUNT', () => {
    expect(dates(request(floating('2032-01-31T09:00:00', '2032-01-31T10:00:00'), {
      frequency: 'MONTHLY', selector: 'DAY', interval: 1, end: {kind: 'count', count: 4}
    }))).toEqual(['2032-01-31', '2032-03-31', '2032-05-31', '2032-07-31']);
  });

  it.each([
    ['DAY', '2032-02-07', ['2032-02-07', '2032-03-07', '2032-04-07']],
    ['LAST', '2032-02-29', ['2032-02-29', '2032-03-31', '2032-04-30']],
    ['WEEK', '2032-02-07', ['2032-02-07', '2032-03-06', '2032-04-03']],
    ['WEEKINV', '2032-02-07', ['2032-02-07', '2032-03-06', '2032-04-03']],
    ['WORK', '2032-02-06', ['2032-02-06', '2032-03-05', '2032-04-07']],
    ['WORKINV', '2032-02-27', ['2032-02-27', '2032-03-31', '2032-04-30']],
    ['WORKINV', '2032-02-20', ['2032-02-20', '2032-03-24', '2032-04-23']],
    ['WEEKINV', '2032-02-13', ['2032-02-13', '2032-03-12', '2032-04-16']],
    ['WORK', '2032-02-08', ['2032-02-08', '2032-03-13', '2032-04-10']],
    ['WORKINV', '2032-02-29', ['2032-02-29', '2032-03-28', '2032-04-25']]
  ] as const)('expands monthly %s including weekday/weekend grouping from %s', (selector, start, expected) => {
    expect(dates(request(floating(start + 'T09:00:00', start + 'T10:00:00'), {
      frequency: 'MONTHLY', selector, interval: 1, end: {kind: 'count', count: 3}
    }))).toEqual([...expected]);
  });

  it.each([
    ['DAY', '2032-02-29', ['2032-02-29', '2036-02-29', '2040-02-29']],
    ['LAST', '2032-02-29', ['2032-02-29', '2033-02-28', '2034-02-28']],
    ['WEEK', '2032-02-07', ['2032-02-07', '2033-02-05', '2034-02-04']],
    ['WEEKINV', '2032-02-27', ['2032-02-27', '2033-02-25', '2034-02-24']],
    ['WORK', '2032-02-06', ['2032-02-06', '2033-02-07', '2034-02-07']],
    ['WORKINV', '2032-02-27', ['2032-02-27', '2033-02-28', '2034-02-28']],
    ['WORK', '2032-02-08', ['2032-02-08', '2033-02-12', '2034-02-11']],
    ['WORKINV', '2032-02-29', ['2032-02-29', '2033-02-27', '2034-02-26']]
  ] as const)('expands yearly %s within the seed month from %s', (selector, start, expected) => {
    expect(dates(request(floating(start + 'T09:00:00', start + 'T10:00:00'), {
      frequency: 'YEARLY', selector, interval: 1, end: {kind: 'count', count: 3}
    }))).toEqual([...expected]);
  });

  it('verifies the weekend ordinal fixture independently: February 8 is the third weekend day', () => {
    expect([1, 7, 8].map(d => new Date('2032-02-' + String(d).padStart(2, '0') + 'T00:00:00Z').getUTCDay())).toEqual([0, 6, 0]);
  });

  it('skips missing fifth weekdays and honors interval across a year boundary', () => {
    expect(dates(request(floating('2032-01-30T09:00:00', '2032-01-30T10:00:00'), {
      frequency: 'MONTHLY', selector: 'WEEK', interval: 1, end: {kind: 'count', count: 3}
    }))).toEqual(['2032-01-30', '2032-04-30', '2032-07-30']);
    expect(dates(request(floating('2032-11-30T09:00:00', '2032-11-30T10:00:00'), {
      frequency: 'MONTHLY', selector: 'LAST', interval: 2, end: {kind: 'count', count: 3}
    }))).toEqual(['2032-11-30', '2033-01-31', '2033-03-31']);
  });

  it('includes the final nominal UNTIL day even when its duration ends later', () => {
    const value = request(floating('2032-02-07T22:00:00', '2032-02-08T02:00:00'), {
      frequency: 'DAILY', interval: 1, end: {kind: 'until', day: dateOnly('2032-02-10')}
    });
    const plan = buildOccurrencePlan(value);
    expect(plan.nominal.map(nominalDate)).toEqual(['2032-02-07', '2032-02-08', '2032-02-09', '2032-02-10']);
    const last = plan.nominal[3];
    expect(last.kind === 'floating' && new Date(last.end.value).toISOString()).toBe('2032-02-11T02:00:00.000Z');
  });

  it('never introduces a 2080 fallback or a +100-year cap', () => {
    expect(dates(request(floating('2126-11-20T09:00:00', '2126-11-20T10:00:00'), count('DAILY', 2))))
      .toEqual(['2126-11-20', '2126-11-21']);
  });

  it('fails unbounded, fractional, invalid selectors and unsynchronized starts explicitly', () => {
    error(() => buildOccurrencePlan(request(floating(), count('DAILY', 1.5))), 'INVALID_REQUEST');
    error(() => buildOccurrencePlan(request(floating(), {...count('DAILY', 2), interval: 0})), 'INVALID_REQUEST');
    error(() => buildOccurrencePlan(request(floating(), {frequency: 'DAILY', interval: 1} as PlanRecurrence)), 'FINITE_REQUIRED');
    error(() => buildOccurrencePlan(request(floating(), {frequency: 'MONTHLY', selector: 'LAST', interval: 1,
      end: {kind: 'count', count: 2}})), 'SELECTOR_MISMATCH');
    error(() => buildOccurrencePlan(request(floating(), {frequency: 'WEEKLY', weekdays: [], weekStart: 1, interval: 1,
      end: {kind: 'count', count: 2}})), 'INVALID_REQUEST');
    error(() => buildOccurrencePlan(request(floating(), {frequency: 'WEEKLY', weekdays: [1], weekStart: 1, interval: 1,
      end: {kind: 'count', count: 2}})), 'SELECTOR_MISMATCH');
  });

  it('skips the Gregorian century exception and honors multi-year interval', () => {
    expect(dates(request(floating('2096-02-29T09:00:00', '2096-02-29T10:00:00'), {
      frequency: 'YEARLY', selector: 'DAY', interval: 4, end: {kind: 'count', count: 3}
    }))).toEqual(['2096-02-29', '2104-02-29', '2108-02-29']);
  });

  it('fails an impossible complete COUNT rather than returning the representable prefix', () => {
    error(() => buildOccurrencePlan(request(floating('9999-12-31T09:00:00', '9999-12-31T10:00:00'), count('DAILY', 2))), 'UNREPRESENTABLE_RANGE');
    error(() => buildOccurrencePlan(request(floating(), {frequency: 'DAILY', interval: 1,
      end: {kind: 'until', day: dateOnly('2031-12-31')}})), 'UNREPRESENTABLE_RANGE');
  });
});

describe('KL09-B2 named time and civil-day policies', () => {
  it('shifts generated gaps consuming COUNT and retains nominal clocks and exact elapsed endpoints', () => {
    const value = request({kind: 'named', rules: berlin(), start: wall('2032-03-27T02:30:00'), end: wall('2032-03-27T04:30:00')}, count('DAILY', 3));
    const plan = buildOccurrencePlan(value);
    expect(plan.nominal.map(nominalDate)).toEqual(['2032-03-27', '2032-03-28', '2032-03-29']);
    expect(plan.nominal.map(o => o.kind === 'named' && [new Date(o.start.instant.value).toISOString(), new Date(o.end.value).toISOString()]))
      .toEqual([['2032-03-27T01:30:00.000Z', '2032-03-27T03:30:00.000Z'],
        ['2032-03-28T01:30:00.000Z', '2032-03-28T03:30:00.000Z'], ['2032-03-29T00:30:00.000Z', '2032-03-29T02:30:00.000Z']]);
    expect(plan.notices.map(n => [n.ordinal, n.adjustment])).toEqual([[2, 'shifted-gap']]);
  });

  it('chooses first-fold starts but does not resolve computed endpoints back to the first fold', () => {
    const plan = buildOccurrencePlan(request({kind: 'named', rules: berlin(), start: wall('2032-10-30T01:30:00'), end: wall('2032-10-30T03:30:00')}, count('DAILY', 2)));
    const last = plan.nominal[1];
    expect(last.kind === 'named' && new Date(last.end.value).toISOString()).toBe('2032-10-31T01:30:00.000Z');
    expect(last.kind === 'named' && new Date(last.endWall.value).toISOString()).toBe('2032-10-31T02:30:00.000Z');
    const fold = buildOccurrencePlan(request({kind: 'named', rules: berlin(), start: wall('2032-10-31T02:30:00'), end: wall('2032-10-31T03:30:00')}));
    expect(fold.notices.map(n => n.adjustment)).toEqual(['first-fold']);
  });

  it('keeps a skipped final nominal day and merges equal resolved intervals without replenishing COUNT', () => {
    const seed: PlanSeed = {kind: 'named', rules: apia(), start: wall('2011-12-29T09:00:00'), end: wall('2011-12-29T10:00:00')};
    const plan = buildOccurrencePlan(request(seed, count('DAILY', 3)));
    expect(plan.nominal.map(nominalDate)).toEqual(['2011-12-29', '2011-12-30', '2011-12-31']);
    expect(plan.occurrences.map(o => o.aliases.map(a => a.ordinal))).toEqual([[1], [2, 3]]);
    const until = buildOccurrencePlan(request(seed, {frequency: 'DAILY', interval: 1, end: {kind: 'until', day: dateOnly('2011-12-30')}}));
    expect(until.nominal.map(nominalDate)).toEqual(['2011-12-29', '2011-12-30']);
    const last = until.nominal[1];
    expect(last.kind === 'named' && new Date(last.start.resolved.value).toISOString()).toBe('2011-12-31T09:00:00.000Z');
  });

  it('distinguishes exact UTC cutoff from inclusive DATE membership', () => {
    const seed: PlanSeed = {kind: 'named', rules: berlin(), start: wall('2032-02-07T09:00:00'), end: wall('2032-02-07T10:00:00')};
    expect(dates(request(seed, {frequency: 'DAILY', interval: 1, end: {kind: 'cutoff', instant: instant('2032-02-10T08:00:00Z')}})))
      .toEqual(['2032-02-07', '2032-02-08', '2032-02-09', '2032-02-10']);
    expect(dates(request(seed, {frequency: 'DAILY', interval: 1, end: {kind: 'cutoff', instant: instant('2032-02-10T07:59:59Z')}})))
      .toEqual(['2032-02-07', '2032-02-08', '2032-02-09']);
  });

  it.each([['2032-03-28', '2032-03-29', 23], ['2032-10-31', '2032-11-01', 25]] as const)(
    'keeps exclusive DATE spans %s / %s as %i real hours', (start, end, hours) => {
      const plan = buildOccurrencePlan(request({kind: 'all-day', rules: berlin(), start: dateOnly(start), endExclusive: dateOnly(end)}));
      const first = plan.nominal[0];
      expect(first.kind === 'all-day' && (first.intervalEnd.value - first.intervalStart.value) / 3600000).toBe(hours);
      expect(first.kind === 'all-day' && first.endExclusive).toEqual(dateOnly(end));
    });

  it('uses the first valid boundary for a missing midnight, not its shifted position', () => {
    const table = rules('America/Santiago', '2032-01-01T00:00:00Z', '2032-02-01T00:00:00Z', 0, [['2032-01-10T23:30:00Z', 60]]);
    const plan = buildOccurrencePlan(request({kind: 'all-day', rules: table, start: dateOnly('2032-01-11'), endExclusive: dateOnly('2032-01-12')}));
    const first = plan.nominal[0];
    expect(first.kind === 'all-day' && new Date(first.intervalStart.value).toISOString()).toBe('2032-01-10T23:30:00.000Z');
    expect(plan.notices.map(n => n.adjustment)).toEqual(['first-valid-day']);
  });

  it('takes the first repeated midnight and leaves an entirely skipped DATE as an empty civil interval', () => {
    const fold = rules('America/Havana', '2032-01-01T00:00:00Z', '2032-02-01T00:00:00Z', 60, [['2032-01-11T00:00:00Z', 0]]);
    const plan = buildOccurrencePlan(request({kind: 'all-day', rules: fold, start: dateOnly('2032-01-11'), endExclusive: dateOnly('2032-01-12')}));
    const first = plan.nominal[0];
    expect(first.kind === 'all-day' && new Date(first.intervalStart.value).toISOString()).toBe('2032-01-10T23:00:00.000Z');
    expect(plan.notices.map(n => n.adjustment)).toEqual(['first-fold']);
    const skipped = buildOccurrencePlan({...request({kind: 'all-day', rules: apia(), start: dateOnly('2011-12-30'), endExclusive: dateOnly('2011-12-31')}),
      holidays: [source([holiday('day', '2011-12-30T10:00:00Z', '2011-12-31T10:00:00Z')])]});
    const item = skipped.nominal[0];
    expect(item.kind === 'all-day' && item.intervalStart.value === item.intervalEnd.value).toBe(true);
    expect(skipped.excluded).toEqual([]);
    expect(skipped.notices.map(n => n.adjustment)).toEqual(['first-valid-day', 'empty-civil-day']);
  });

  it('uses actual half-hour gaps and keeps floating clocks zone-free', () => {
    const lordHowe = rules('Australia/Lord_Howe', '2032-09-01T00:00:00Z', '2032-11-01T00:00:00Z', 630,
      [['2032-10-02T15:30:00Z', 660]]);
    const plan = buildOccurrencePlan(request({kind: 'named', rules: lordHowe,
      start: wall('2032-10-02T02:15:00'), end: wall('2032-10-02T03:15:00')}, count('DAILY', 2)));
    const last = plan.nominal[1];
    expect(last.kind === 'named' && new Date(last.start.resolved.value).toISOString()).toBe('2032-10-03T02:45:00.000Z');
    expect(last.kind === 'named' && new Date(last.end.value).toISOString()).toBe('2032-10-02T16:45:00.000Z');
    const unchanged = buildOccurrencePlan(request(floating('2032-03-27T02:30:00', '2032-03-27T03:30:00'), count('DAILY', 3)));
    expect(unchanged.nominal.map(o => o.kind === 'floating' && new Date(o.start.value).getUTCHours())).toEqual([2, 2, 2]);
    expect(unchanged.notices).toEqual([]);
  });

  it('requires complete table coverage through the last endpoint and never returns a partial plan', () => {
    const narrow = rules('UTC', '2032-01-01T00:00:00Z', '2032-01-03T00:00:00Z', 0);
    error(() => buildOccurrencePlan(request({kind: 'named', rules: narrow, start: wall('2032-01-01T09:00:00'), end: wall('2032-01-01T10:00:00')}, count('DAILY', 3))), 'OUTSIDE_COVERAGE');
    error(() => buildOccurrencePlan(request({kind: 'named', rules: narrow, start: wall('2032-01-02T22:00:00'), end: wall('2032-01-03T02:00:00')})), 'OUTSIDE_COVERAGE');
  });
});

describe('KL09-B2 full-span reasons and immutable results', () => {
  it.each([
    ['2032-01-01T22:00:00', '2032-01-02T02:00:00', true],
    ['2032-01-01T22:00:00', '2032-01-02T00:00:00', false],
    ['2032-01-03T00:00:00', '2032-01-03T02:00:00', false],
    ['2032-01-02T00:00:00', '2032-01-02T00:00:00', true],
    ['2032-01-03T00:00:00', '2032-01-03T00:00:00', false]
  ] as const)('evaluates overnight/half-open/point interval %s / %s', (start, end, excluded) => {
    const plan = buildOccurrencePlan({...request({kind: 'named', rules: utc(), start: wall(start), end: wall(end)}),
      holidays: [source([holiday('holiday', '2032-01-02T00:00:00Z', '2032-01-03T00:00:00Z')])]});
    expect(plan.occurrences[0].excluded).toBe(excluded);
    expect(plan.occurrences[0].aliases[0].nominalStart).toEqual(wall(start));
  });

  it('evaluates all user days over a multi-day span, including its final day after UNTIL', () => {
    const plan = buildOccurrencePlan({...request(floating('2032-01-01T22:00:00', '2032-01-04T02:00:00'), count('DAILY', 1)), userDays: [
      {id: 'a', day: dateOnly('2032-01-02'), reason: 'Second day'},
      {id: 'b', day: dateOnly('2032-01-04'), reason: 'Last day'}]});
    expect(plan.excluded[0].reasons.map(r => r.text)).toEqual(['Second day', 'Last day']);
  });

  it('keeps all distinct country intervals/reasons sharing a label, and unions alias reasons', () => {
    const seed: PlanSeed = {kind: 'named', rules: apia(), start: wall('2011-12-29T09:00:00'), end: wall('2011-12-29T10:00:00')};
    const h = holiday('same-label', '2011-12-30T18:00:00Z', '2011-12-30T20:00:00Z', 'Country A');
    const plan = buildOccurrencePlan({...request(seed, count('DAILY', 3)), holidays: [source([h, h], 'a'),
      source([holiday('same-label', '2011-12-30T19:00:00Z', '2011-12-31T00:00:00Z', 'Country B')], 'b')],
      userDays: [{id: 'user', day: dateOnly('2011-12-31'), reason: 'Vom Benutzer ausgeschlossen'}]});
    expect(plan.excluded).toHaveLength(1);
    expect(plan.excluded[0].aliases.map(a => a.ordinal)).toEqual([2, 3]);
    expect(plan.excluded[0].reasons.map(r => r.text)).toEqual(['Country A', 'Country B', 'Vom Benutzer ausgeschlossen']);
    expect(plan.included.map(o => o.aliases.map(a => a.ordinal))).toEqual([[1]]);
  });

  it('requests complete real spans including preceding/following country years, not nominal start years', () => {
    const requested: [string, string][] = [];
    const provider: HolidaySource = {id: 'de', load: (start, end) => {
      requested.push([new Date(start.value).toISOString(), new Date(end.value).toISOString()]);
      return {start, end, complete: true, source: 'cross-year literal', intervals: [
        holiday('ny', '2031-12-31T23:00:00Z', '2032-01-01T23:00:00Z', 'Neujahr')]};
    }};
    const la = rules('America/Los_Angeles', '2031-12-01T00:00:00Z', '2032-02-01T00:00:00Z', -480);
    const plan = buildOccurrencePlan({...request({kind: 'all-day', rules: la, start: dateOnly('2031-12-31'), endExclusive: dateOnly('2032-01-02')}), holidays: [provider]});
    expect(requested).toEqual([['2031-12-31T08:00:00.000Z', '2032-01-02T08:00:00.000Z']]);
    expect(plan.excluded.map(o => nominalDate(o.occurrence))).toEqual(['2031-12-31']);
    const east = rules('Pacific/Kiritimati', '2031-12-01T00:00:00Z', '2032-02-01T00:00:00Z', 840);
    buildOccurrencePlan({...request({kind: 'all-day', rules: east, start: dateOnly('2032-01-01'), endExclusive: dateOnly('2032-01-02')}), holidays: [provider]});
    expect(requested[1]).toEqual(['2031-12-31T10:00:00.000Z', '2032-01-01T10:00:00.000Z']);
  });

  it('fails floating holiday requests and incomplete provider coverage, including point coverage', () => {
    error(() => buildOccurrencePlan({...request(floating()), holidays: [source([])]}), 'HOLIDAY_ZONE_REQUIRED');
    const seed: PlanSeed = {kind: 'named', rules: utc(), start: wall('2032-01-01T09:00:00'), end: wall('2032-01-01T09:00:00')};
    const incomplete: HolidaySource = {id: 'missing', load: (start, end) => ({start, end, complete: false, source: 'missing', intervals: []})};
    error(() => buildOccurrencePlan({...request(seed), holidays: [incomplete]}), 'INCOMPLETE_HOLIDAYS');
    const short: HolidaySource = {id: 'short', load: start => ({start, end: start, complete: true, source: 'short', intervals: []})};
    error(() => buildOccurrencePlan({...request(seed), holidays: [short]}), 'INCOMPLETE_HOLIDAYS');
  });

  it('loads every intersecting country year through the explicit annual-source adapter', () => {
    const loaded: number[] = [];
    const provider = countryHolidaySource('de', berlin(), year => {
      loaded.push(year);
      return {complete: true, source: 'finite annual fixture', intervals: year === 2032 ? [
        holiday('ny', '2031-12-31T23:00:00Z', '2032-01-01T23:00:00Z', 'Neujahr')] : []};
    });
    const la = rules('America/Los_Angeles', '2031-12-01T00:00:00Z', '2032-02-01T00:00:00Z', -480);
    const plan = buildOccurrencePlan({...request({kind: 'all-day', rules: la, start: dateOnly('2031-12-31'), endExclusive: dateOnly('2032-01-02')}), holidays: [provider]});
    expect(loaded).toEqual([2031, 2032]);
    expect(plan.excluded.map(o => nominalDate(o.occurrence))).toEqual(['2031-12-31']);
    const missing = countryHolidaySource('de', berlin(), () => ({complete: false, source: 'unknown', intervals: []}));
    error(() => buildOccurrencePlan({...request({kind: 'named', rules: berlin(), start: wall('2032-01-01T09:00:00'), end: wall('2032-01-01T10:00:00')}), holidays: [missing]}), 'INCOMPLETE_HOLIDAYS');
  });

  it('ignores unrelated user-date years, but retains all relevant full-span exclusions', () => {
    const plan = buildOccurrencePlan({...request({kind: 'named', rules: berlin(), start: wall('2032-01-01T09:00:00'), end: wall('2032-01-01T10:00:00')}), userDays: [
      {id: 'past', day: dateOnly('1900-01-01'), reason: 'Past'}, {id: 'future', day: dateOnly('9999-12-31'), reason: 'Future'},
      {id: 'today', day: dateOnly('2032-01-01'), reason: 'Today'}]});
    expect(plan.excluded[0].reasons.map(r => r.text)).toEqual(['Today']);
  });

  it('copies inputs and deeply freezes the plan without discarding milliseconds or mutating dates', () => {
    const value = {...request(floating('2032-01-01T09:15:23.125', '2032-01-01T10:15:23.250'), count('DAILY', 2)),
      userDays: [{id: 'u', day: dateOnly('2032-01-02'), reason: 'Excluded'}]};
    const before = JSON.stringify(value);
    const plan = buildOccurrencePlan(value);
    expect(JSON.stringify(value)).toBe(before);
    expect(plan.nominal.map(o => o.kind === 'floating' && o.start.value % 1000)).toEqual([125, 125]);
    expect(Object.isFrozen(plan)).toBe(true);
    expect(Object.isFrozen(plan.excluded[0].reasons[0])).toBe(true);
    expect(Object.isFrozen(plan.occurrences[0].aliases[0].nominalStart)).toBe(true);
  });

  it('retains the independent raw 15-date/reason oracle separately from the new occurrence identity', () => {
    const expected = [
      ['2032-01-01', 'Neujahr'], ['2032-01-06', 'Heilige Drei Könige'], ['2032-03-26', 'Karfreitag'],
      ['2032-03-29', 'Ostermontag'], ['2032-05-01', 'Maifeiertag'], ['2032-05-06', 'Christi Himmelfahrt'],
      ['2032-05-17', 'Pfingstmontag'], ['2032-05-27', 'Fronleichnam'], ['2032-08-08', 'Augsburger Friedensfest'],
      ['2032-08-15', 'Mariä Himmelfahrt'], ['2032-10-03', 'Tag der Deutschen Einheit'], ['2032-10-31', 'Reformationstag'],
      ['2032-11-01', 'Allerheiligen'], ['2032-12-25', '1. Weihnachtstag'], ['2032-12-26', '2. Weihnachtstag']
    ];
    const raw = new HolidayCatalogService().getPublicHolidays([{country: 'de', state: 'ni'}, {country: 'de', state: 'by', region: 'a'}], 'de', 2032);
    const union = [...new Map(raw.map(h => [h.date.slice(0, 10), [h.date.slice(0, 10), h.name]])).values()].sort();
    expect(union).toEqual(expected);
    const rawInstants = [...new Map(raw.map(h => [h.date.slice(0, 10), new Date(h.start).toISOString()])).values()].sort();
    expect(rawInstants).toEqual([
      '2031-12-31T23:00:00.000Z', '2032-01-05T23:00:00.000Z', '2032-03-25T23:00:00.000Z',
      '2032-03-28T22:00:00.000Z', '2032-04-30T22:00:00.000Z', '2032-05-05T22:00:00.000Z',
      '2032-05-16T22:00:00.000Z', '2032-05-26T22:00:00.000Z', '2032-08-07T22:00:00.000Z',
      '2032-08-14T22:00:00.000Z', '2032-10-02T22:00:00.000Z', '2032-10-30T22:00:00.000Z',
      '2032-10-31T23:00:00.000Z', '2032-12-24T23:00:00.000Z', '2032-12-25T23:00:00.000Z'
    ]);
    const provider = source(raw.map(h => ({id: h.rule, start: instantFromDate(h.start), end: instantFromDate(h.end), reason: h.name})), 'de');
    const plan = buildOccurrencePlan({...request({kind: 'named', rules: berlin(), start: wall('2032-01-01T09:00:00'), end: wall('2032-01-01T10:00:00')},
      {frequency: 'DAILY', interval: 1, end: {kind: 'until', day: dateOnly('2032-12-31')}}), holidays: [provider]});
    expect(plan.nominal).toHaveLength(366);
    expect(plan.excluded.map(o => [nominalDate(o.occurrence), [...new Set(o.reasons.map(r => r.text))][0]])).toEqual(expected);
    expect(plan.excluded).toHaveLength(15);
    expect(plan.excluded[0].occurrence.kind === 'named' && new Date(plan.excluded[0].occurrence.start.instant.value).toISOString())
      .toBe('2032-01-01T08:00:00.000Z');
  });
});
