/**
 * KL10-B1: the public-export boundary.
 *
 * Every assertion here is about a decision the accepted KL08 contract already
 * fixed (D3, D5, D6, D13, D14, D15, D16) plus the two user decisions taken for
 * this task: a mandatory default event zone (Europe/Berlin) and a measured
 * 50,000-start ceiling. The module is pure, so the specs use plain model values
 * and never start Angular.
 */

import type { Appointment } from './appointment';
import type { RecurringSettings } from './recurring-settings';
import { wallDateFromParts } from '../shared/wall-clock';
import {
  DEFAULT_EVENT_TIMEZONE, ExportBlockedError, ExportPlan, MAX_PLANNED_OCCURRENCES, SERIES_HORIZON, prepareExport
} from './export-plan';

/** A model value: UTC fields carry the wall clock the user picked. */
const wall = (label: string, hours = 9, minutes = 0): Date => {
  const [year, month, day] = label.split('-').map(Number);
  return wallDateFromParts(year, month - 1, day, hours, minutes);
};

const base: RecurringSettings = {
  frequency: 'NEVER', interval: 1, ends: 'NEVER',
  monday: false, tuesday: false, wednesday: false, thursday: false, friday: false, saturday: false, sunday: false,
  repByMonthly: 'MONTH', repByYearly: 'DAYMONTHYEAR', count: 1, untilDate: '2032-03-01', exclusions: []
};

const settings = (overrides: Partial<RecurringSettings>): RecurringSettings => ({...base, ...overrides});

const event = (overrides: Partial<Appointment> = {}): Appointment => ({
  start: wall('2032-02-10'), end: wall('2032-02-10', 10), summary: 'Probe',
  timezone: 'Europe/Berlin', recurringSettings: settings({}), ...overrides
});

const issues = (plan: ExportPlan) => plan.issues.map(issue => issue.code);
const notices = (plan: ExportPlan) => plan.notices.map(notice => notice.code);
const only = (overrides: Partial<Appointment> = {}): ExportPlan => prepareExport([event(overrides)]);

describe('KL10-B1 mandatory event timezone', () => {
  it('fills a missing zone with the mandatory default and reports it', () => {
    const plan = only({timezone: undefined, floating: undefined});
    expect(plan.ok).toBe(true);
    expect(plan.prepared[0].timezone).toBe(DEFAULT_EVENT_TIMEZONE);
    expect(plan.prepared[0].floating).toBe(false);
    expect(plan.notices).toEqual([{code: 'DEFAULT_TIMEZONE', appointment: 0, detail: DEFAULT_EVENT_TIMEZONE}]);
  });

  it('keeps an explicitly floating event floating instead of defaulting it', () => {
    const plan = only({timezone: undefined, floating: true});
    expect(plan.ok).toBe(true);
    expect(plan.prepared[0].floating).toBe(true);
    expect(plan.prepared[0].timezone).toBeUndefined();
    expect(notices(plan)).toEqual([]);
  });

  it('treats the legacy floating sentinel like the floating flag', () => {
    const plan = only({timezone: 'floating', floating: undefined});
    expect(plan.prepared[0].floating).toBe(true);
    expect(plan.prepared[0].timezone).toBeUndefined();
  });
});

