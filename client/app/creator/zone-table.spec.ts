/**
 * KL11 guards for the published VTIMEZONE tables.
 *
 * The transition instants below are past-dated facts of the IANA data (the
 * European spring and autumn rules), not readings of this host's zone: the
 * module samples `Intl` with an explicit `timeZone`, so the same assertions
 * hold on a UTC, a Berlin and a Los Angeles host.
 */
import { DateBoundaryError, resolveNamed, wallFromModel } from '../shared/date-boundary';
import { instantOfWall } from '../shared/wall-clock';
import { Appointment } from './appointment';
import { prepareExport } from './export-plan';
import { exportTables, zoneTable } from './zone-table';

const FROM = Date.UTC(2032, 0, 1);
const TO = Date.UTC(2033, 0, 1);
const SPRING = Date.UTC(2032, 2, 28, 1);
const AUTUMN = Date.UTC(2032, 9, 31, 1);
const HOUR = 3600000;
const DAY = 86400000;

const lines = (text: string): string[] => text.split('\r\n');

function appointment(overrides: Partial<Appointment> = {}): Appointment {
    return {start: new Date('2032-02-07T09:00:00Z'), end: new Date('2032-02-07T10:00:00Z'),
        summary: 'KL11', timezone: 'Europe/Berlin', allDay: false, alarms: [],
        recurringSettings: {frequency: 'NEVER', interval: 1, ends: 'NEVER', monday: false, tuesday: false,
            wednesday: false, thursday: false, friday: false, saturday: false, sunday: false,
            count: 1, untilDate: '2032-03-08', exclusions: []},
        ...overrides};
}

describe('zoneTable', () => {
    it('measures every change of the window instead of a yearly rule', () => {
        const table = zoneTable('Europe/Berlin', FROM, TO);
        expect(table.from).toBe(FROM);
        expect(table.to).toBe(TO);
        expect(table.rules.segments.map(segment => segment.offsetMilliseconds))
            .toEqual([HOUR, 2 * HOUR, HOUR]);
        expect(table.rules.segments.map(segment => segment.start.value)).toEqual([FROM, SPRING, AUTUMN]);
        expect(table.rules.segments.map(segment => segment.end.value)).toEqual([SPRING, AUTUMN, TO]);
    });

    it('publishes one observance per change, its DTSTART read at the offset in force before it', () => {
        expect(lines(zoneTable('Europe/Berlin', FROM, TO).vtimezone)).toEqual([
            'BEGIN:VTIMEZONE',
            'TZID:Europe/Berlin',
            'BEGIN:STANDARD',
            'DTSTART:20320101T010000',
            'TZOFFSETFROM:+0100',
            'TZOFFSETTO:+0100',
            'END:STANDARD',
            'BEGIN:DAYLIGHT',
            'DTSTART:20320328T020000',
            'TZOFFSETFROM:+0100',
            'TZOFFSETTO:+0200',
            'END:DAYLIGHT',
            'BEGIN:STANDARD',
            'DTSTART:20321031T030000',
            'TZOFFSETFROM:+0200',
            'TZOFFSETTO:+0100',
            'END:STANDARD',
            'END:VTIMEZONE'
        ]);
    });

    it('resolves the repeated hour to its first occurrence and a gap by its own shift', () => {
        const rules = zoneTable('Europe/Berlin', FROM, TO).rules;
        const foldWall = new Date(Date.UTC(2032, 9, 31, 2, 30));
        const fold = resolveNamed(wallFromModel(foldWall), rules);
        expect(fold.adjustment).toBe('first-fold');
        expect(fold.candidates.map(candidate => candidate.value))
            .toEqual([AUTUMN - HOUR + 30 * 60000, AUTUMN + 30 * 60000]);
        const gapWall = new Date(Date.UTC(2032, 2, 28, 2, 30));
        const gap = resolveNamed(wallFromModel(gapWall), rules);
        expect(gap.adjustment).toBe('shifted-gap');
        expect(gap.instant.value).toBe(SPRING + 30 * 60000);
        expect(gap.resolved.value).toBe(gapWall.getTime() + HOUR);
    });

    it('agrees with the wall mapping the model stores its instants through', () => {
        // The invariant exportTables enforces per written value: the RFC 5545
        // §3.3.5 reading of the digits equals instantOfWall, on both a fold and
        // a gap. A divergence would make the export name a different instant
        // than the one the alarm, the collision day and the UI use.
        const rules = zoneTable('Europe/Berlin', FROM, TO).rules;
        for (const wall of [new Date(Date.UTC(2032, 9, 31, 2, 30)), new Date(Date.UTC(2032, 2, 28, 2, 30))]) {
            const instant = +instantOfWall('Europe/Berlin', wall);
            expect(resolveNamed(wallFromModel(wall), rules).instant.value).toBe(instant);
        }
    });

    it('gives a zone without a transition a single anchor observance', () => {
        const table = zoneTable('Asia/Kolkata', FROM, TO);
        expect(table.rules.segments).toHaveLength(1);
        expect(lines(table.vtimezone)).toEqual([
            'BEGIN:VTIMEZONE',
            'TZID:Asia/Kolkata',
            'BEGIN:STANDARD',
            'DTSTART:20320101T053000',
            'TZOFFSETFROM:+0530',
            'TZOFFSETTO:+0530',
            'END:STANDARD',
            'END:VTIMEZONE'
        ]);
    });

    it('refuses a TZID that the runtime data does not know', () => {
        let error: unknown;
        try {
            zoneTable('Duely/Not_A_Zone', FROM, TO);
        } catch (thrown) {
            error = thrown;
        }
        expect(error).toBeInstanceOf(DateBoundaryError);
        expect((error as DateBoundaryError).code).toBe('INVALID_RULES');
        expect(() => zoneTable('Europe/Berlin', TO, FROM)).toThrow(DateBoundaryError);
    });
});

