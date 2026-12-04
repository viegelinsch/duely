import { TestBed, inject } from '@angular/core/testing';
import ical from 'ical-generator';
import type { ICalDateTimeValue, ICalEventJSONData, ICalEventJSONRepeatingData } from 'ical-generator';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import type { RecurringSettings } from './recurring-settings';
import { Appointment } from './appointment';
import { AppointmentsService } from './appointments.service';
import { StorageService } from '../storage/storage.service';
import { loadHolidayCatalogue } from '../DatesAndCollisions/holiday-catalogue';

// KL16: the catalogue is a lazily imported chunk in the app; specs load it once.
beforeAll(async () => { await loadHolidayCatalogue(); });

/**
 * Narrow ical-generator's serialised `repeating` value to its object form.
 *
 * `ICalEventJSONData.repeating` is typed `ICalEventJSONRepeatingData | string | null`:
 * ical-generator emits a structured object for the repeating options these specs
 * build, a bare string when an event was created from an RRule string, and `null`
 * for non-repeating events. Every event in this suite is created with a structured
 * repeating object, so anything else is a genuine shape regression.
 *
 * The helper therefore THROWS instead of silently returning `undefined` (as a `?.`
 * chain would) or blindly trusting the value (as an `as` cast would): a wrong shape
 * must fail the spec loudly rather than weaken the assertions. The explicit
 * `=== null` guard is required because `typeof null === 'object'`.
 *
 * The return type is the non-nullable `ICalEventJSONRepeatingData`, so downstream
 * property access type-checks and the earlier TS2531 (non-null assertion) fixes
 * cannot regress.
 */
function repeatingData(
    repeating: ICalEventJSONRepeatingData | string | null
): ICalEventJSONRepeatingData {
    if (repeating === null || typeof repeating !== 'object') {
        throw new Error(
            'Expected a structured ICalEventJSONRepeatingData object but received: ' +
            JSON.stringify(repeating)
        );
    }
    return repeating;
}

/**
 * ical-generator serialises date-time values as ISO strings in `toJSON()` (11
 * declares `start`/`end` as `string` and `repeating.until` as an
 * `ICalDateTimeValue`, whose runtime form is likewise a string). These
 * historical expectations compare the exported instants, so the serialised
 * spelling is parsed instead of compared verbatim. A missing value throws
 * rather than silently comparing against nothing, and an unsupported
 * moment/dayjs/luxon stub is rejected instead of being coerced to `Invalid
 * Date` (which would then fail an assertion with a misleading message).
 */
function instant(value: ICalDateTimeValue | null | undefined): Date {
    if (value === null || value === undefined) {
        throw new Error('Expected a serialised date-time value but received ' + String(value));
    }
    if (value instanceof Date) {
        return new Date(value.getTime());
    }
    if (typeof value === 'string') {
        return new Date(value);
    }
    throw new Error('Expected a Date or ISO string but received an unsupported date-time stub');
}

/**
 * ical-generator 11 serialises a location as an object whose title is optional
 * in the `ICalLocation` union (an address-only location has none). Every event
 * in this suite sets a title-only location, so a missing title is a regression
 * rather than an accepted shape.
 */
function locationTitle(location: ICalEventJSONData['location']): string | null {
    if (location === null || !('title' in location)) {
        return null;
    }
    return location.title;
}