describe('KL10-B1 start, interval and count validation', () => {
  it('refuses an appointment without a valid start', () => {
    const plan = only({start: new Date('not a date')});
    expect(plan.ok).toBe(false);
    expect(issues(plan)).toEqual(['INVALID_START']);
    expect(plan.prepared).toEqual([]);
  });

  it('refuses a non-integer or empty interval', () => {
    expect(issues(only({recurringSettings: settings({frequency: 'DAILY', interval: 0})}))).toEqual(['INVALID_INTERVAL']);
    expect(issues(only({recurringSettings: settings({frequency: 'DAILY', interval: 1.5})}))).toEqual(['INVALID_INTERVAL']);
  });

  it('refuses a non-integer or empty count (D13 whole number)', () => {
    const ends = {frequency: 'DAILY' as const, ends: 'COUNT' as const};
    expect(issues(only({recurringSettings: settings({...ends, count: 0})}))).toEqual(['INVALID_COUNT']);
    expect(issues(only({recurringSettings: settings({...ends, count: 2.5})}))).toEqual(['INVALID_COUNT']);
    expect(prepareExport([event({recurringSettings: settings({...ends, count: 3})})]).ok).toBe(true);
  });

  it('refuses a missing or unparseable final day', () => {
    const ends = {frequency: 'DAILY' as const, ends: 'UNTIL' as const};
    expect(issues(only({recurringSettings: settings({...ends, untilDate: undefined})}))).toEqual(['INVALID_UNTIL']);
    expect(issues(only({recurringSettings: settings({...ends, untilDate: '2032-02-31'})}))).toEqual(['INVALID_UNTIL']);
  });

  it('allows the first start day as final day and refuses anything earlier (D13)', () => {
    const ends = {frequency: 'DAILY' as const, ends: 'UNTIL' as const};
    expect(prepareExport([event({recurringSettings: settings({...ends, untilDate: '2032-02-10'})})]).ok).toBe(true);
    const plan = only({recurringSettings: settings({...ends, untilDate: '2032-02-09'})});
    expect(plan.ok).toBe(false);
    expect(plan.issues).toEqual([{code: 'UNTIL_BEFORE_START', appointment: 0, detail: '2032-02-09'}]);
  });
});

describe('KL10-B1 inclusive final day (D5/D15)', () => {
  const ends = {frequency: 'DAILY' as const, ends: 'UNTIL' as const, untilDate: '2032-02-12'};

  it('turns the stored day label into a named end-of-day instant', () => {
    const plan = only({timezone: 'Europe/Berlin', recurringSettings: settings(ends)});
    const until = plan.prepared[0].until as Date;
    expect(until).toBeInstanceOf(Date);
    // 23:59:59.999 CET on the final day, i.e. a real UTC instant.
    expect(until.toISOString()).toBe('2032-02-12T22:59:59.999Z');
    expect(plan.prepared[0].untilLabel).toBe('2032-02-12');
    expect(plan.notices).toEqual([{code: 'INCLUSIVE_UNTIL', appointment: 0, detail: '2032-02-12'}]);
  });

  it('applies the same day in the event zone, not in the exporting host zone', () => {
    const plan = only({timezone: 'America/Los_Angeles', recurringSettings: settings(ends)});
    expect((plan.prepared[0].until as Date).toISOString()).toBe('2032-02-13T07:59:59.999Z');
  });

  it('keeps a floating cutoff as a wall-clock holder', () => {
    const plan = only({floating: true, timezone: undefined, recurringSettings: settings(ends)});
    const until = plan.prepared[0].until as Date;
    expect([until.getUTCFullYear(), until.getUTCMonth(), until.getUTCDate()]).toEqual([2032, 1, 12]);
    expect([until.getUTCHours(), until.getUTCMinutes(), until.getUTCSeconds()]).toEqual([23, 59, 59]);
  });

  it('passes an all-day cutoff as a DATE label, never shifted (D6)', () => {
    const plan = only({allDay: true, end: wall('2032-02-13'), recurringSettings: settings(ends)});
    expect(plan.ok).toBe(true);
    expect(plan.prepared[0].until).toBe('2032-02-12');
  });
});

