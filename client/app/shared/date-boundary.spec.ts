import {
  allDayOccurrence, dateFromInstant, dateFromModel, dateLabel, dateOnly, DateBoundaryError,
  floatingOccurrence, instantFromDate, modelFromDate, modelFromWall, namedOccurrence, namedSeed,
  resolveNamed, wallAtInstant, wallFromModel, zoneRules, ZoneRules
} from './date-boundary';

const wall = (iso: string) => wallFromModel(new Date(iso + 'Z'));
const instant = (iso: string) => instantFromDate(new Date(iso));
const iso = (value: ReturnType<typeof instant>) => dateFromInstant(value).toISOString();
const rules = (zone: string, start: string, end: string, initial: number,
               changes: readonly [string, number][] = []): ZoneRules => {
  const points: readonly [string, number][] = [[start, initial], ...changes];
  return zoneRules(zone, 'independent literal fixture offsets (seconds)', points.map(([time, offset], index) => ({
    start: instant(time), end: instant(points[index + 1]?.[0] ?? end), offsetMilliseconds: offset * 1000
  })));
};
const berlin = () => rules('Europe/Berlin', '2032-01-01T00:00:00Z', '2033-01-02T00:00:00Z', 3600,
  [['2032-03-28T01:00:00Z', 7200], ['2032-10-31T01:00:00Z', 3600]]);
const la = () => rules('America/Los_Angeles', '2032-11-01T00:00:00Z', '2032-11-10T00:00:00Z', -25200,
  [['2032-11-07T09:00:00Z', -28800]]);
const lordHowe = () => rules('Australia/Lord_Howe', '2032-10-01T00:00:00Z', '2032-10-05T00:00:00Z', 37800,
  [['2032-10-02T15:30:00Z', 39600]]);
const apia = () => rules('Pacific/Apia', '2011-12-27T00:00:00Z', '2012-01-03T00:00:00Z', -36000,
  [['2011-12-30T10:00:00Z', 50400]]);
const error = (action: () => unknown, code: string) => {
  try { action(); throw Error('Expected a boundary error'); }
  catch (caught) { expect(caught).toBeInstanceOf(DateBoundaryError); expect((caught as DateBoundaryError).code).toBe(code); }
};

describe('KL09-B1 explicit date representations', () => {
  it('copies entered wall fields without a host-zone shift or millisecond loss', () => {
    const input = new Date('2032-02-07T09:10:11.123Z');
    const value = wallFromModel(input);
    input.setUTCFullYear(2000);
    expect(modelFromWall(value).toISOString()).toBe('2032-02-07T09:10:11.123Z');
    const result = modelFromWall(value);
    result.setUTCHours(0);
    expect(modelFromWall(value).getUTCHours()).toBe(9);
    expect(Object.isFrozen(value)).toBe(true);
  });

  it('does not confuse UTC-shaped wall holders with actual instants', () => {
    const entered = wall('2032-02-07T09:00:00');
    expect(entered.kind).toBe('wall');
    const actual = resolveNamed(entered, berlin()).instant;
    expect(actual.kind).toBe('instant');
    expect(iso(actual)).toBe('2032-02-07T08:00:00.000Z');
    expect(wallAtInstant(actual, berlin())).toEqual(entered);
  });

  it('round-trips DATE independently of an event timezone', () => {
    const value = dateOnly('2032-03-28');
    expect(value.kind).toBe('date');
    expect(dateLabel(value)).toBe('2032-03-28');
    expect(modelFromDate(value).toISOString()).toBe('2032-03-28T00:00:00.000Z');
    expect(dateLabel(dateFromModel(new Date('2032-03-28T23:59:59Z')))).toBe('2032-03-28');
  });

  it('preserves four-digit early years rather than remapping years 0-99 to 1900', () => {
    expect(dateLabel(dateOnly('0099-02-28'))).toBe('0099-02-28');
    expect(dateLabel(dateOnly('0000-02-29'))).toBe('0000-02-29');
  });

  it.each(['2032-02-30', '2031-02-29', '2032-00-01', '2032-13-01', '2032-01-00',
    '2032-1-01', '2032-01-01T00:00Z', '-001-01-01'])('rejects invalid DATE %s without rollover', value => {
    error(() => dateOnly(value), 'INVALID_DATE');
  });

  it('rejects invalid holders and instants without choosing a replacement', () => {
    error(() => wallFromModel(new Date(NaN)), 'INVALID_DATE');
    error(() => wallFromModel(new Date('+010000-01-01T00:00:00Z')), 'INVALID_DATE');
    error(() => instantFromDate(new Date(NaN)), 'INVALID_INSTANT');
    error(() => modelFromDate({kind: 'date', value: +new Date('2032-01-01T01:00:00Z')}), 'INVALID_DATE');
  });

  it('rejects representation tags bypassed by an untyped caller', () => {
    const entered = wall('2032-02-07T09:00:00');
    error(() => dateFromInstant(entered as unknown as ReturnType<typeof instant>), 'INVALID_INSTANT');
    error(() => modelFromDate(entered as unknown as ReturnType<typeof dateOnly>), 'INVALID_DATE');
    error(() => modelFromWall(instant('2032-02-07T09:00:00Z') as unknown as ReturnType<typeof wall>), 'INVALID_DATE');
  });
});