// Public-flow guards deliberately leave production defects red. No populated-calendar seam.
describe('AppointmentsService public regression guards', () => {
    let service: AppointmentsService;
    let storage: StorageService;
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideTranslateService(), AppointmentsService, StorageService]
        });
        service = TestBed.inject(AppointmentsService);
        storage = TestBed.inject(StorageService);
        storage.settings.timeZone = 'floating';
        storage.settings.language = 'en';
        TestBed.inject(TranslateService).setTranslation('en', {'EXCLUDED BY USER': 'excluded by user'});
        TestBed.inject(TranslateService).use('en');
    });

    function appointment(overrides: Partial<Appointment> = {}, recurrence: Partial<RecurringSettings> = {}): Appointment {
        const seed = service.defaultAppointment();
        return {...seed, start: new Date('2032-02-07T09:00:00Z'), end: new Date('2032-02-07T10:00:00Z'),
            summary: 'Public guard', timezone: undefined, floating: true, alarms: [], ...overrides,
            recurringSettings: {...seed.recurringSettings!, untilDate: '2032-03-08', ...recurrence}};
    }
    function lines(event: Appointment): string[] {
        service.addAppointment(event);
        const text = service.getICalString().replace(/\r?\n[ \t]/g, '');
        const result = text.split(/\r?\n/);
        expect(result.filter(line => line === 'BEGIN:VEVENT')).toHaveLength(1);
        expect(result).toContain('SUMMARY:Public guard');
        return result;
    }
    function rule(result: string[]): Record<string, string> {
        const rules = result.filter(line => line.startsWith('RRULE:'));
        expect(rules).toHaveLength(1);
        const parsed: Record<string, string> = {};
        for (const part of rules[0].slice(6).split(';')) {
            const [key, value] = part.split('=');
            parsed[key] = value;
        }
        return parsed;
    }
    function ordinal(result: string[], weekday: string, position: number): void {
        const parsed = rule(result);
        // Both legal RFC representations express the same nth weekday in the selected month.
        if (parsed.BYSETPOS !== undefined) {
            expect(parsed.BYDAY).toBe(weekday);
            expect(Number(parsed.BYSETPOS)).toBe(position);
        } else {
            expect(parsed.BYDAY).toBe(`${position}${weekday}`);
        }
    }

    it('exports a simple floating wall-time event and empty public collisions', () => {
        const result = lines(appointment());
        expect(result).toContain('DTSTART:20320207T090000');
        expect(result).toContain('DTEND:20320207T100000');
        expect(result.filter(line => line.startsWith('RRULE:'))).toEqual([]);
        expect(service.getCollisions()).toEqual([]);
    });

    it('intended guard: default floating sentinel must not become a literal TZID', () => {
        storage.settings.timeZone = 'Europe/Berlin';
        const event = appointment({timezone: 'floating', floating: undefined});
        const result = lines(event);
        expect(result).toContain('X-WR-TIMEZONE:Europe/Berlin');
        expect(result).toContain('DTSTART:20320207T090000');
        expect(service.getCollisions()).toEqual([]);
    });

    it('characterizes an explicit named event timezone as preserved UTC-shaped wall components', () => {
        const result = lines(appointment({timezone: 'Europe/Berlin', floating: false}));
        expect(result).toContain('DTSTART;TZID=Europe/Berlin:20320207T090000');
        expect(result).toContain('DTEND;TZID=Europe/Berlin:20320207T100000');
        expect(service.getCollisions()).toEqual([]);
    });

    it('characterizes explicit floating flags overriding a named calendar', () => {
        storage.settings.timeZone = 'Europe/Berlin';
        const result = lines(appointment({timezone: undefined, floating: true}));
        expect(result).toContain('DTSTART:20320207T090000');
        expect(result).toContain('DTEND:20320207T100000');
        expect(service.getCollisions()).toEqual([]);
    });

    it('characterizes a missing event timezone as the mandatory Europe/Berlin default', () => {
        storage.settings.timeZone = 'Europe/Berlin';
        const result = lines(appointment({timezone: undefined, floating: undefined}));
        // The calendar-level zone stays metadata; the event itself is a named
        // zone event, not a floating one (KL10 user decision, 2026-11-27).
        expect(result).toContain('X-WR-TIMEZONE:Europe/Berlin');
        expect(result).toContain('DTSTART;TZID=Europe/Berlin:20320207T090000');
        expect(result).toContain('DTEND;TZID=Europe/Berlin:20320207T100000');
        expect(service.getCollisions()).toEqual([]);
    });

    it('characterizes UTC events separately from floating values', () => {
        const result = lines(appointment({timezone: 'UTC', floating: false}));
        expect(result).toContain('DTSTART:20320207T090000Z');
        expect(result).toContain('DTEND:20320207T100000Z');
        expect(service.getCollisions()).toEqual([]);
    });

    it('preserves supplied exclusive all-day boundaries without a time or timezone suffix', () => {
        const result = lines(appointment({allDay: true, start: new Date('2032-02-07T00:00:00Z'), end: new Date('2032-02-08T00:00:00Z')}));
        expect(result).toContain('DTSTART;VALUE=DATE:20320207');
        expect(result).toContain('DTEND;VALUE=DATE:20320208');
        expect(service.getCollisions()).toEqual([]);
    });

    it('intended guard: exports alarm content, absolute trigger, repeat and interval through addAppointment', () => {
        const event = appointment({alarms: [{type: 'display', triggerDelay: 15, triggerUnit: 'MINUTES',
            description: 'Reminder', repeat: 2, interval: 5}]});
        const alarms = event.alarms;
        const result = lines(event);
        expect(result).toContain('BEGIN:VALARM');
        expect(result).toContain('ACTION:DISPLAY');
        expect(result).toContain('TRIGGER;VALUE=DATE-TIME:20320207T084500Z');
        expect(result).toContain('DESCRIPTION:Reminder');
        expect(result).toContain('REPEAT:2');
        expect(result).toContain('DURATION:PT5M');
        expect(event.alarms).toBe(alarms);
        expect(service.getCollisions()).toEqual([]);
    });

    it('exports a single alarm action, trigger and description without mutating its model alias', () => {
        const event = appointment({alarms: [{type: 'display', triggerDelay: 15, triggerUnit: 'MINUTES', description: 'Single reminder', repeat: 1}]});
        const alarms = event.alarms;
        const result = lines(event);
        expect(result).toContain('BEGIN:VALARM');
        expect(result).toContain('ACTION:DISPLAY');
        expect(result).toContain('TRIGGER;VALUE=DATE-TIME:20320207T084500Z');
        expect(result).toContain('DESCRIPTION:Single reminder');
        expect(event.alarms).toBe(alarms);
        expect(service.getCollisions()).toEqual([]);
    });

    it('restores the RFC-mandatory UTC marker on an absolute trigger of a named event', () => {
        // ical-generator 11 writes the same UTC digits with and without `Z`,
        // depending on whether the event carries a TZID (probe-trigger-utc.mjs).
        // RFC 5545 §3.8.6.3 requires UTC, so the public generator restores the
        // marker on that single line shape and leaves every other line alone.
        const result = lines(appointment({timezone: 'Europe/Berlin', floating: false,
            alarms: [{type: 'display', triggerDelay: 15, triggerUnit: 'MINUTES',
                description: 'Named reminder', repeat: 1}]}));
        expect(result).toContain('DTSTART;TZID=Europe/Berlin:20320207T090000');
        expect(result).toContain('TRIGGER;VALUE=DATE-TIME:20320207T084500Z');
        expect(result.filter(line => /^TRIGGER;VALUE=DATE-TIME:\d{8}T\d{6}$/.test(line))).toEqual([]);
        expect(service.getCollisions()).toEqual([]);
    });

    for (const frequency of ['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'] as const) {
        it(`intended guard: exports ${frequency} COUNT without malformed empty EXDATE`, () => {
            const result = lines(appointment({}, {frequency, ends: 'COUNT', count: 3, interval: 1,
                saturday: true, repByMonthly: 'MONTH', repByYearly: 'DAYMONTHYEAR'}));
            const parsed = rule(result);
            expect(parsed.FREQ).toBe(frequency);
            expect(parsed.COUNT).toBe('3');
            expect(parsed.UNTIL).toBeUndefined();
            if (frequency === 'WEEKLY') expect(parsed.BYDAY).toBe('SA');
            expect(result.filter(line => line.startsWith('EXDATE'))).toEqual([]);
            expect(service.getCollisions()).toEqual([]);
        });
    }

    it('exports an inclusive final day as a 23:59:59 wall cutoff (D5/D15)', () => {
        // The guard fixture is floating, so the cutoff keeps wall-clock digits
        // and no UTC suffix; the day itself is the last *included* day.
        const parsed = rule(lines(appointment({}, {frequency: 'DAILY', ends: 'UNTIL', untilDate: '2032-02-10'})));
        expect(parsed.UNTIL).toBe('20320210T235959');
        expect(parsed.COUNT).toBeUndefined();
        expect(service.getCollisions()).toEqual([]);
    });

    it('exports the same inclusive final day as a real UTC instant for a named event', () => {
        const parsed = rule(lines(appointment({timezone: 'Europe/Berlin', floating: false},
            {frequency: 'DAILY', ends: 'UNTIL', untilDate: '2032-02-10'})));
        expect(parsed.UNTIL).toBe('20320210T225959Z');
        expect(parsed.COUNT).toBeUndefined();
        expect(service.getCollisions()).toEqual([]);
    });

    it('keeps a leap-day final day as the end of that day in the event zone', () => {
        const parsed = rule(lines(appointment({timezone: 'Europe/Berlin', floating: false},
            {frequency: 'DAILY', ends: 'UNTIL', untilDate: '2032-02-29'})));
        // 23:59:59 CET on the leap day is 22:59:59Z. 2033 has no February 29, so
        // a day count that ignores the leap year either loses this day or shifts
        // the cutoff; the instant proves it did neither.
        expect(parsed.UNTIL).toBe('20320229T225959Z');
    });

    it('keeps a final day that is a DST fold as the end of that day', () => {
        const parsed = rule(lines(appointment({timezone: 'Europe/Berlin', floating: false},
            {frequency: 'DAILY', ends: 'UNTIL', untilDate: '2032-10-31'})));
        // Berlin returns to CET (+01:00) at 03:00 on 2032-10-31, so 23:59:59
        // local is 22:59:59Z — an hour later than the pre-fold offset (+02:00)
        // would place the same wall time.
        expect(parsed.UNTIL).toBe('20321031T225959Z');
    });

    it('keeps the wall digits of a start inside the spring-forward gap', () => {
        const result = lines(appointment({start: new Date('2032-03-28T02:30:00Z'),
            end: new Date('2032-03-28T03:30:00Z'), timezone: 'Europe/Berlin', floating: false},
            {frequency: 'DAILY', ends: 'UNTIL', untilDate: '2032-03-29'}));
        // D1 keeps the model's wall components, so the nonexistent 02:30 stays
        // the event's wall text with its TZID (the consumer resolves it), while
        // the final day is the 29th's real end of day in CEST.
        expect(result).toContain('DTSTART;TZID=Europe/Berlin:20320328T023000');
        expect(rule(result).UNTIL).toBe('20320329T215959Z');
    });

    it('does not invent a February day for a yearly series seeded on 2032-02-29', () => {
        const result = lines(appointment({start: new Date('2032-02-29T09:00:00Z'),
            end: new Date('2032-02-29T10:00:00Z'), timezone: 'Europe/Berlin', floating: false},
            {frequency: 'YEARLY', ends: 'COUNT', count: 3, repByYearly: 'DAYMONTHYEAR'}));
        const parsed = rule(result);
        expect(result).toContain('DTSTART;TZID=Europe/Berlin:20320229T090000');
        expect(parsed.FREQ).toBe('YEARLY');
        expect(parsed.COUNT).toBe('3');
        // The day comes from DTSTART, so no BYMONTHDAY can pin 28 or 1: only
        // leap years produce an instance and COUNT spans 2032, 2036 and 2040.
        expect(parsed.BYMONTH).toBe('2');
        expect(parsed.BYMONTHDAY).toBeUndefined();
    });

    it('writes an all-day final day as a DATE UNTIL, matching DTSTART (RFC 5545 3.3.10)', () => {
        const parsed = rule(lines(appointment({allDay: true, timezone: 'Europe/Berlin', floating: false,
            start: new Date('2032-02-27T00:00:00Z'), end: new Date('2032-02-28T00:00:00Z')},
            {frequency: 'DAILY', ends: 'UNTIL', untilDate: '2032-02-29'})));
        expect(parsed.UNTIL).toBe('20320229');
    });

    it('writes the same DATE UNTIL for a floating all-day series', () => {
        const parsed = rule(lines(appointment({allDay: true, timezone: undefined, floating: true,
            start: new Date('2032-02-27T00:00:00Z'), end: new Date('2032-02-28T00:00:00Z')},
            {frequency: 'DAILY', ends: 'UNTIL', untilDate: '2032-02-29'})));
        expect(parsed.UNTIL).toBe('20320229');
    });

    it('intended guard: exports both explicit exclusions and their public date/reason collisions', () => {
        const result = lines(appointment({}, {frequency: 'DAILY', ends: 'UNTIL', untilDate: '2032-02-10', exclusions: [
            {type: 'date', date: '2032-02-08'}, {type: 'date', date: '2032-02-09'}
        ]}));
        const excluded = result.filter(line => line.startsWith('EXDATE')).join(',');
        expect(excluded).toContain('20320208T090000');
        expect(excluded).toContain('20320209T090000');
        expect(service.getCollisions()).toEqual([
            {date: new Date('2032-02-08T09:00:00Z'), reason: 'excluded by user'},
            {date: new Date('2032-02-09T09:00:00Z'), reason: 'excluded by user'}
        ]);
    });

    it('intended guard: a named event exclusion keeps its TZID and the excluded occurrence instant', () => {
        // KL09: a named event reports the excluded occurrence as a real instant in
        // its own zone, and the EXDATE digits are that instant read in the same
        // zone. 09:00 Europe/Berlin on 2032-02-08 is 08:00Z, whatever the host.
        const result = lines(appointment({timezone: 'Europe/Berlin', floating: false},
            {frequency: 'DAILY', ends: 'UNTIL', untilDate: '2032-02-10', exclusions: [
                {type: 'date', date: '2032-02-08'}
            ]}));
        expect(result.filter(line => line.startsWith('EXDATE')))
            .toEqual(['EXDATE;TZID=Europe/Berlin:20320208T090000']);
        expect(service.getCollisions()).toEqual([{date: new Date('2032-02-08T08:00:00Z'),
            reason: 'excluded by user', timezone: 'Europe/Berlin'}]);
    });

    it('intended guard: COUNT describes pre-exclusion occurrences and excludes only dates in that set', () => {
        const result = lines(appointment({}, {frequency: 'DAILY', ends: 'COUNT', count: 3, exclusions: [
            {type: 'date', date: '2032-02-08'}, {type: 'date', date: '2032-02-12'}
        ]}));
        expect(rule(result).COUNT).toBe('3');
        const excluded = result.filter(line => line.startsWith('EXDATE')).join(',');
        expect(excluded).toContain('20320208T090000');
        expect(excluded).not.toContain('20320212');
        expect(service.getCollisions()).toEqual([{date: new Date('2032-02-08T09:00:00Z'), reason: 'excluded by user'}]);
    });

    it('intended guard: exports bounded Augsburg holiday exclusions with their translated name', () => {
        // Holiday corrections need a named event zone (D3/D16). The collision is
        // the excluded occurrence's own start instant (KL09), while the EXDATE
        // keeps the 09:00 wall clock of the event in its zone.
        const result = lines(appointment({start: new Date('2032-08-07T09:00:00Z'),
            end: new Date('2032-08-07T10:00:00Z'), timezone: 'Europe/Berlin', floating: false}, {
            frequency: 'DAILY', ends: 'UNTIL', untilDate: '2032-08-09', exclusions: [
                {type: 'holidays', holiday_countries: 'de', holiday_states: 'by', holiday_regions: 'a'}
            ]
        }));
        expect(result.filter(line => line.startsWith('EXDATE')).join(',')).toContain('20320808T090000');
        expect(service.getCollisions()).toEqual([{date: new Date('2032-08-08T07:00:00Z'),
            reason: 'Augsburg Peace Festival', timezone: 'Europe/Berlin'}]);
    });

    it('exports an all-day holiday exclusion as the DATE label it belongs to', () => {
        // KL09-R1: an all-day event has no instant, so its zone must not reach the
        // detector. Berlin midnight is 22:00Z the day before, which rendered
        // EXDATE 20320807 for the excluded 2032-08-08.
        const result = lines(appointment({allDay: true, timezone: 'Europe/Berlin', floating: false,
            start: new Date('2032-08-07T00:00:00Z'), end: new Date('2032-08-08T00:00:00Z')}, {
            frequency: 'DAILY', ends: 'UNTIL', untilDate: '2032-08-09', exclusions: [
                {type: 'holidays', holiday_countries: 'de', holiday_states: 'by', holiday_regions: 'a'}
            ]
        }));
        expect(result.filter(line => line.startsWith('EXDATE')))
            .toEqual(['EXDATE;VALUE=DATE:20320808']);
        expect(service.getCollisions()).toEqual([{date: new Date('2032-08-08T00:00:00Z'),
            reason: 'Augsburg Peace Festival'}]);
    });

    it('keeps every continuation of a folded EXDATE list', () => {
        // KL09-R1: an unchanged rewritten line dropped the leading space of every
        // continuation, which turned the rest of the list into separate lines.
        // `lines()` unfolds RFC folds, so a lost space shows up as a stranded
        // `2032..T090000` line and a short EXDATE value list.
        const dates = ['08', '09', '10', '11', '12', '13'].map(day => `2032-02-${day}`);
        const result = lines(appointment({}, {frequency: 'DAILY', ends: 'UNTIL', untilDate: '2032-02-14',
            exclusions: dates.map(date => ({type: 'date', date}))}));
        const exdates = result.filter(line => line.startsWith('EXDATE'));
        expect(exdates).toHaveLength(1);
        expect(exdates[0].slice('EXDATE:'.length).split(',')).toHaveLength(6);
        expect(result.filter(line => /^\d{8}T\d{6}/.test(line))).toEqual([]);
    });

    for (const [date, forward, inverse] of [
        ['2031-02-07', 1, -4], ['2032-02-07', 1, -4], ['2032-02-14', 2, -3], ['2032-02-28', 4, -1]
    ] as const) {
        for (const frequency of ['MONTHLY', 'YEARLY'] as const) {
            for (const direction of ['forward', 'inverse'] as const) {
                it(`intended guard: ${frequency} ${direction} ordinal on ${date} has the correct weekday position`, () => {
                    const start = new Date(`${date}T09:00:00Z`);
                    const weekday = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'][start.getUTCDay()];
                    const result = lines(appointment({start, end: new Date(+start + 3600000)}, {
                        frequency, ends: 'COUNT', count: 2,
                        repByMonthly: direction === 'forward' ? 'WEEK' : 'WEEKINV',
                        repByYearly: direction === 'forward' ? 'WEEKYEAR' : 'WEEKINVYEAR'
                    }));
                    ordinal(result, weekday, direction === 'forward' ? forward : inverse);
                    if (frequency === 'YEARLY') expect(rule(result).BYMONTH).toBe('2');
                    expect(service.getCollisions()).toEqual([]);
                });
            }
        }
    }

    for (const [date, forward, inverse] of [['2031-02-20', 14, -7], ['2032-02-20', 15, -6]] as const) {
        for (const frequency of ['MONTHLY', 'YEARLY'] as const) {
            for (const direction of ['forward', 'inverse'] as const) {
                it(`intended guard: ${frequency} ${direction} workday position on ${date} uses the actual month length`, () => {
                    const start = new Date(`${date}T00:00:00Z`);
                    const parsed = rule(lines(appointment({start, end: new Date(+start + 3600000)}, {
                        frequency, ends: 'COUNT', count: 2,
                        repByMonthly: direction === 'forward' ? 'WORK' : 'WORKINV',
                        repByYearly: direction === 'forward' ? 'WORKYEAR' : 'WORKINVYEAR'
                    })));
                    expect(parsed.BYDAY).toBe('MO,TU,WE,TH,FR');
                    expect(Number(parsed.BYSETPOS)).toBe(direction === 'forward' ? forward : inverse);
                    if (frequency === 'YEARLY') expect(parsed.BYMONTH).toBe('2');
                    expect(service.getCollisions()).toEqual([]);
                });
            }
        }
    }

    for (const frequency of ['MONTHLY', 'YEARLY'] as const) {
        it(`intended guard: ${frequency} last February workday handles the one-based leap-month boundary`, () => {
            const parsed = rule(lines(appointment({start: new Date('2032-02-27T00:00:00Z'), end: new Date('2032-02-27T01:00:00Z')}, {
                frequency, ends: 'COUNT', count: 2, repByMonthly: 'WORKINV', repByYearly: 'WORKINVYEAR'
            })));
            expect(parsed.BYDAY).toBe('MO,TU,WE,TH,FR');
            expect(parsed.BYSETPOS).toBe('-1');
            if (frequency === 'YEARLY') expect(parsed.BYMONTH).toBe('2');
            expect(service.getCollisions()).toEqual([]);
        });
    }
});