describe('KL10-B1 complete finite coverage (D14)', () => {
  const holiday = [{type: 'holidays', holiday_countries: 'DE'}];
  const ownDate = [{type: 'date', date: '2032-02-11'}];

  it('refuses corrections on a series without a finite end', () => {
    for (const exclusions of [holiday, ownDate]) {
      const plan = only({recurringSettings: settings({frequency: 'DAILY', ends: 'NEVER', exclusions})});
      expect(issues(plan)).toEqual(['FINITE_END_REQUIRED']);
    }
    expect(prepareExport([event({recurringSettings: settings({frequency: 'NEVER'})})]).ok).toBe(true);
  });

  it('refuses a COUNT whose bound reaches past the retained correction horizon', () => {
    const plan = only({recurringSettings: settings({
      frequency: 'DAILY', ends: 'COUNT', count: 1, exclusions: ownDate
    })});
    expect(plan.ok).toBe(true);
    const beyond = only({recurringSettings: settings({
      frequency: 'DAILY', ends: 'COUNT', count: 20000, exclusions: ownDate
    })});
    expect(issues(beyond)).toEqual(['CORRECTION_HORIZON']);
  });

  it('keeps a finite UNTIL series with corrections exportable', () => {
    const plan = only({recurringSettings: settings({
      frequency: 'DAILY', ends: 'UNTIL', untilDate: '2032-12-31', exclusions: holiday
    })});
    expect(plan.ok).toBe(true);
  });

  it('refuses holiday corrections on an explicitly floating event (D3/D16)', () => {
    const plan = only({
      floating: true, timezone: undefined,
      recurringSettings: settings({frequency: 'DAILY', ends: 'UNTIL', untilDate: '2032-12-31', exclusions: holiday})
    });
    expect(plan.issues).toEqual([{code: 'FLOATING_HOLIDAYS', appointment: 0}]);
  });

  it('accepts holiday corrections on a defaulted zone, with the notice', () => {
    const plan = only({
      timezone: undefined, floating: undefined,
      recurringSettings: settings({frequency: 'DAILY', ends: 'UNTIL', untilDate: '2032-12-31', exclusions: holiday})
    });
    expect(plan.ok).toBe(true);
    expect(notices(plan)).toEqual(['DEFAULT_TIMEZONE', 'INCLUSIVE_UNTIL']);
  });
});

/**
 * KL44: the file has to define every instance it generates.
 *
 * RFC 5545 §3.6.5 requires the VTIMEZONE a recurring component names to describe
 * all of that component's instances, and this export publishes a finite table. A
 * series with no end is therefore published through SERIES_HORIZON. These guards
 * fix that day, the notice that announces it, and the untouched bounded paths.
 */
describe('KL44 the series horizon of an export that has no end', () => {
  // The seed is a Tuesday, so the series needs no weekday correction: these
  // guards are about the end of the series, not about KL10-B1's weekdays.
  const unbounded = (overrides: Partial<Appointment> = {}): ExportPlan =>
    only({recurringSettings: settings({frequency: 'WEEKLY', tuesday: true, ends: 'NEVER'}), ...overrides});

  it('ends a named series on the retained last day, read in the event zone', () => {
    const plan = unbounded();
    expect(plan.ok).toBe(true);
    expect(plan.prepared[0].untilLabel).toBe(SERIES_HORIZON);
    // 23:59:59.999 Berlin is 22:59:59.999Z on that day.
    expect((plan.prepared[0].until as Date).toISOString()).toBe('2080-12-31T22:59:59.999Z');
  });

  it('announces the horizon once and reports nothing else', () => {
    expect(notices(unbounded())).toEqual(['SERIES_HORIZON']);
    expect(unbounded().notices).toEqual([{code: 'SERIES_HORIZON', appointment: 0, detail: SERIES_HORIZON}]);
  });

  it('keeps a floating cutoff a wall holder and an all-day cutoff a DATE', () => {
    const floating = unbounded({floating: true, timezone: undefined}).prepared[0].until as Date;
    expect([floating.getUTCFullYear(), floating.getUTCMonth(), floating.getUTCDate()]).toEqual([2080, 11, 31]);
    expect([floating.getUTCHours(), floating.getUTCMinutes(), floating.getUTCSeconds()]).toEqual([23, 59, 59]);
    const allDay = unbounded({allDay: true, end: wall('2032-02-11')});
    expect(allDay.prepared[0].until).toBe(SERIES_HORIZON);
  });

  it('leaves every bounded series and every one-off untouched', () => {
    const counted = only({recurringSettings: settings({frequency: 'WEEKLY', tuesday: true, ends: 'COUNT', count: 3})});
    expect(counted.prepared[0].until).toBeUndefined();
    expect(notices(counted)).toEqual([]);
    const cutoff = only({recurringSettings: settings({frequency: 'WEEKLY', tuesday: true, ends: 'UNTIL', untilDate: '2032-03-01'})});
    expect(notices(cutoff)).toEqual(['INCLUSIVE_UNTIL']);
    const oneOff = only();
    expect(oneOff.prepared[0].until).toBeUndefined();
    expect(notices(oneOff)).toEqual([]);
  });

  it('does not promise an export when the plan is blocked', () => {
    const plan = unbounded({recurringSettings: settings({
      frequency: 'DAILY', ends: 'NEVER', exclusions: [{type: 'holidays', holiday_countries: 'DE'}]
    })});
    expect(issues(plan)).toEqual(['FINITE_END_REQUIRED']);
    expect(notices(plan)).toEqual([]);
  });
});