describe('KL09-B1 finite named-zone inversion', () => {
  it('chooses the first Berlin fold and retains both candidates', () => {
    const result = resolveNamed(wall('2032-10-31T02:30:00'), berlin());
    expect(result.adjustment).toBe('first-fold');
    expect(iso(result.instant)).toBe('2032-10-31T00:30:00.000Z');
    expect(result.candidates.map(iso)).toEqual(['2032-10-31T00:30:00.000Z', '2032-10-31T01:30:00.000Z']);
  });

  it('chooses the first Los Angeles fold independently of the exporting host', () => {
    const result = resolveNamed(wall('2032-11-07T01:30:00'), la());
    expect(iso(result.instant)).toBe('2032-11-07T08:30:00.000Z');
    expect(result.candidates.map(iso)).toEqual(['2032-11-07T08:30:00.000Z', '2032-11-07T09:30:00.000Z']);
  });

  it('shifts a generated Berlin gap by one hour, preserving nominal identity and seconds', () => {
    const nominal = wall('2032-03-28T02:30:45.123');
    const result = resolveNamed(nominal, berlin());
    expect(result.adjustment).toBe('shifted-gap');
    expect(result.shiftMilliseconds).toBe(3600000);
    expect(iso(result.instant)).toBe('2032-03-28T01:30:45.123Z');
    expect(modelFromWall(result.resolved).toISOString()).toBe('2032-03-28T03:30:45.123Z');
    expect(result.nominal).toEqual(nominal);
    expect(result.candidates).toEqual([]);
  });

  it('shifts Lord Howe by 30 minutes rather than an hour or clamping', () => {
    const result = resolveNamed(wall('2032-10-03T02:15:00'), lordHowe());
    expect(result.shiftMilliseconds).toBe(1800000);
    expect(modelFromWall(result.resolved).toISOString()).toBe('2032-10-03T02:45:00.000Z');
    expect(iso(result.instant)).toBe('2032-10-02T15:45:00.000Z');
  });

  it('retains the nominal day for an Apia timed start shifted across a whole skipped day', () => {
    const result = resolveNamed(wall('2011-12-30T12:00:00'), apia());
    expect(result.shiftMilliseconds).toBe(86400000);
    expect(modelFromWall(result.nominal).getUTCDate()).toBe(30);
    expect(modelFromWall(result.resolved).getUTCDate()).toBe(31);
    expect(iso(result.instant)).toBe('2011-12-30T22:00:00.000Z');
    // No UNTIL membership policy is inferred from this resolution.
  });

  it('retains historical second offsets without rounding to whole minutes', () => {
    const paris = rules('Europe/Paris', '1890-01-01T00:00:00Z', '1891-01-01T00:00:00Z', 561);
    const result = resolveNamed(wall('1890-06-01T12:00:00'), paris);
    expect(iso(result.instant)).toBe('1890-06-01T11:50:39.000Z');
  });

  it('uses half-open segment endpoints at the exact transition', () => {
    expect(modelFromWall(wallAtInstant(instant('2032-03-28T00:59:59.999Z'), berlin())).toISOString())
      .toBe('2032-03-28T01:59:59.999Z');
    expect(modelFromWall(wallAtInstant(instant('2032-03-28T01:00:00Z'), berlin())).toISOString())
      .toBe('2032-03-28T03:00:00.000Z');
    expect(resolveNamed(wall('2032-03-28T03:00:00'), berlin()).adjustment).toBe('exact');
  });

  it('rejects incomplete coverage instead of extending rules or truncating results', () => {
    error(() => resolveNamed(wall('2033-02-01T09:00:00'), berlin()), 'OUTSIDE_COVERAGE');
    error(() => wallAtInstant(instant('2033-01-02T00:00:00Z'), berlin()), 'OUTSIDE_COVERAGE');
    error(() => resolveNamed(wall('2032-01-01T00:00:00'), berlin()), 'OUTSIDE_COVERAGE');
  });

  it('rejects invalid, overlapping and discontinuous rule tables', () => {
    error(() => zoneRules('No/Such_Zone', 'fixture', []), 'INVALID_RULES');
    error(() => zoneRules('UTC', 'fixture', []), 'INVALID_RULES');
    const part = {start: instant('2032-01-01T00:00:00Z'), end: instant('2032-02-01T00:00:00Z'), offsetMilliseconds: 0};
    error(() => zoneRules('UTC', 'fixture', [part, part]), 'INVALID_RULES');
    error(() => zoneRules('UTC', 'fixture', [part, {...part, start: instant('2032-03-01T00:00:00Z'),
      end: instant('2032-04-01T00:00:00Z')}]), 'INVALID_RULES');
    error(() => zoneRules('UTC', 'fixture', [{...part, offsetMilliseconds: NaN}]), 'INVALID_RULES');
  });

  it('accepts a finite table without a spread-argument resource cap', () => {
    const start = instant('2032-01-01T00:00:00Z').value;
    const segments = Array.from({length: 150000}, (_, index) => ({
      start: instantFromDate(new Date(start + index * 1000)),
      end: instantFromDate(new Date(start + (index + 1) * 1000)), offsetMilliseconds: 0
    }));
    const table = zoneRules('UTC', 'synthetic dense intervals, not a timezone database', segments);
    expect(iso(resolveNamed(wall('2032-01-02T00:00:00'), table).instant)).toBe('2032-01-02T00:00:00.000Z');
  });

  it('copies rule inputs and exposes immutable offsets and candidate arrays', () => {
    const part = {start: instant('2032-01-01T00:00:00Z'), end: instant('2033-01-01T00:00:00Z'), offsetMilliseconds: 3600000};
    const input = [part], table = zoneRules('Europe/Berlin', 'literal fixed-offset fixture', input);
    part.offsetMilliseconds = 0;
    input.length = 0;
    expect(table.segments[0].offsetMilliseconds).toBe(3600000);
    expect(Object.isFrozen(table.segments)).toBe(true);
    expect(Object.isFrozen(table.segments[0])).toBe(true);
    expect(Object.isFrozen(resolveNamed(wall('2032-02-01T09:00:00'), table).candidates)).toBe(true);
  });
});