/**
 * KL11: a calendar that names a TZID has to define it.
 *
 * These guards read the real export path (`getICalString`), not a pre-populated
 * calendar: the point of the change is that the table the service publishes is
 * the one its own digits were resolved against.
 */
describe('KL11 published VTIMEZONE per exported TZID', () => {
    let service: AppointmentsService;
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideTranslateService(), AppointmentsService, StorageService]
        });
        service = TestBed.inject(AppointmentsService);
        const storage = TestBed.inject(StorageService);
        storage.settings.timeZone = 'floating';
        storage.settings.language = 'en';
        TestBed.inject(TranslateService).setTranslation('en', {'EXCLUDED BY USER': 'excluded by user'});
        TestBed.inject(TranslateService).use('en');
    });

    function appointment(overrides: Partial<Appointment> = {}): Appointment {
        const seed = service.defaultAppointment();
        return {...seed, start: new Date('2032-02-07T09:00:00Z'), end: new Date('2032-02-07T11:00:00Z'),
            summary: 'KL11 zone table', timezone: 'Europe/Berlin', floating: false, alarms: [], ...overrides,
            recurringSettings: {...seed.recurringSettings!, untilDate: '2032-03-08', ...overrides.recurringSettings}};
    }
    function exported(event: Appointment): string[] {
        service.addAppointment(event);
        return service.getICalString().split(/\r?\n/);
    }

    it('publishes each event TZID once, before the events it belongs to', () => {
        const lines = exported(appointment());
        expect(lines.filter(line => line === 'BEGIN:VTIMEZONE')).toHaveLength(1);
        expect(lines).toContain('TZID:Europe/Berlin');
        expect(lines.indexOf('BEGIN:VTIMEZONE')).toBeLessThan(lines.indexOf('BEGIN:VEVENT'));
        expect(lines).toContain('DTSTART;TZID=Europe/Berlin:20320207T090000');
        expect(lines).toContain('TZOFFSETTO:+0100');
    });

    it('publishes one table per zone when the events use two of them', () => {
        service.addAppointment(appointment());
        service.addAppointment(appointment({summary: 'KL11 second zone', timezone: 'America/New_York'}));
        const lines = service.getICalString().split(/\r?\n/);
        expect(lines.filter(line => line === 'BEGIN:VTIMEZONE')).toHaveLength(2);
        expect(lines).toContain('TZID:Europe/Berlin');
        expect(lines).toContain('TZID:America/New_York');
        expect(lines).toContain('DTSTART;TZID=America/New_York:20320207T090000');
    });

    it('keeps the repeated hour of a fold resolvable to the instant the model stored', () => {
        const lines = exported(appointment({start: new Date('2032-10-31T02:30:00Z'),
            end: new Date('2032-10-31T03:30:00Z')}));
        expect(lines).toContain('DTSTART;TZID=Europe/Berlin:20321031T023000');
        expect(lines).toContain('TZOFFSETFROM:+0200');
        expect(lines).toContain('TZOFFSETTO:+0100');
    });

    it('covers a series without an end through the retained horizon (KL44)', () => {
        const lines = exported(appointment({recurringSettings: {frequency: 'WEEKLY', interval: 1, ends: 'NEVER',
            monday: true, tuesday: false, wednesday: false, thursday: false, friday: false, saturday: false,
            sunday: false, repByMonthly: 'MONTH', repByYearly: 'DAYMONTHYEAR', count: 1,
            untilDate: '2032-03-08', exclusions: []}}));
        const rule = lines.find(line => line.startsWith('RRULE:')) ?? '';
        expect(rule).toContain('UNTIL=20801231T225959Z');
        // 49 spring changes from 2032 to 2080, every one published: the table
        // now reaches past the last instance the RRULE can generate.
        expect(lines.filter(line => line === 'BEGIN:DAYLIGHT')).toHaveLength(49);
    });

    it('leaves a floating export without any VTIMEZONE', () => {
        const lines = exported(appointment({timezone: 'floating', floating: true}));
        expect(lines.filter(line => line === 'BEGIN:VTIMEZONE')).toEqual([]);
        expect(lines).toContain('DTSTART:20320207T090000');
    });
});

/**
 * KL23: the export boundary never falls through to ical-generator's own
 * third-party PRODID. Settings blocks a blank Name/Product ID for new edits,
 * but a stored blob written by an older build (or edited by hand) can still
 * carry one, and the library would then emit `//sebbo.net//ical-generator//EN`.
 */
describe('KL23 exported calendar metadata', () => {
    let service: AppointmentsService;
    let storage: StorageService;
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideTranslateService(), AppointmentsService, StorageService]
        });
        service = TestBed.inject(AppointmentsService);
        storage = TestBed.inject(StorageService);
        storage.settings.timeZone = 'floating';
        storage.settings.language = 'en';
        TestBed.inject(TranslateService).setTranslation('en', {'EXCLUDED BY USER': 'excluded by user'});
        TestBed.inject(TranslateService).use('en');
    });

    function lines(): string[] {
        const seed = service.defaultAppointment();
        service.addAppointment({...seed, start: new Date('2032-02-07T09:00:00Z'),
            end: new Date('2032-02-07T11:00:00Z'), summary: 'KL23 metadata',
            timezone: 'floating', floating: true, alarms: [],
            recurringSettings: {...seed.recurringSettings!, untilDate: '2032-03-08'}});
        return service.getICalString().split(/\r?\n/);
    }

    it('replaces a blank product id with Duely\'s own identifier', () => {
        storage.settings.calendarProdId = '';
        const result = lines();
        expect(result).toContain('PRODID:-//Duely//EN');
        expect(result.join('\n')).not.toContain('sebbo.net');
    });

    it('treats a whitespace-only product id or name as blank', () => {
        storage.settings.calendarProdId = '   ';
        storage.settings.calendarName = '  ';
        const result = lines();
        expect(result).toContain('PRODID:-//Duely//EN');
        expect(result).toContain('NAME:Duely');
        expect(result).toContain('X-WR-CALNAME:Duely');
        expect(result.join('\n')).not.toContain('sebbo.net');
    });

    it('omits the URL property when the optional URL is blank', () => {
        storage.settings.calendarUrl = '   ';
        const result = lines();
        expect(result.some(line => line.startsWith('URL:'))).toBe(false);
    });

    it('trims visible metadata instead of changing it', () => {
        storage.settings.calendarName = '  Trimmed calendar  ';
        storage.settings.calendarProdId = '  //Trimmed//Calendar//EN  ';
        storage.settings.calendarUrl = '  https://example.test/trimmed  ';
        const result = lines();
        expect(result).toContain('NAME:Trimmed calendar');
        expect(result).toContain('PRODID:-//Trimmed//Calendar//EN');
        expect(result).toContain('URL:https://example.test/trimmed');
    });
});