describe('KL10-B1 measured resource ceiling', () => {
  it('accepts the documented limit and refuses one start more', () => {
    const at = only({recurringSettings: settings({frequency: 'DAILY', ends: 'COUNT', count: MAX_PLANNED_OCCURRENCES})});
    expect(at.ok).toBe(true);
    const over = only({recurringSettings: settings({frequency: 'DAILY', ends: 'COUNT', count: MAX_PLANNED_OCCURRENCES + 1})});
    expect(over.issues).toEqual([{code: 'RESOURCE_LIMIT', appointment: 0, detail: String(MAX_PLANNED_OCCURRENCES)}]);
  });

  it('keeps the editable +100-year daily suggestion inside the ceiling', () => {
    const plan = only({recurringSettings: settings({frequency: 'DAILY', ends: 'UNTIL', untilDate: '2132-02-10'})});
    expect(plan.ok).toBe(true);
  });

  it('keeps a weekly estimate by whole weeks, so a century stays exportable', () => {
    const plan = only({recurringSettings: settings({
      frequency: 'WEEKLY', monday: true, ends: 'UNTIL', untilDate: '2132-02-10'
    })});
    expect(plan.ok).toBe(true);
  });

  it('refuses a daily series that runs past the ceiling', () => {
    const plan = only({recurringSettings: settings({frequency: 'DAILY', ends: 'UNTIL', untilDate: '2182-02-10'})});
    expect(plan.issues).toEqual([{code: 'RESOURCE_LIMIT', appointment: 0, detail: String(MAX_PLANNED_OCCURRENCES)}]);
  });
});

describe('KL10-B1 selector normalization', () => {
  // These series have no end, so every plan below also carries KL44's horizon
  // notice. It is listed first because the cap is decided before the selector
  // and weekday rules are normalized.
  const monthly = (repByMonthly: RecurringSettings['repByMonthly'], start = '2032-02-10') =>
    only({start: wall(start), recurringSettings: settings({frequency: 'MONTHLY', repByMonthly})});

  it('rewrites a last-day rule that cannot schedule the entered start', () => {
    const plan = monthly('MONTHINV');
    expect(notices(plan)).toEqual(['SERIES_HORIZON', 'SELECTOR_REWRITTEN']);
    expect(plan.prepared[0].recurrence).toEqual({freq: 'MONTHLY', interval: 1});
  });

  it('keeps a last-day rule that does schedule the entered start', () => {
    const plan = monthly('MONTHINV', '2032-02-29');
    expect(notices(plan)).toEqual(['SERIES_HORIZON']);
    expect(plan.prepared[0].recurrence).toEqual({freq: 'MONTHLY', interval: 1, byMonthDay: [-1]});
  });

  it('maps the ordinal month rules onto BYDAY plus BYSETPOS', () => {
    expect(monthly('WEEK').prepared[0].recurrence).toEqual({freq: 'MONTHLY', interval: 1, byDay: ['TU'], bySetPos: 2});
    expect(monthly('WEEKINV').prepared[0].recurrence).toEqual({freq: 'MONTHLY', interval: 1, byDay: ['TU'], bySetPos: -3});
  });

  it('keeps workday grouping separate for a workday and a weekend seed', () => {
    // 2032-02-10 is a Tuesday, the 7th workday of February 2032.
    expect(monthly('WORK').prepared[0].recurrence).toEqual({
      freq: 'MONTHLY', interval: 1, byDay: ['MO', 'TU', 'WE', 'TH', 'FR'], bySetPos: 7
    });
    // 2032-02-07 is a Saturday, the 2nd weekend day of February 2032.
    expect(monthly('WORK', '2032-02-07').prepared[0].recurrence).toEqual({
      freq: 'MONTHLY', interval: 1, byDay: ['SA', 'SU'], bySetPos: 2
    });
  });

  it('rewrites the yearly last-day rule by the same rule', () => {
    const plan = only({recurringSettings: settings({frequency: 'YEARLY', repByYearly: 'DAYMONTHYEARINV'})});
    expect(notices(plan)).toEqual(['SERIES_HORIZON', 'SELECTOR_REWRITTEN']);
    expect(plan.prepared[0].recurrence).toEqual({freq: 'YEARLY', interval: 1, byMonth: [2]});
  });
});