describe('exportTables', () => {
    const tables = (event: Appointment): ReadonlyMap<string, ReturnType<typeof zoneTable>> => {
        const plan = prepareExport([event]);
        expect(plan.ok).toBe(true);
        return exportTables(plan.prepared);
    };

    it('covers the whole recurrence span instead of the first occurrence', () => {
        // 2032-02-07 is a Saturday, so the weekly selection has to name it.
        const event = appointment({recurringSettings: {frequency: 'WEEKLY', interval: 1, ends: 'COUNT',
            count: 60, monday: false, tuesday: false, wednesday: false, thursday: false, friday: false,
            saturday: true, sunday: false, exclusions: []}});
        const table = tables(event).get('Europe/Berlin')!;
        expect(table).toBeDefined();
        // 60 weekly occurrences reach 2033, so the table must publish 2033 too.
        expect(table.to).toBeGreaterThan(Date.UTC(2033, 2, 1));
        expect(lines(table.vtimezone).filter(line => line === 'BEGIN:DAYLIGHT').length)
            .toBeGreaterThanOrEqual(2);
    });

    it('covers an inclusive UNTIL cutoff exactly beyond its last day', () => {
        const event = appointment({recurringSettings: {frequency: 'DAILY', interval: 1, ends: 'UNTIL',
            untilDate: '2032-10-31', monday: false, tuesday: false, wednesday: false, thursday: false,
            friday: false, saturday: false, sunday: false, count: 1, exclusions: []}});
        const table = tables(event).get('Europe/Berlin')!;
        expect(table.to).toBeGreaterThanOrEqual(Date.UTC(2032, 9, 31) + DAY);
    });

    it('publishes nothing for a floating export', () => {
        expect(tables(appointment({timezone: 'floating', floating: true})).size).toBe(0);
    });

    it('keeps the window around an event that sits on the autumn fold', () => {
        const start = new Date('2032-10-31T02:30:00Z');
        const table = tables(appointment({start, end: new Date(+start + HOUR)})).get('Europe/Berlin')!;
        expect(table.from).toBeLessThanOrEqual(+instantOfWall('Europe/Berlin', start));
        expect(table.to).toBeGreaterThan(+instantOfWall('Europe/Berlin', start));
        expect(resolveNamed(wallFromModel(start), table.rules).instant.value)
            .toBe(+instantOfWall('Europe/Berlin', start));
    });
});