describe('AppointmentsService', () => {
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideTranslateService(), AppointmentsService, StorageService]
        });
    });

    it('should be created', inject([AppointmentsService], (service: AppointmentsService) => {
        expect(service).toBeTruthy();
    }));

    it('should add an appointment', inject([AppointmentsService], (service: AppointmentsService) => {
        const appointments = [
            {
                'summary': '1',
                'location': 'Example ORG',
                'start': new Date('2017-07-13T06:00:00.000Z'),
                'end': new Date('2017-07-13T16:00:58.220Z'),
                'alarms': []
            },
            {
                'summary': '2',
                'location': 'Example ORG',
                'start': new Date('2017-07-13T06:00:00.000Z'),
                'end': new Date('2017-07-13T16:00:58.220Z'),
                'alarms': []
            },
            {
                'summary': '3',
                'location': 'Example ORG',
                'start': new Date('2017-07-13T06:00:00.000Z'),
                'end': new Date('2017-07-13T16:00:58.220Z'),
                'alarms': []
            }
        ];
        service.addAppointment(appointments[0]);
        service.addAppointment(appointments[1]);
        service.addAppointment(appointments[2]);
        expect(service.events).toEqual(appointments);
    }));

    it('should remove an appointment', inject([AppointmentsService], (service: AppointmentsService) => {
        const appointments = [
            {
                'summary': '1',
                'location': 'Example ORG',
                'start': new Date('2017-07-13T06:00:00.000Z'),
                'end': new Date('2017-07-13T16:00:58.220Z'),
                'alarms': []
            },
            {
                'summary': '2',
                'location': 'Example ORG',
                'start': new Date('2017-07-13T06:00:00.000Z'),
                'end': new Date('2017-07-13T16:00:58.220Z'),
                'alarms': []
            },
            {
                'summary': '3',
                'location': 'Example ORG',
                'start': new Date('2017-07-13T06:00:00.000Z'),
                'end': new Date('2017-07-13T16:00:58.220Z'),
                'alarms': []
            }
        ];
        for (let i = 0; i < appointments.length; i++) {
            service.events[i] = Object.assign({}, appointments[i]); // deep copy
        }
        service.removeAppointment(service.events[1]);
        expect(service.events[0]).toEqual(appointments[0]);
        expect(service.events[1]).toEqual(appointments[2]);
    }));

    it('should return a valid iCal string', inject([AppointmentsService, StorageService],
        (service: AppointmentsService, storage: StorageService) => {
        // KL15: the header is observed through storage configuration and the
        // public getICalString() path, so initializeCalendar() can be private.
        // The previous version spied on that method and injected a prepared
        // calendar, which is why the method had to stay public.
        storage.settings.timeZone = 'Europe/Berlin';
        const freq: 'NEVER' | 'DAILY' | 'MONTHLY' | 'YEARLY' = 'NEVER';
        const end: 'NEVER' | 'COUNT' | 'UNTIL' = 'NEVER';
        const repByMonthly: 'MONTH' | 'MONTHINV' | 'WEEK' | 'WEEKINV' = 'MONTH';
        const repByYearly: 'DAYMONTHYEAR' | 'WEEKYEAR' | 'WEEKINVYEAR' = 'DAYMONTHYEAR';
        const appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            // The model end of an all-day appointment is the exclusive next
            // midnight (D6); a same-day end is refused before serialization.
            'start': new Date('2017-07-13T00:00:00.000Z'),
            'end': new Date('2017-07-14T00:00:00.000Z'),
            'allDay': true,
            'recurringSettings': {
                'frequency': freq,
                'interval': 1,
                'ends': end,
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': false,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': repByMonthly,
                'repByYearly': repByYearly,
                'count': 1,
                'untilDate': new Date('2017-07-13T16:00:58.220Z'),
                'exclusions': []
            },
            'alarms': []
        };
        service.events = [appointment];
        const text = service.getICalString();
        expect(text).toContain('BEGIN:VCALENDAR');
        expect(text).toContain('VERSION:2.0');
        expect(text).toContain('PRODID:-//Duely//EN');
        expect(text).toContain('URL:https://duely.example.org');
        expect(text).toContain('NAME:Duely');
        expect(text).toContain('X-WR-CALNAME:Duely');
        // KL11: the calendar carries no default zone *name*, so the library
        // cannot rewrite DTSTAMP/UNTIL; the selected zone is only advertised.
        expect(text).not.toContain('TIMEZONE-ID:');
        expect(text).toContain('X-WR-TIMEZONE:Europe/Berlin');
        expect(text).toContain('BEGIN:VEVENT');
        expect(text).toContain('SEQUENCE:0');
        // The tested appointment takes the mandatory Europe/Berlin default and,
        // because it is all-day, is written as a DATE value.
        expect(text).toContain('DTSTART;VALUE=DATE:20170713');
        expect(text).toContain('DTEND;VALUE=DATE:20170714');
        expect(text).toContain('SUMMARY:SEP - TDSE');
        expect(text).toContain('LOCATION:Example ORG');
        expect(text).toContain('END:VEVENT');
        expect(text).toContain('END:VCALENDAR');
    }));

    it('should add a simple event', inject([AppointmentsService], (service: AppointmentsService) => {
        const calendar = ical({
            name: 'Duely',
            prodId: '//TU Braunschweig//Duely//EN',
            url: 'https://duely.example.org',
            timezone: 'Europe/Berlin' // or what's configured in the settings
        });
        const correctAppointment = {
            'prodId': '//TU Braunschweig//Duely//EN',
            'name': 'Duely',
            'timezone': 'Europe/Berlin',
            'url': 'https://duely.example.org',
            'events': [{
                    // The all-day model end is the exclusive next midnight (D6),
                    // so the exported instants are day boundaries.
                    'start': new Date('2017-07-13T00:00:00.000Z'),
                    'end': new Date('2017-07-14T00:00:00.000Z'),
                    'timezone': 'Europe/Berlin',
                    'summary': 'SEP - TDSE',
                    'location': 'Example ORG',
                    'allDay': true,
                }]
        };
        const toBeTestedAppointment: Appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            'start': new Date('2017-07-13T00:00:00.000Z'),
            'end': new Date('2017-07-14T00:00:00.000Z'),
            'allDay': true,
            'status': 'tentative',
            'recurringSettings': {
                'frequency': 'NEVER',
                'interval': 1,
                'ends': 'NEVER',
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': false,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': 'MONTH',
                'repByYearly': 'DAYMONTHYEAR',
                'count': 1,
                'untilDate': new Date('2017-07-03'),
                'exclusions': []
            },
            'alarms': []
        };
        service.addEventToCalendar(calendar, toBeTestedAppointment);
        const json = calendar.toJSON();
        expect(json.prodId).toEqual(correctAppointment.prodId);
        expect(json.name).toEqual(correctAppointment.name);
        expect(json.timezone).toEqual(correctAppointment.timezone);
        expect(json.url).toEqual(correctAppointment.url);
        expect(new Date(json.events[0].start.valueOf())).toEqual(new Date(correctAppointment.events[0].start));
        expect(new Date(json.events[0].end!.valueOf())).toEqual(new Date(correctAppointment.events[0].end));
        expect(json.events[0].timezone).toEqual(correctAppointment.events[0].timezone);
        expect(json.events[0].summary).toEqual(correctAppointment.events[0].summary);
        expect(locationTitle(json.events[0].location)).toEqual(correctAppointment.events[0].location);
        expect(json.events[0].allDay).toEqual(correctAppointment.events[0].allDay);
    }));

    it('should add a recurring (daily, never ending) event', inject([AppointmentsService], (service: AppointmentsService) => {
        const calendar = ical({
            name: 'Duely',
            prodId: '//TU Braunschweig//Duely//EN',
            url: 'https://duely.example.org',
            timezone: 'Europe/Berlin' // or what's configured in the settings
        });
        const correctAppointment = {
            'prodId': '//TU Braunschweig//Duely//EN',
            'name': 'Duely',
            'timezone': 'Europe/Berlin',
            'url': 'https://duely.example.org',
            'events': [{
                    'start': new Date('2017-07-13T06:00:00.000Z'),
                    'end': new Date('2017-07-13T16:00:58.220Z'),
                    'timezone': 'Europe/Berlin',
                    'summary': 'SEP - TDSE',
                    'location': 'Example ORG',
                    'repeating': {
                        'freq': 'DAILY',
                        'interval': 1
                    }
                }]
        };
        const toBeTestedAppointment: Appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            'start': new Date('2017-07-13T06:00:00.000Z'),
            'end': new Date('2017-07-13T16:00:58.220Z'),
            'allDay': false,
            'recurringSettings': {
                'frequency': 'DAILY',
                'interval': 1,
                'ends': 'NEVER',
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': false,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': 'MONTH',
                'repByYearly': 'DAYMONTHYEAR',
                'count': 1,
                'untilDate': new Date('2017-07-03'),
                'exclusions': []
            },
            'alarms': []
        };
        service.addEventToCalendar(calendar, toBeTestedAppointment);
        const json = calendar.toJSON();
        expect(json.prodId).toEqual(correctAppointment.prodId);
        expect(json.name).toEqual(correctAppointment.name);
        expect(json.timezone).toEqual(correctAppointment.timezone);
        expect(json.url).toEqual(correctAppointment.url);
        expect(instant(json.events[0].start)).toEqual(correctAppointment.events[0].start);
        expect(instant(json.events[0].end)).toEqual(correctAppointment.events[0].end);
        expect(json.events[0].timezone).toEqual(correctAppointment.events[0].timezone);
        expect(json.events[0].summary).toEqual(correctAppointment.events[0].summary);
        expect(locationTitle(json.events[0].location)).toEqual(correctAppointment.events[0].location);
        expect(repeatingData(json.events[0].repeating).freq).toEqual(correctAppointment.events[0].repeating.freq);
        expect(repeatingData(json.events[0].repeating).interval).toEqual(correctAppointment.events[0].repeating.interval);
    }));

    it('should add a recurring (daily, 2 events) event', inject([AppointmentsService], (service: AppointmentsService) => {
        const calendar = ical({
            name: 'Duely',
            prodId: '//TU Braunschweig//Duely//EN',
            url: 'https://duely.example.org',
            timezone: 'Europe/Berlin' // or what's configured in the settings
        });
        const correctAppointment = {
            'prodId': '//TU Braunschweig//Duely//EN',
            'name': 'Duely',
            'timezone': 'Europe/Berlin',
            'url': 'https://duely.example.org',
            'events': [{
                    'start': new Date('2017-07-13T06:00:00.000Z'),
                    'end': new Date('2017-07-13T16:00:58.220Z'),
                    'timezone': 'Europe/Berlin',
                    'summary': 'SEP - TDSE',
                    'location': 'Example ORG',
                    'repeating': {
                        'freq': 'DAILY',
                        'interval': 1,
                        'count': 2
                    }
                }]
        };
        const toBeTestedAppointment: Appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            'start': new Date('2017-07-13T06:00:00.000Z'),
            'end': new Date('2017-07-13T16:00:58.220Z'),
            'allDay': false,
            'recurringSettings': {
                'frequency': 'DAILY',
                'interval': 1,
                'ends': 'COUNT',
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': false,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': 'MONTH',
                'repByYearly': 'DAYMONTHYEAR',
                'count': 2,
                'untilDate': new Date('2017-07-03'),
                'exclusions': []
            },
            'alarms': []
        };
        service.addEventToCalendar(calendar, toBeTestedAppointment);
        const json = calendar.toJSON();
        expect(json.prodId).toEqual(correctAppointment.prodId);
        expect(json.name).toEqual(correctAppointment.name);
        expect(json.timezone).toEqual(correctAppointment.timezone);
        expect(json.url).toEqual(correctAppointment.url);
        expect(instant(json.events[0].start)).toEqual(correctAppointment.events[0].start);
        expect(instant(json.events[0].end)).toEqual(correctAppointment.events[0].end);
        expect(json.events[0].timezone).toEqual(correctAppointment.events[0].timezone);
        expect(json.events[0].summary).toEqual(correctAppointment.events[0].summary);
        expect(locationTitle(json.events[0].location)).toEqual(correctAppointment.events[0].location);
        expect(repeatingData(json.events[0].repeating).freq).toEqual(correctAppointment.events[0].repeating.freq);
        expect(repeatingData(json.events[0].repeating).interval).toEqual(correctAppointment.events[0].repeating.interval);
        expect(repeatingData(json.events[0].repeating).count).toEqual(correctAppointment.events[0].repeating.count);
    }));

    it('should add a recurring (daily, until ) event', inject([AppointmentsService], (service: AppointmentsService) => {
        const calendar = ical({
            name: 'Duely',
            prodId: '//TU Braunschweig//Duely//EN',
            url: 'https://duely.example.org',
            timezone: 'Europe/Berlin' // or what's configured in the settings
        });
        const correctAppointment = {
            'prodId': '//TU Braunschweig//Duely//EN',
            'name': 'Duely',
            'timezone': 'Europe/Berlin',
            'url': 'https://duely.example.org',
            'events': [{
                    'start': new Date('2017-07-13T06:00:00.000Z'),
                    'end': new Date('2017-07-13T16:00:58.220Z'),
                    'timezone': 'Europe/Berlin',
                    'summary': 'SEP - TDSE',
                    'location': 'Example ORG',
                    'repeating': {
                        'freq': 'DAILY',
                        'interval': 1,
                        // D5/D15: the stored date-only cutoff is the inclusive
                        // final day, serialized as 23:59:59 Europe/Berlin.
                        'until': new Date('2017-07-20T21:59:59.999Z')
                    }
                }]
        };
        const toBeTestedAppointment: Appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            'start': new Date('2017-07-13T06:00:00.000Z'),
            'end': new Date('2017-07-13T16:00:58.220Z'),
            'allDay': false,
            'recurringSettings': {
                'frequency': 'DAILY',
                'interval': 1,
                'ends': 'UNTIL',
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': false,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': 'MONTH',
                'repByYearly': 'DAYMONTHYEAR',
                'count': 2,
                'untilDate': new Date('2017-07-20'),
                'exclusions': []
            },
            'alarms': []
        };
        service.addEventToCalendar(calendar, toBeTestedAppointment);
        const json = calendar.toJSON();
        expect(json.prodId).toEqual(correctAppointment.prodId);
        expect(json.name).toEqual(correctAppointment.name);
        expect(json.timezone).toEqual(correctAppointment.timezone);
        expect(json.url).toEqual(correctAppointment.url);
        expect(instant(json.events[0].start)).toEqual(correctAppointment.events[0].start);
        expect(instant(json.events[0].end)).toEqual(correctAppointment.events[0].end);
        expect(json.events[0].timezone).toEqual(correctAppointment.events[0].timezone);
        expect(json.events[0].summary).toEqual(correctAppointment.events[0].summary);
        expect(locationTitle(json.events[0].location)).toEqual(correctAppointment.events[0].location);
        expect(repeatingData(json.events[0].repeating).freq).toEqual(correctAppointment.events[0].repeating.freq);
        expect(repeatingData(json.events[0].repeating).interval).toEqual(correctAppointment.events[0].repeating.interval);
        expect(instant(repeatingData(json.events[0].repeating).until)).toEqual(correctAppointment.events[0].repeating.until);
    }));

    it('should add a recurring (weekly-thursday, interval: 2, never-ending) event', inject([AppointmentsService], (service: AppointmentsService) => {
        const calendar = ical({
            name: 'Duely',
            prodId: '//TU Braunschweig//Duely//EN',
            url: 'https://duely.example.org',
            timezone: 'Europe/Berlin' // or what's configured in the settings
        });
        const correctAppointment = {
            'prodId': '//TU Braunschweig//Duely//EN',
            'name': 'Duely',
            'timezone': 'Europe/Berlin',
            'url': 'https://duely.example.org',
            'events': [{
                    'start': new Date('2017-07-13T06:00:00.000Z'),
                    'end': new Date('2017-07-13T16:00:58.220Z'),
                    'timezone': 'Europe/Berlin',
                    'summary': 'SEP - TDSE',
                    'location': 'Example ORG',
                    'repeating': {
                        'freq': 'WEEKLY',
                        'byDay': ['TH'],
                        'interval': 2
                    }
                }]
        };
        const toBeTestedAppointment: Appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            'start': new Date('2017-07-13T06:00:00.000Z'),
            'end': new Date('2017-07-13T16:00:58.220Z'),
            'allDay': false,
            'recurringSettings': {
                'frequency': 'WEEKLY',
                'interval': 2,
                'ends': 'NEVER',
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': true,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': 'MONTH',
                'repByYearly': 'DAYMONTHYEAR',
                'count': 2,
                'untilDate': new Date('2017-07-20'),
                'exclusions': []
            },
            'alarms': []
        };
        service.addEventToCalendar(calendar, toBeTestedAppointment);
        const json = calendar.toJSON();
        expect(json.prodId).toEqual(correctAppointment.prodId);
        expect(json.name).toEqual(correctAppointment.name);
        expect(json.timezone).toEqual(correctAppointment.timezone);
        expect(json.url).toEqual(correctAppointment.url);
        expect(instant(json.events[0].start)).toEqual(correctAppointment.events[0].start);
        expect(instant(json.events[0].end)).toEqual(correctAppointment.events[0].end);
        expect(json.events[0].timezone).toEqual(correctAppointment.events[0].timezone);
        expect(json.events[0].summary).toEqual(correctAppointment.events[0].summary);
        expect(locationTitle(json.events[0].location)).toEqual(correctAppointment.events[0].location);
        expect(repeatingData(json.events[0].repeating).freq).toEqual(correctAppointment.events[0].repeating.freq);
        expect(repeatingData(json.events[0].repeating).interval).toEqual(correctAppointment.events[0].repeating.interval);
        expect(repeatingData(json.events[0].repeating).byDay).toEqual(correctAppointment.events[0].repeating.byDay);
    }));

    it('should add a recurring (monthly, every 2. wednesday, interval 2, 2 events) event', inject([AppointmentsService], (service: AppointmentsService) => {
        const calendar = ical({
            name: 'Duely',
            prodId: '//TU Braunschweig//Duely//EN',
            url: 'https://duely.example.org',
            timezone: 'Europe/Berlin' // or what's configured in the settings
        });
        const correctAppointment = {
            'prodId': '//TU Braunschweig//Duely//EN',
            'name': 'Duely',
            'timezone': 'Europe/Berlin',
            'url': 'https://duely.example.org',
            'events': [{
                    'start': new Date('2100-10-13T06:00:00.000Z'),
                    'end': new Date('2100-10-13T16:00:58.220Z'),
                    'timezone': 'Europe/Berlin',
                    'summary': 'SEP - TDSE',
                    'location': 'Example ORG',
                    'repeating': {
                        'freq': 'MONTHLY',
                        // "every 2nd wednesday": RFC 5545 spells the ordinal as
                        // BYDAY=2WE, ical-generator 11 emits BYDAY=WE plus
                        // BYSETPOS=2. Both select the same day of the month.
                        'byDay': ['WE'],
                        'bySetPos': [2],
                        'interval': 2,
                        'count': 2
                    }
                }]
        };
        const toBeTestedAppointment: Appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            'start': new Date('2100-10-13T06:00:00.000Z'),
            'end': new Date('2100-10-13T16:00:58.220Z'),
            'allDay': false,
            'recurringSettings': {
                'frequency': 'MONTHLY',
                'interval': 2,
                'ends': 'COUNT',
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': true,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': 'WEEK',
                'repByYearly': 'DAYMONTHYEAR',
                'count': 2,
                'untilDate': new Date('2017-07-20'),
                'exclusions': []
            },
            'alarms': []
        };
        service.addEventToCalendar(calendar, toBeTestedAppointment);
        const json = calendar.toJSON();
        expect(json.prodId).toEqual(correctAppointment.prodId);
        expect(json.name).toEqual(correctAppointment.name);
        expect(json.timezone).toEqual(correctAppointment.timezone);
        expect(json.url).toEqual(correctAppointment.url);
        expect(instant(json.events[0].start)).toEqual(correctAppointment.events[0].start);
        expect(instant(json.events[0].end)).toEqual(correctAppointment.events[0].end);
        expect(json.events[0].timezone).toEqual(correctAppointment.events[0].timezone);
        expect(json.events[0].summary).toEqual(correctAppointment.events[0].summary);
        expect(locationTitle(json.events[0].location)).toEqual(correctAppointment.events[0].location);
        expect(repeatingData(json.events[0].repeating).freq).toEqual(correctAppointment.events[0].repeating.freq);
        expect(repeatingData(json.events[0].repeating).byDay).toEqual(correctAppointment.events[0].repeating.byDay);
        expect(repeatingData(json.events[0].repeating).bySetPos).toEqual(correctAppointment.events[0].repeating.bySetPos);
        expect(repeatingData(json.events[0].repeating).interval).toEqual(correctAppointment.events[0].repeating.interval);
        expect(repeatingData(json.events[0].repeating).count).toEqual(correctAppointment.events[0].repeating.count);
    }));

    it('should add a recurring (monthly, every last, interval 2, 2 events) event', inject([AppointmentsService], (service: AppointmentsService) => {
        const calendar = ical({
            name: 'Duely',
            prodId: '//TU Braunschweig//Duely//EN',
            url: 'https://duely.example.org',
            timezone: 'Europe/Berlin' // or what's configured in the settings
        });
        const correctAppointment = {
            'prodId': '//TU Braunschweig//Duely//EN',
            'name': 'Duely',
            'timezone': 'Europe/Berlin',
            'url': 'https://duely.example.org',
            'events': [{
                    // A "last day" rule only keeps its meaning when the entered
                    // start IS the last day; any other day is rewritten (KL10).
                    'start': new Date('2100-10-31T06:00:00.000Z'),
                    'end': new Date('2100-10-31T16:00:58.220Z'),
                    'timezone': 'Europe/Berlin',
                    'summary': 'SEP - TDSE',
                    'location': 'Example ORG',
                    'repeating': {
                        'freq': 'MONTHLY',
                        'byMonthDay': [-1],
                        'interval': 2,
                        'count': 2
                    }
                }]
        };
        const toBeTestedAppointment: Appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            'start': new Date('2100-10-31T06:00:00.000Z'),
            'end': new Date('2100-10-31T16:00:58.220Z'),
            'allDay': false,
            'recurringSettings': {
                'frequency': 'MONTHLY',
                'interval': 2,
                'ends': 'COUNT',
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': true,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': 'MONTHINV',
                'repByYearly': 'DAYMONTHYEAR',
                'count': 2,
                'untilDate': new Date('2017-07-20'),
                'exclusions': []
            },
            'alarms': []
        };
        service.addEventToCalendar(calendar, toBeTestedAppointment);
        const json = calendar.toJSON();
        expect(json.prodId).toEqual(correctAppointment.prodId);
        expect(json.name).toEqual(correctAppointment.name);
        expect(json.timezone).toEqual(correctAppointment.timezone);
        expect(json.url).toEqual(correctAppointment.url);
        expect(instant(json.events[0].start)).toEqual(correctAppointment.events[0].start);
        expect(instant(json.events[0].end)).toEqual(correctAppointment.events[0].end);
        expect(json.events[0].timezone).toEqual(correctAppointment.events[0].timezone);
        expect(json.events[0].summary).toEqual(correctAppointment.events[0].summary);
        expect(locationTitle(json.events[0].location)).toEqual(correctAppointment.events[0].location);
        expect(repeatingData(json.events[0].repeating).freq).toEqual(correctAppointment.events[0].repeating.freq);
        expect(repeatingData(json.events[0].repeating).byMonthDay).toEqual(correctAppointment.events[0].repeating.byMonthDay);
        expect(repeatingData(json.events[0].repeating).interval).toEqual(correctAppointment.events[0].repeating.interval);
        expect(repeatingData(json.events[0].repeating).count).toEqual(correctAppointment.events[0].repeating.count);
    }));

    it('should add a recurring (monthly, every 3. last wednesday, interval 2, never-ending) event', inject([AppointmentsService], (service: AppointmentsService) => {
        const calendar = ical({
            name: 'Duely',
            prodId: '//TU Braunschweig//Duely//EN',
            url: 'https://duely.example.org',
            timezone: 'Europe/Berlin' // or what's configured in the settings
        });
        const correctAppointment = {
            'prodId': '//TU Braunschweig//Duely//EN',
            'name': 'Duely',
            'timezone': 'Europe/Berlin',
            'url': 'https://duely.example.org',
            'events': [{
                    'start': new Date('2100-10-13T06:00:00.000Z'),
                    'end': new Date('2100-10-13T16:00:58.220Z'),
                    'timezone': 'Europe/Berlin',
                    'summary': 'SEP - TDSE',
                    'location': 'Example ORG',
                    'repeating': {
                        'freq': 'MONTHLY',
                        // "every 3rd last wednesday": BYDAY=-3WE selects the same
                        // day as BYDAY=WE with BYSETPOS=-3.
                        'byDay': ['WE'],
                        'bySetPos': [-3],
                        'interval': 2,
                    }
                }]
        };
        const toBeTestedAppointment: Appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            'start': new Date('2100-10-13T06:00:00.000Z'),
            'end': new Date('2100-10-13T16:00:58.220Z'),
            'allDay': false,
            'recurringSettings': {
                'frequency': 'MONTHLY',
                'interval': 2,
                'ends': 'NEVER',
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': true,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': 'WEEKINV',
                'repByYearly': 'DAYMONTHYEAR',
                'count': 2,
                'untilDate': new Date('2017-07-20'),
                'exclusions': []
            },
            'alarms': []
        };
        service.addEventToCalendar(calendar, toBeTestedAppointment);
        const json = calendar.toJSON();
        expect(json.prodId).toEqual(correctAppointment.prodId);
        expect(json.name).toEqual(correctAppointment.name);
        expect(json.timezone).toEqual(correctAppointment.timezone);
        expect(json.url).toEqual(correctAppointment.url);
        expect(instant(json.events[0].start)).toEqual(correctAppointment.events[0].start);
        expect(instant(json.events[0].end)).toEqual(correctAppointment.events[0].end);
        expect(json.events[0].timezone).toEqual(correctAppointment.events[0].timezone);
        expect(json.events[0].summary).toEqual(correctAppointment.events[0].summary);
        expect(locationTitle(json.events[0].location)).toEqual(correctAppointment.events[0].location);
        expect(repeatingData(json.events[0].repeating).freq).toEqual(correctAppointment.events[0].repeating.freq);
        expect(repeatingData(json.events[0].repeating).byDay).toEqual(correctAppointment.events[0].repeating.byDay);
        expect(repeatingData(json.events[0].repeating).bySetPos).toEqual(correctAppointment.events[0].repeating.bySetPos);
        expect(repeatingData(json.events[0].repeating).interval).toEqual(correctAppointment.events[0].repeating.interval);
    }));

    it('should add a recurring (monthly, every 3. last wednesday, interval 2, 2 events) event', inject([AppointmentsService], (service: AppointmentsService) => {
        const calendar = ical({
            name: 'Duely',
            prodId: '//TU Braunschweig//Duely//EN',
            url: 'https://duely.example.org',
            timezone: 'Europe/Berlin' // or what's configured in the settings
        });
        const correctAppointment = {
            'prodId': '//TU Braunschweig//Duely//EN',
            'name': 'Duely',
            'timezone': 'Europe/Berlin',
            'url': 'https://duely.example.org',
            'events': [{
                    'start': new Date('2100-10-13T06:00:00.000Z'),
                    'end': new Date('2100-10-13T16:00:58.220Z'),
                    'timezone': 'Europe/Berlin',
                    'summary': 'SEP - TDSE',
                    'location': 'Example ORG',
                    'repeating': {
                        'freq': 'MONTHLY',
                        'byDay': ['WE'],
                        'bySetPos': [-3],
                        'interval': 2,
                        'count': 2,
                    }
                }]
        };
        const toBeTestedAppointment: Appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            'start': new Date('2100-10-13T06:00:00.000Z'),
            'end': new Date('2100-10-13T16:00:58.220Z'),
            'allDay': false,
            'recurringSettings': {
                'frequency': 'MONTHLY',
                'interval': 2,
                'ends': 'COUNT',
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': true,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': 'WEEKINV',
                'repByYearly': 'DAYMONTHYEAR',
                'count': 2,
                'untilDate': new Date('2017-07-20'),
                'exclusions': []
            },
            'alarms': []
        };
        service.addEventToCalendar(calendar, toBeTestedAppointment);
        const json = calendar.toJSON();
        expect(json.prodId).toEqual(correctAppointment.prodId);
        expect(json.name).toEqual(correctAppointment.name);
        expect(json.timezone).toEqual(correctAppointment.timezone);
        expect(json.url).toEqual(correctAppointment.url);
        expect(instant(json.events[0].start)).toEqual(correctAppointment.events[0].start);
        expect(instant(json.events[0].end)).toEqual(correctAppointment.events[0].end);
        expect(json.events[0].timezone).toEqual(correctAppointment.events[0].timezone);
        expect(json.events[0].summary).toEqual(correctAppointment.events[0].summary);
        expect(locationTitle(json.events[0].location)).toEqual(correctAppointment.events[0].location);
        expect(repeatingData(json.events[0].repeating).freq).toEqual(correctAppointment.events[0].repeating.freq);
        expect(repeatingData(json.events[0].repeating).byDay).toEqual(correctAppointment.events[0].repeating.byDay);
        expect(repeatingData(json.events[0].repeating).bySetPos).toEqual(correctAppointment.events[0].repeating.bySetPos);
        expect(repeatingData(json.events[0].repeating).interval).toEqual(correctAppointment.events[0].repeating.interval);
        expect(repeatingData(json.events[0].repeating).count).toEqual(correctAppointment.events[0].repeating.count);
    }));

    it('should add a recurring (yearly, every first friday of january, interval 2, never-ending) event', inject([AppointmentsService], (service: AppointmentsService) => {
        const calendar = ical({
            name: 'Duely',
            prodId: '//TU Braunschweig//Duely//EN',
            url: 'https://duely.example.org',
            timezone: 'Europe/Berlin' // or what's configured in the settings
        });
        const correctAppointment = {
            'prodId': '//TU Braunschweig//Duely//EN',
            'name': 'Duely',
            'timezone': 'Europe/Berlin',
            'url': 'https://duely.example.org',
            'events': [{
                    'start': new Date('2098-01-03T06:00:00.000Z'),
                    'end': new Date('2098-01-03T16:00:58.220Z'),
                    'timezone': 'Europe/Berlin',
                    'summary': 'SEP - TDSE',
                    'location': 'Example ORG',
                    'repeating': {
                        'freq': 'YEARLY',
                        // "every first friday": BYDAY=1FR is emitted as
                        // BYDAY=FR with BYSETPOS=1.
                        'byDay': ['FR'],
                        'bySetPos': [1],
                        'byMonth': [1],
                        'interval': 2,
                    }
                }]
        };
        const toBeTestedAppointment: Appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            'start': new Date('2098-01-03T06:00:00.000Z'),
            'end': new Date('2098-01-03T16:00:58.220Z'),
            'allDay': false,
            'recurringSettings': {
                'frequency': 'YEARLY',
                'interval': 2,
                'ends': 'UNTIL',
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': true,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': 'WEEKINV',
                'repByYearly': 'WEEKYEAR',
                'count': 2,
                'untilDate': new Date('2100-12-31'),
                'exclusions': []
            },
            'alarms': []
        };
        service.addEventToCalendar(calendar, toBeTestedAppointment);
        const json = calendar.toJSON();
        expect(json.prodId).toEqual(correctAppointment.prodId);
        expect(json.name).toEqual(correctAppointment.name);
        expect(json.timezone).toEqual(correctAppointment.timezone);
        expect(json.url).toEqual(correctAppointment.url);
        expect(instant(json.events[0].start)).toEqual(correctAppointment.events[0].start);
        expect(instant(json.events[0].end)).toEqual(correctAppointment.events[0].end);
        expect(json.events[0].timezone).toEqual(correctAppointment.events[0].timezone);
        expect(json.events[0].summary).toEqual(correctAppointment.events[0].summary);
        expect(locationTitle(json.events[0].location)).toEqual(correctAppointment.events[0].location);
        expect(repeatingData(json.events[0].repeating).freq).toEqual(correctAppointment.events[0].repeating.freq);
        expect(repeatingData(json.events[0].repeating).byDay).toEqual(correctAppointment.events[0].repeating.byDay);
        expect(repeatingData(json.events[0].repeating).bySetPos).toEqual(correctAppointment.events[0].repeating.bySetPos);
        expect(repeatingData(json.events[0].repeating).byMonth).toEqual(correctAppointment.events[0].repeating.byMonth);
        expect(repeatingData(json.events[0].repeating).interval).toEqual(correctAppointment.events[0].repeating.interval);
    }));

    it('should add a recurring (yearly, every first wednesday of january, interval 2, 2 events) event', inject([AppointmentsService], (service: AppointmentsService) => {
        const calendar = ical({
            name: 'Duely',
            prodId: '//TU Braunschweig//Duely//EN',
            url: 'https://duely.example.org',
            timezone: 'Europe/Berlin' // or what's configured in the settings
        });
        const correctAppointment = {
            'prodId': '//TU Braunschweig//Duely//EN',
            'name': 'Duely',
            'timezone': 'Europe/Berlin',
            'url': 'https://duely.example.org',
            'events': [{
                    'start': new Date('2098-01-01T06:00:00.000Z'),
                    'end': new Date('2098-01-01T16:00:58.220Z'),
                    'timezone': 'Europe/Berlin',
                    'summary': 'SEP - TDSE',
                    'location': 'Example ORG',
                    'repeating': {
                        'freq': 'YEARLY',
                        // "every first wednesday": BYDAY=1WE is emitted as
                        // BYDAY=WE with BYSETPOS=1.
                        'byDay': ['WE'],
                        'bySetPos': [1],
                        'byMonth': [1],
                        'interval': 2,
                        'count': 2,
                    }
                }]
        };
        const toBeTestedAppointment: Appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            'start': new Date('2098-01-01T06:00:00.000Z'),
            'end': new Date('2098-01-01T16:00:58.220Z'),
            'allDay': false,
            'recurringSettings': {
                'frequency': 'YEARLY',
                'interval': 2,
                'ends': 'COUNT',
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': true,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': 'WEEKINV',
                'repByYearly': 'WEEKYEAR',
                'count': 2,
                'untilDate': new Date('2100-12-31'),
                'exclusions': []
            },
            'alarms': []
        };
        service.addEventToCalendar(calendar, toBeTestedAppointment);
        const json = calendar.toJSON();
        expect(json.prodId).toEqual(correctAppointment.prodId);
        expect(json.name).toEqual(correctAppointment.name);
        expect(json.timezone).toEqual(correctAppointment.timezone);
        expect(json.url).toEqual(correctAppointment.url);
        expect(instant(json.events[0].start)).toEqual(correctAppointment.events[0].start);
        expect(instant(json.events[0].end)).toEqual(correctAppointment.events[0].end);
        expect(json.events[0].timezone).toEqual(correctAppointment.events[0].timezone);
        expect(json.events[0].summary).toEqual(correctAppointment.events[0].summary);
        expect(locationTitle(json.events[0].location)).toEqual(correctAppointment.events[0].location);
        expect(repeatingData(json.events[0].repeating).freq).toEqual(correctAppointment.events[0].repeating.freq);
        expect(repeatingData(json.events[0].repeating).byDay).toEqual(correctAppointment.events[0].repeating.byDay);
        expect(repeatingData(json.events[0].repeating).bySetPos).toEqual(correctAppointment.events[0].repeating.bySetPos);
        expect(repeatingData(json.events[0].repeating).byMonth).toEqual(correctAppointment.events[0].repeating.byMonth);
        expect(repeatingData(json.events[0].repeating).interval).toEqual(correctAppointment.events[0].repeating.interval);
        expect(repeatingData(json.events[0].repeating).count).toEqual(correctAppointment.events[0].repeating.count);
    }));

    it('should add a recurring (yearly, every second last friday, interval 2, never-ending) event', inject([AppointmentsService], (service: AppointmentsService) => {
        const calendar = ical({
            name: 'Duely',
            prodId: '//TU Braunschweig//Duely//EN',
            url: 'https://duely.example.org',
            timezone: 'Europe/Berlin' // or what's configured in the settings
        });
        const correctAppointment = {
            'prodId': '//TU Braunschweig//Duely//EN',
            'name': 'Duely',
            'timezone': 'Europe/Berlin',
            'url': 'https://duely.example.org',
            'events': [{
                    'start': new Date('2098-12-19T07:00:00.000Z'),
                    'end': new Date('2098-12-19T17:00:58.220Z'),
                    'timezone': 'Europe/Berlin',
                    'summary': 'SEP - TDSE',
                    'location': 'Example ORG',
                    'repeating': {
                        'freq': 'YEARLY',
                        // "every second last friday": BYDAY=-2FR is emitted as
                        // BYDAY=FR with BYSETPOS=-2.
                        'byDay': ['FR'],
                        'bySetPos': [-2],
                        'byMonth': [12],
                        'interval': 2,
                    }
                }]
        };
        const toBeTestedAppointment: Appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            'start': new Date('2098-12-19T07:00:00.000Z'),
            'end': new Date('2098-12-19T17:00:58.220Z'),
            'allDay': false,
            'recurringSettings': {
                'frequency': 'YEARLY',
                'interval': 2,
                'ends': 'UNTIL',
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': true,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': 'WEEKINV',
                'repByYearly': 'WEEKINVYEAR',
                'count': 2,
                'untilDate': new Date('2100-12-31'),
                'exclusions': []
            },
            'alarms': []
        };
        service.addEventToCalendar(calendar, toBeTestedAppointment);
        const json = calendar.toJSON();
        expect(json.prodId).toEqual(correctAppointment.prodId);
        expect(json.name).toEqual(correctAppointment.name);
        expect(json.timezone).toEqual(correctAppointment.timezone);
        expect(json.url).toEqual(correctAppointment.url);
        expect(instant(json.events[0].start)).toEqual(correctAppointment.events[0].start);
        expect(instant(json.events[0].end)).toEqual(correctAppointment.events[0].end);
        expect(json.events[0].timezone).toEqual(correctAppointment.events[0].timezone);
        expect(json.events[0].summary).toEqual(correctAppointment.events[0].summary);
        expect(locationTitle(json.events[0].location)).toEqual(correctAppointment.events[0].location);
        expect(repeatingData(json.events[0].repeating).freq).toEqual(correctAppointment.events[0].repeating.freq);
        expect(repeatingData(json.events[0].repeating).byDay).toEqual(correctAppointment.events[0].repeating.byDay);
        expect(repeatingData(json.events[0].repeating).bySetPos).toEqual(correctAppointment.events[0].repeating.bySetPos);
        expect(repeatingData(json.events[0].repeating).byMonth).toEqual(correctAppointment.events[0].repeating.byMonth);
        expect(repeatingData(json.events[0].repeating).interval).toEqual(correctAppointment.events[0].repeating.interval);
    }));

    it('should add a recurring (yearly, every last friday, interval 2, 2 events) event', inject([AppointmentsService], (service: AppointmentsService) => {
        const calendar = ical({
            name: 'Duely',
            prodId: '//TU Braunschweig//Duely//EN',
            url: 'https://duely.example.org',
            timezone: 'Europe/Berlin' // or what's configured in the settings
        });
        const correctAppointment = {
            'prodId': '//TU Braunschweig//Duely//EN',
            'name': 'Duely',
            'timezone': 'Europe/Berlin',
            'url': 'https://duely.example.org',
            'events': [{
                    'start': new Date('2098-12-19T07:00:00.000Z'),
                    'end': new Date('2098-12-19T17:00:58.220Z'),
                    'timezone': 'Europe/Berlin',
                    'summary': 'SEP - TDSE',
                    'location': 'Example ORG',
                    'repeating': {
                        'freq': 'YEARLY',
                        'byDay': ['FR'],
                        'bySetPos': [-2],
                        'byMonth': [12],
                        'interval': 2,
                        'count': 2,
                    }
                }]
        };
        const toBeTestedAppointment: Appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            'start': new Date('2098-12-19T07:00:00.000Z'),
            'end': new Date('2098-12-19T17:00:58.220Z'),
            'allDay': false,
            'recurringSettings': {
                'frequency': 'YEARLY',
                'interval': 2,
                'ends': 'COUNT',
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': true,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': 'WEEKINV',
                'repByYearly': 'WEEKINVYEAR',
                'count': 2,
                'untilDate': new Date('2100-12-31'),
                'exclusions': []
            },
            'alarms': []
        };
        service.addEventToCalendar(calendar, toBeTestedAppointment);
        const json = calendar.toJSON();
        expect(json.prodId).toEqual(correctAppointment.prodId);
        expect(json.name).toEqual(correctAppointment.name);
        expect(json.timezone).toEqual(correctAppointment.timezone);
        expect(json.url).toEqual(correctAppointment.url);
        expect(instant(json.events[0].start)).toEqual(correctAppointment.events[0].start);
        expect(instant(json.events[0].end)).toEqual(correctAppointment.events[0].end);
        expect(json.events[0].timezone).toEqual(correctAppointment.events[0].timezone);
        expect(json.events[0].summary).toEqual(correctAppointment.events[0].summary);
        expect(locationTitle(json.events[0].location)).toEqual(correctAppointment.events[0].location);
        expect(repeatingData(json.events[0].repeating).freq).toEqual(correctAppointment.events[0].repeating.freq);
        expect(repeatingData(json.events[0].repeating).byDay).toEqual(correctAppointment.events[0].repeating.byDay);
        expect(repeatingData(json.events[0].repeating).bySetPos).toEqual(correctAppointment.events[0].repeating.bySetPos);
        expect(repeatingData(json.events[0].repeating).byMonth).toEqual(correctAppointment.events[0].repeating.byMonth);
        expect(repeatingData(json.events[0].repeating).interval).toEqual(correctAppointment.events[0].repeating.interval);
        expect(repeatingData(json.events[0].repeating).count).toEqual(correctAppointment.events[0].repeating.count);
    }));

    it('should add a recurring (yearly, last day of december, interval 2, 2 events) event', inject([AppointmentsService], (service: AppointmentsService) => {
        const calendar = ical({
            name: 'Duely',
            prodId: '//TU Braunschweig//Duely//EN',
            url: 'https://duely.example.org',
            timezone: 'Europe/Berlin' // or what's configured in the settings
        });
        const correctAppointment = {
            'prodId': '//TU Braunschweig//Duely//EN',
            'name': 'Duely',
            'timezone': 'Europe/Berlin',
            'url': 'https://duely.example.org',
            'events': [{
                    // A "last day" rule only keeps its meaning when the entered
                    // start IS the last day; any other day is rewritten (KL10).
                    'start': new Date('2098-12-31T07:00:00.000Z'),
                    'end': new Date('2098-12-31T17:00:58.220Z'),
                    'timezone': 'Europe/Berlin',
                    'summary': 'SEP - TDSE',
                    'location': 'Example ORG',
                    'repeating': {
                        'freq': 'YEARLY',
                        'byDay': ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'],
                        'byMonth': [12],
                        'bySetPos': [-1],
                        'interval': 2,
                        'count': 2,
                    }
                }]
        };
        const toBeTestedAppointment: Appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            'start': new Date('2098-12-31T07:00:00.000Z'),
            'end': new Date('2098-12-31T17:00:58.220Z'),
            'allDay': false,
            'recurringSettings': {
                'frequency': 'YEARLY',
                'interval': 2,
                'ends': 'COUNT',
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': true,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': 'WEEKINV',
                'repByYearly': 'DAYMONTHYEARINV',
                'count': 2,
                'untilDate': new Date('2100-12-31'),
                'exclusions': []
            },
            'alarms': []
        };
        service.addEventToCalendar(calendar, toBeTestedAppointment);
        const json = calendar.toJSON();
        expect(json.prodId).toEqual(correctAppointment.prodId);
        expect(json.name).toEqual(correctAppointment.name);
        expect(json.timezone).toEqual(correctAppointment.timezone);
        expect(json.url).toEqual(correctAppointment.url);
        expect(instant(json.events[0].start)).toEqual(correctAppointment.events[0].start);
        expect(instant(json.events[0].end)).toEqual(correctAppointment.events[0].end);
        expect(json.events[0].timezone).toEqual(correctAppointment.events[0].timezone);
        expect(json.events[0].summary).toEqual(correctAppointment.events[0].summary);
        expect(locationTitle(json.events[0].location)).toEqual(correctAppointment.events[0].location);
        expect(repeatingData(json.events[0].repeating).freq).toEqual(correctAppointment.events[0].repeating.freq);
        expect(repeatingData(json.events[0].repeating).byDay).toEqual(correctAppointment.events[0].repeating.byDay);
        expect(repeatingData(json.events[0].repeating).byMonth).toEqual(correctAppointment.events[0].repeating.byMonth);
        expect(repeatingData(json.events[0].repeating).bySetPos).toEqual(correctAppointment.events[0].repeating.bySetPos);
        expect(repeatingData(json.events[0].repeating).interval).toEqual(correctAppointment.events[0].repeating.interval);
        expect(repeatingData(json.events[0].repeating).count).toEqual(correctAppointment.events[0].repeating.count);
    }));

    it('should add a recurring (yearly, 2. last workday, interval 2, 2 events) event', inject([AppointmentsService], (service: AppointmentsService) => {
        const calendar = ical({
            name: 'Duely',
            prodId: '//TU Braunschweig//Duely//EN',
            url: 'https://duely.example.org',
            timezone: 'Europe/Berlin' // or what's configured in the settings
        });
        const correctAppointment = {
            'prodId': '//TU Braunschweig//Duely//EN',
            'name': 'Duely',
            'timezone': 'Europe/Berlin',
            'url': 'https://duely.example.org',
            'events': [{
                    // The start date must BE the ordinal this case claims: the
                    // service derives BYSETPOS from the date, and 2017-07-27 is
                    // the 3rd-to-last workday of July (28th, 31st follow it),
                    // while 2017-07-28 is the 2nd-to-last. The stale 27th fixture
                    // was masked by the string-vs-Date assertion earlier in this
                    // test and could never match the approved contract.
                    'start': new Date('2017-07-28T07:00:00.000Z'),
                    'end': new Date('2017-07-28T17:00:58.220Z'),
                    'timezone': 'Europe/Berlin',
                    'summary': 'SEP - TDSE',
                    'location': 'Example ORG',
                    'repeating': {
                        'freq': 'YEARLY',
                        'byDay': ['MO', 'TU', 'WE', 'TH', 'FR'],
                        'byMonth': [7],
                        'bySetPos': [-2],
                        'interval': 2,
                        'count': 2,
                    }
                }]
        };
        const toBeTestedAppointment: Appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            'start': new Date('2017-07-28T07:00:00.000Z'),
            'end': new Date('2017-07-28T17:00:58.220Z'),
            'allDay': false,
            'recurringSettings': {
                'frequency': 'YEARLY',
                'interval': 2,
                'ends': 'COUNT',
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': true,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': 'WEEKINV',
                'repByYearly': 'WORKINVYEAR',
                'count': 2,
                'untilDate': new Date('2100-12-31'),
                'exclusions': []
            },
            'alarms': []
        };
        service.addEventToCalendar(calendar, toBeTestedAppointment);
        const json = calendar.toJSON();
        expect(json.prodId).toEqual(correctAppointment.prodId);
        expect(json.name).toEqual(correctAppointment.name);
        expect(json.timezone).toEqual(correctAppointment.timezone);
        expect(json.url).toEqual(correctAppointment.url);
        expect(instant(json.events[0].start)).toEqual(correctAppointment.events[0].start);
        expect(instant(json.events[0].end)).toEqual(correctAppointment.events[0].end);
        expect(json.events[0].timezone).toEqual(correctAppointment.events[0].timezone);
        expect(json.events[0].summary).toEqual(correctAppointment.events[0].summary);
        expect(locationTitle(json.events[0].location)).toEqual(correctAppointment.events[0].location);
        expect(repeatingData(json.events[0].repeating).freq).toEqual(correctAppointment.events[0].repeating.freq);
        expect(repeatingData(json.events[0].repeating).byDay).toEqual(correctAppointment.events[0].repeating.byDay);
        expect(repeatingData(json.events[0].repeating).byMonth).toEqual(correctAppointment.events[0].repeating.byMonth);
        expect(repeatingData(json.events[0].repeating).bySetPos).toEqual(correctAppointment.events[0].repeating.bySetPos);
        expect(repeatingData(json.events[0].repeating).interval).toEqual(correctAppointment.events[0].repeating.interval);
        expect(repeatingData(json.events[0].repeating).count).toEqual(correctAppointment.events[0].repeating.count);
    }));

    it('should add a recurring (yearly, 2. workday, interval 2, 2 events) event', inject([AppointmentsService], (service: AppointmentsService) => {
        const calendar = ical({
            name: 'Duely',
            prodId: '//TU Braunschweig//Duely//EN',
            url: 'https://duely.example.org',
            timezone: 'Europe/Berlin' // or what's configured in the settings
        });
        const correctAppointment = {
            'prodId': '//TU Braunschweig//Duely//EN',
            'name': 'Duely',
            'timezone': 'Europe/Berlin',
            'url': 'https://duely.example.org',
            'events': [{
                    'start': new Date('2017-07-04T07:00:00.000Z'),
                    'end': new Date('2017-07-04T17:00:58.220Z'),
                    'timezone': 'Europe/Berlin',
                    'summary': 'SEP - TDSE',
                    'location': 'Example ORG',
                    'repeating': {
                        'freq': 'YEARLY',
                        'byDay': ['MO', 'TU', 'WE', 'TH', 'FR'],
                        'byMonth': [7],
                        'bySetPos': [2],
                        'interval': 2,
                        'count': 2,
                    }
                }]
        };
        const toBeTestedAppointment: Appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            'start': new Date('2017-07-04T07:00:00.000Z'),
            'end': new Date('2017-07-04T17:00:58.220Z'),
            'allDay': false,
            'recurringSettings': {
                'frequency': 'YEARLY',
                'interval': 2,
                'ends': 'COUNT',
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': true,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': 'WEEKINV',
                'repByYearly': 'WORKYEAR',
                'count': 2,
                'untilDate': new Date('2100-12-31'),
                'exclusions': []
            },
            'alarms': []
        };
        service.addEventToCalendar(calendar, toBeTestedAppointment);
        const json = calendar.toJSON();
        expect(json.prodId).toEqual(correctAppointment.prodId);
        expect(json.name).toEqual(correctAppointment.name);
        expect(json.timezone).toEqual(correctAppointment.timezone);
        expect(json.url).toEqual(correctAppointment.url);
        expect(instant(json.events[0].start)).toEqual(correctAppointment.events[0].start);
        expect(instant(json.events[0].end)).toEqual(correctAppointment.events[0].end);
        expect(json.events[0].timezone).toEqual(correctAppointment.events[0].timezone);
        expect(json.events[0].summary).toEqual(correctAppointment.events[0].summary);
        expect(locationTitle(json.events[0].location)).toEqual(correctAppointment.events[0].location);
        expect(repeatingData(json.events[0].repeating).freq).toEqual(correctAppointment.events[0].repeating.freq);
        expect(repeatingData(json.events[0].repeating).byDay).toEqual(correctAppointment.events[0].repeating.byDay);
        expect(repeatingData(json.events[0].repeating).byMonth).toEqual(correctAppointment.events[0].repeating.byMonth);
        expect(repeatingData(json.events[0].repeating).bySetPos).toEqual(correctAppointment.events[0].repeating.bySetPos);
        expect(repeatingData(json.events[0].repeating).interval).toEqual(correctAppointment.events[0].repeating.interval);
        expect(repeatingData(json.events[0].repeating).count).toEqual(correctAppointment.events[0].repeating.count);
    }));

    it('should add a recurring (monthly, 2. workday, interval 2, 2 events) event', inject([AppointmentsService], (service: AppointmentsService) => {
        const calendar = ical({
            name: 'Duely',
            prodId: '//TU Braunschweig//Duely//EN',
            url: 'https://duely.example.org',
            timezone: 'Europe/Berlin' // or what's configured in the settings
        });
        const correctAppointment = {
            'prodId': '//TU Braunschweig//Duely//EN',
            'name': 'Duely',
            'timezone': 'Europe/Berlin',
            'url': 'https://duely.example.org',
            'events': [{
                    'start': new Date('2017-07-04T07:00:00.000Z'),
                    'end': new Date('2017-07-04T17:00:58.220Z'),
                    'timezone': 'Europe/Berlin',
                    'summary': 'SEP - TDSE',
                    'location': 'Example ORG',
                    'repeating': {
                        'freq': 'MONTHLY',
                        'byDay': ['MO', 'TU', 'WE', 'TH', 'FR'],
                        'bySetPos': [2],
                        'interval': 2,
                        'count': 2,
                    }
                }]
        };
        const toBeTestedAppointment: Appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            'start': new Date('2017-07-04T07:00:00.000Z'),
            'end': new Date('2017-07-04T17:00:58.220Z'),
            'allDay': false,
            'recurringSettings': {
                'frequency': 'MONTHLY',
                'interval': 2,
                'ends': 'COUNT',
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': true,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': 'WORK',
                'repByYearly': 'WORKYEAR',
                'count': 2,
                'untilDate': new Date('2100-12-31'),
                'exclusions': []
            },
            'alarms': []
        };
        service.addEventToCalendar(calendar, toBeTestedAppointment);
        const json = calendar.toJSON();
        expect(json.prodId).toEqual(correctAppointment.prodId);
        expect(json.name).toEqual(correctAppointment.name);
        expect(json.timezone).toEqual(correctAppointment.timezone);
        expect(json.url).toEqual(correctAppointment.url);
        expect(instant(json.events[0].start)).toEqual(correctAppointment.events[0].start);
        expect(instant(json.events[0].end)).toEqual(correctAppointment.events[0].end);
        expect(json.events[0].timezone).toEqual(correctAppointment.events[0].timezone);
        expect(json.events[0].summary).toEqual(correctAppointment.events[0].summary);
        expect(locationTitle(json.events[0].location)).toEqual(correctAppointment.events[0].location);
        expect(repeatingData(json.events[0].repeating).freq).toEqual(correctAppointment.events[0].repeating.freq);
        expect(repeatingData(json.events[0].repeating).byDay).toEqual(correctAppointment.events[0].repeating.byDay);
        expect(repeatingData(json.events[0].repeating).bySetPos).toEqual(correctAppointment.events[0].repeating.bySetPos);
        expect(repeatingData(json.events[0].repeating).interval).toEqual(correctAppointment.events[0].repeating.interval);
        expect(repeatingData(json.events[0].repeating).count).toEqual(correctAppointment.events[0].repeating.count);
    }));

    it('should add a recurring (monthly, 2. weekend day, interval 2, 2 events) event', inject([AppointmentsService], (service: AppointmentsService) => {
        const calendar = ical({
            name: 'Duely',
            prodId: '//TU Braunschweig//Duely//EN',
            url: 'https://duely.example.org',
            timezone: 'Europe/Berlin' // or what's configured in the settings
        });
        const correctAppointment = {
            'prodId': '//TU Braunschweig//Duely//EN',
            'name': 'Duely',
            'timezone': 'Europe/Berlin',
            'url': 'https://duely.example.org',
            'events': [{
                    'start': new Date('2017-07-02T07:00:00.000Z'),
                    'end': new Date('2017-07-02T17:00:58.220Z'),
                    'timezone': 'Europe/Berlin',
                    'summary': 'SEP - TDSE',
                    'location': 'Example ORG',
                    'repeating': {
                        'freq': 'MONTHLY',
                        'byDay': ['SA', 'SU'],
                        'bySetPos': [2],
                        'interval': 2,
                        'count': 2,
                    }
                }]
        };
        const toBeTestedAppointment: Appointment = {
            'summary': 'SEP - TDSE',
            'location': 'Example ORG',
            'start': new Date('2017-07-02T07:00:00.000Z'),
            'end': new Date('2017-07-02T17:00:58.220Z'),
            'allDay': false,
            'recurringSettings': {
                'frequency': 'MONTHLY',
                'interval': 2,
                'ends': 'COUNT',
                'monday': false,
                'tuesday': false,
                'wednesday': false,
                'thursday': true,
                'friday': false,
                'saturday': false,
                'sunday': false,
                'repByMonthly': 'WORK',
                'repByYearly': 'WORKYEAR',
                'count': 2,
                'untilDate': new Date('2100-12-31'),
                'exclusions': []
            },
            'alarms': []
        };
        service.addEventToCalendar(calendar, toBeTestedAppointment);
        const json = calendar.toJSON();
        expect(json.prodId).toEqual(correctAppointment.prodId);
        expect(json.name).toEqual(correctAppointment.name);
        expect(json.timezone).toEqual(correctAppointment.timezone);
        expect(json.url).toEqual(correctAppointment.url);
        expect(instant(json.events[0].start)).toEqual(correctAppointment.events[0].start);
        expect(instant(json.events[0].end)).toEqual(correctAppointment.events[0].end);
        expect(json.events[0].timezone).toEqual(correctAppointment.events[0].timezone);
        expect(json.events[0].summary).toEqual(correctAppointment.events[0].summary);
        expect(locationTitle(json.events[0].location)).toEqual(correctAppointment.events[0].location);
        expect(repeatingData(json.events[0].repeating).freq).toEqual(correctAppointment.events[0].repeating.freq);
        expect(repeatingData(json.events[0].repeating).byDay).toEqual(correctAppointment.events[0].repeating.byDay);
        expect(repeatingData(json.events[0].repeating).bySetPos).toEqual(correctAppointment.events[0].repeating.bySetPos);
        expect(repeatingData(json.events[0].repeating).interval).toEqual(correctAppointment.events[0].repeating.interval);
        expect(repeatingData(json.events[0].repeating).count).toEqual(correctAppointment.events[0].repeating.count);
    }));
});