describe('KL10-B1 weekly days', () => {
  it('refuses a weekly series without any weekday', () => {
    const plan = only({recurringSettings: settings({frequency: 'WEEKLY'})});
    expect(plan.issues).toEqual([{code: 'INVALID_WEEKLY_DAYS', appointment: 0}]);
  });

  it('adds the seed weekday with a notice and sorts Monday first with WKST=MO', () => {
    // 2032-02-10 is a Tuesday; Monday and Wednesday are selected instead.
    const plan = only({recurringSettings: settings({frequency: 'WEEKLY', monday: true, wednesday: true})});
    expect(plan.prepared[0].recurrence).toEqual({
      freq: 'WEEKLY', interval: 1, byDay: ['MO', 'TU', 'WE'], startOfWeek: 'MO'
    });
    expect(plan.notices).toEqual([
      {code: 'SERIES_HORIZON', appointment: 0, detail: SERIES_HORIZON},
      {code: 'WEEKDAY_ADDED', appointment: 0, detail: 'TU'}
    ]);
  });

  it('does not add a weekday notice when the seed is already selected', () => {
    const plan = only({recurringSettings: settings({frequency: 'WEEKLY', tuesday: true})});
    // The seeded weekday needs no correction; the only notice is the horizon.
    expect(notices(plan)).toEqual(['SERIES_HORIZON']);
    expect(plan.prepared[0].recurrence).toEqual({freq: 'WEEKLY', interval: 1, byDay: ['TU'], startOfWeek: 'MO'});
  });
});

describe('KL10-B1 all-day range (D6)', () => {
  it('requires one full included day', () => {
    expect(issues(only({allDay: true, end: wall('2032-02-10')}))).toEqual(['INVALID_ALL_DAY_RANGE']);
    expect(issues(only({allDay: true, end: undefined}))).toEqual(['INVALID_ALL_DAY_RANGE']);
    expect(prepareExport([event({allDay: true, end: wall('2032-02-11')})]).ok).toBe(true);
  });
});