describe('KL09-B1 normalized occurrence contract (not an expander)', () => {
  it.each([['2032-03-28', 1], ['2032-10-31', 3]] as const)(
    'computes resolved seed duration across %s as %i hours, not two wall hours', (day, hours) => {
      const seed = namedSeed(wall(day + 'T01:30:00'), wall(day + 'T03:30:00'), berlin());
      expect(seed.durationMilliseconds).toBe(hours * 3600000);
    });

  it('preserves real seed duration including a shifted entered gap endpoint', () => {
    const seed = namedSeed(wall('2032-03-28T01:30:00'), wall('2032-03-28T02:30:00'), berlin());
    expect(seed.durationMilliseconds).toBe(3600000);
    expect(seed.end.adjustment).toBe('shifted-gap');
  });

  it('keeps a two-hour occurrence endpoint in the second fold without re-resolving it', () => {
    const seed = namedSeed(wall('2032-10-30T01:30:00'), wall('2032-10-30T03:30:00'), berlin());
    const occurrence = namedOccurrence('fixture-series', 2, wall('2032-10-31T01:30:00'), seed, berlin());
    expect(occurrence.kind).toBe('named');
    if (occurrence.kind !== 'named') throw Error('Expected named occurrence');
    expect(occurrence.durationMilliseconds).toBe(7200000);
    expect(iso(occurrence.start.instant)).toBe('2032-10-30T23:30:00.000Z');
    expect(iso(occurrence.end)).toBe('2032-10-31T01:30:00.000Z');
    expect(modelFromWall(occurrence.endWall).toISOString()).toBe('2032-10-31T02:30:00.000Z');
    expect(occurrence.identity.ordinal).toBe(2);
  });

  it('represents floating wall intervals without an invented instant or timezone', () => {
    const result = floatingOccurrence('floating', 1, wall('2032-03-28T02:30:00'), wall('2032-03-28T03:30:00'));
    expect(result).not.toHaveProperty('timezone');
    expect(result).not.toHaveProperty('instant');
    expect(result.kind).toBe('floating');
    if (result.kind !== 'floating') throw Error('Expected floating occurrence');
    expect(result.durationMilliseconds).toBe(3600000);
  });

  it('allows zero-duration named and floating points and rejects negative durations', () => {
    expect(namedSeed(wall('2032-02-01T09:00:00'), wall('2032-02-01T09:00:00'), berlin()).durationMilliseconds).toBe(0);
    expect(floatingOccurrence('point', 1, wall('2032-02-01T09:00:00'), wall('2032-02-01T09:00:00'))).toHaveProperty('durationMilliseconds', 0);
    error(() => namedSeed(wall('2032-02-01T10:00:00'), wall('2032-02-01T09:00:00'), berlin()), 'NEGATIVE_DURATION');
    error(() => floatingOccurrence('bad', 1, wall('2032-02-01T10:00:00'), wall('2032-02-01T09:00:00')), 'NEGATIVE_DURATION');
  });

  it.each([['2032-03-28', '2032-03-29', 23], ['2032-10-31', '2032-11-01', 25]] as const)(
    'keeps DATE boundaries %s / %s exclusive while evaluation spans %i hours', (start, end, hours) => {
      const result = allDayOccurrence('dates', 1, dateOnly(start), dateOnly(end), berlin());
      if (result.kind !== 'all-day') throw Error('Expected all-day occurrence');
      expect(dateLabel(result.start)).toBe(start);
      expect(dateLabel(result.endExclusive)).toBe(end);
      expect(result.intervalEnd.value - result.intervalStart.value).toBe(hours * 3600000);
      expect(result.identity.nominalStart.kind).toBe('date');
    });

  it('blocks skipped all-day midnight until its product policy is chosen', () => {
    error(() => allDayOccurrence('missing-day', 1, dateOnly('2011-12-30'), dateOnly('2011-12-31'), apia()), 'UNSUPPORTED_CIVIL_MIDNIGHT');
  });

  it('blocks a repeated all-day midnight rather than applying the timed-fold policy', () => {
    const havana = rules('America/Havana', '2032-11-05T00:00:00Z', '2032-11-10T00:00:00Z', -14400,
      [['2032-11-07T05:00:00Z', -18000]]);
    error(() => allDayOccurrence('repeated-midnight', 1, dateOnly('2032-11-07'), dateOnly('2032-11-08'), havana), 'UNSUPPORTED_CIVIL_MIDNIGHT');
  });

  it('rejects endpoint coverage loss and invalid identity without returning a partial occurrence', () => {
    const seed = namedSeed(wall('2032-02-01T09:00:00'), wall('2032-02-01T11:00:00'), berlin());
    error(() => namedOccurrence('coverage', 1, wall('2033-01-01T23:30:00'), seed, berlin()), 'OUTSIDE_COVERAGE');
    error(() => floatingOccurrence('', 1, wall('2032-02-01T09:00:00'), wall('2032-02-01T09:00:00')), 'INVALID_IDENTITY');
    error(() => floatingOccurrence('bad', 1.5, wall('2032-02-01T09:00:00'), wall('2032-02-01T09:00:00')), 'INVALID_IDENTITY');
  });
});