describe('KL10-B1 complete decision, never a prefix', () => {
  it('reports every blocking appointment with its index and keeps the valid ones', () => {
    const plan = prepareExport([
      event({summary: 'first'}),
      event({start: new Date('broken')}),
      event({summary: 'third', recurringSettings: settings({frequency: 'WEEKLY'})})
    ]);
    expect(plan.ok).toBe(false);
    expect(plan.issues).toEqual([
      {code: 'INVALID_START', appointment: 1},
      {code: 'INVALID_WEEKLY_DAYS', appointment: 2}
    ]);
    expect(plan.prepared.map(prepared => prepared.index)).toEqual([0]);
    expect(Object.isFrozen(plan)).toBe(true);
    expect(Object.isFrozen(plan.issues)).toBe(true);
    expect(Object.isFrozen(plan.notices)).toBe(true);
  });

  it('never mutates the appointment it validates', () => {
    const appointment = event({
      allDay: true, end: wall('2032-02-13'),
      recurringSettings: settings({frequency: 'DAILY', ends: 'UNTIL', untilDate: '2032-02-12'})
    });
    const before = JSON.stringify(appointment);
    const plan = prepareExport([appointment]);
    expect(plan.prepared[0].appointment).toBe(appointment);
    expect(JSON.stringify(appointment)).toBe(before);
    expect(appointment.recurringSettings!.untilDate).toBe('2032-02-12');
  });

  it('blocks the public generator instead of emitting a partial calendar', () => {
    const error = new ExportBlockedError([{code: 'RESOURCE_LIMIT', appointment: 2, detail: '50000'}]);
    expect(error).toBeInstanceOf(Error);
    expect(error.name).toBe('ExportBlockedError');
    expect(error.issues).toHaveLength(1);
    expect(error.message).toContain('3: RESOURCE_LIMIT');
  });
});

/**
 * KL11: a start inside a spring-forward gap has no wall time to publish.
 *
 * The export still succeeds, because RFC 5545 §3.3.5 defines what the written
 * digits mean for a deleted local time (offset before the gap) and that is the
 * instant the model stores. What the user does not get today is any hint that
 * the clock time they picked is not the clock time a consumer will show, so the
 * plan reports it instead of staying silent.
 */
describe('KL11 nonexistent local start', () => {
  const springForward = {start: wall('2026-03-29', 2, 30), end: wall('2026-03-29', 3, 30)};

  it('reports a start the zone skips on the spring-forward day', () => {
    const plan = only(springForward);
    expect(plan.ok).toBe(true);
    expect(plan.notices).toEqual([{code: 'NONEXISTENT_START', appointment: 0, detail: 'Europe/Berlin'}]);
  });

  it('stays quiet one day before and one day after the same wall time', () => {
    expect(notices(only({start: wall('2026-03-28', 2, 30), end: wall('2026-03-28', 3, 30)}))).toEqual([]);
    expect(notices(only({start: wall('2026-03-30', 2, 30), end: wall('2026-03-30', 3, 30)}))).toEqual([]);
  });

  it('stays quiet for the repeated hour of the fall-back day, which exists twice', () => {
    expect(notices(only({start: wall('2026-10-25', 2, 30), end: wall('2026-10-25', 3, 30)}))).toEqual([]);
  });

  it('stays quiet for a normal start, so the notice is not a blanket one', () => {
    expect(notices(only({start: wall('2026-03-29', 9, 0), end: wall('2026-03-29', 10, 0)}))).toEqual([]);
  });

  it('stays quiet for a floating appointment, which has no zone to delete the time', () => {
    expect(notices(only({...springForward, timezone: undefined, floating: true}))).toEqual([]);
  });

  it('stays quiet for an all-day appointment, whose start is a DATE', () => {
    expect(notices(only({allDay: true, start: wall('2026-03-29'), end: wall('2026-03-30')}))).toEqual([]);
  });

  it('reports a deleted start in another zone on that zone\'s own change day', () => {
    // America/New_York springs forward on 2026-03-08 at 02:00 local.
    const plan = only({timezone: 'America/New_York', start: wall('2026-03-08', 2, 30),
      end: wall('2026-03-08', 3, 30)});
    expect(plan.notices).toEqual([{code: 'NONEXISTENT_START', appointment: 0, detail: 'America/New_York'}]);
  });

  it('numbers the notice with the appointment it belongs to', () => {
    const plan = prepareExport([event({start: wall('2026-03-28', 9, 0), end: wall('2026-03-28', 10, 0)}),
      event(springForward)]);
    expect(plan.notices).toEqual([{code: 'NONEXISTENT_START', appointment: 1, detail: 'Europe/Berlin'}]);
  });
});
