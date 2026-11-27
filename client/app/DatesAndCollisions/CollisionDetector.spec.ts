import { CollisionDetector, Collision} from '../DatesAndCollisions/CollisionDetector';
import { EventCollisionData, RepeatingCollisionData } from '../DatesAndCollisions/EventCollisionData';
import { HolidayCatalogService } from './HolidayCatalogService';
import type { HolidaysCountry } from './holiday-catalogue';
import { loadHolidayCatalogue } from './holiday-catalogue';
import { wallDateFromParts } from '../shared/wall-clock';

// KL16: the catalogue is a lazily imported chunk in the app; specs load it once.
beforeAll(async () => { await loadHolidayCatalogue(); });

describe('CollisionDetector', () => {
let cd: CollisionDetector;
let collisions: Collision[];
let eventData: EventCollisionData;

beforeEach(() => {
    // Model values, not host instants: the UTC fields carry the picked day and
    // time (shared/wall-clock.ts), and the event names its own zone (KL09).
    const repeatingData: RepeatingCollisionData = {
        freq: 'DAILY',
        interval: 1,
        until: wallDateFromParts(2032, 11, 31)
    };

    eventData = {
        start: wallDateFromParts(2032, 0, 1),
        end: wallDateFromParts(2032, 0, 1),
        timezone: 'Europe/Berlin',
        repeating: repeatingData
    };
});

    it('should return an empty array if no holidays or dates selected by the user are excluded', () => {
        cd = new CollisionDetector(undefined, undefined, 'de');
        collisions = cd.getCollisions(eventData);

        expect(collisions).toEqual([]);
    });

    it('should return all dates excluded by the user as wall-clock holders of a floating event', () => {
        const userExcludedDates = new Array<Date>();
        const correctReturn = new Array<Collision>();

        for (let day = 1; day <= 2; day++) {
            const wallDay = wallDateFromParts(2032, 0, day);
            correctReturn.push({date: wallDay, reason: 'excluded by user'});
            userExcludedDates.push(wallDay);
        }

        // A floating event has no instant to report, so its collisions stay wall
        // holders rather than becoming zone instants (KL09).
        delete eventData.timezone;
        cd = new CollisionDetector(undefined, userExcludedDates, 'de');
        collisions = cd.getCollisions(eventData);

        expect(collisions).toEqual(correctReturn);
    });

    it('should return all holidays of Lower Saxony and the city of Augsburg in Bavaria of the year 2032', () => {
        const correctReturn: Collision[] = [
            { date: new Date('2032-01-01T00:00:00+01:00'), reason: 'Neujahr' },
            { date: new Date('2032-01-06T00:00:00+01:00'), reason: 'Heilige Drei Könige' },
            { date: new Date('2032-03-26T00:00:00+01:00'), reason: 'Karfreitag' },
            { date: new Date('2032-03-29T00:00:00+02:00'), reason: 'Ostermontag' },
            { date: new Date('2032-05-01T00:00:00+02:00'), reason: 'Maifeiertag' },
            { date: new Date('2032-05-06T00:00:00+02:00'), reason: 'Christi Himmelfahrt' },
            { date: new Date('2032-05-17T00:00:00+02:00'), reason: 'Pfingstmontag' },
            { date: new Date('2032-05-27T00:00:00+02:00'), reason: 'Fronleichnam' },
            { date: new Date('2032-08-08T00:00:00+02:00'), reason: 'Augsburger Friedensfest' },
            { date: new Date('2032-08-15T00:00:00+02:00'), reason: 'Mariä Himmelfahrt' },
            { date: new Date('2032-10-03T00:00:00+02:00'), reason: 'Tag der Deutschen Einheit' },
            { date: new Date('2032-10-31T00:00:00+02:00'), reason: 'Reformationstag' },
            { date: new Date('2032-11-01T00:00:00+01:00'), reason: 'Allerheiligen' },
            { date: new Date('2032-12-25T00:00:00+01:00'), reason: '1. Weihnachtstag' },
            { date: new Date('2032-12-26T00:00:00+01:00'), reason: '2. Weihnachtstag' }
        ];

        const locations: HolidaysCountry[] = [
            {country: 'de', state: 'ni', region: undefined},
            {country: 'de', state: 'by', region: 'a'}
        ];

        // Raw catalogue dates are independently guarded before the collision-time policy.
        const raw = new HolidayCatalogService().getPublicHolidays(locations, 'de', 2032);
        const union = [...new Map(raw.map(holiday => [holiday.date, {
            date: holiday.start, reason: holiday.name
        }])).values()].sort((a, b) => +a.date - +b.date);
        expect(union).toEqual(correctReturn);

        cd = new CollisionDetector(locations, undefined, 'de');
        collisions = cd.getCollisions(eventData);

        // The event starts at wall-clock midnight in Europe/Berlin, the zone the
        // catalogue anchors these days in, so every instant is unchanged by KL09.
        expect(collisions.map(collision => ({date: collision.date, reason: collision.reason})))
            .toEqual(correctReturn);
        expect(collisions.every(collision => collision.timezone === 'Europe/Berlin')).toBe(true);
    });

    it('records every holiday collision at the occurrence start instant in the event zone', () => {
        // 09:15:23.125 in Europe/Berlin: +01:00 before the 2032 spring transition,
        // +02:00 after it. The expectation is an instant list, so a host-local
        // reading can no longer satisfy it (the previous guard was self-fulfilling:
        // it rebuilt the expectation from `start.getHours()`).
        const fixture: [string, string][] = [
            ['2032-01-01T08:15:23.125Z', 'Neujahr'],
            ['2032-01-06T08:15:23.125Z', 'Heilige Drei Könige'],
            ['2032-03-26T08:15:23.125Z', 'Karfreitag'],
            ['2032-03-29T07:15:23.125Z', 'Ostermontag'],
            ['2032-05-01T07:15:23.125Z', 'Maifeiertag'],
            ['2032-05-06T07:15:23.125Z', 'Christi Himmelfahrt'],
            ['2032-05-17T07:15:23.125Z', 'Pfingstmontag'],
            ['2032-05-27T07:15:23.125Z', 'Fronleichnam'],
            ['2032-08-08T07:15:23.125Z', 'Augsburger Friedensfest'],
            ['2032-08-15T07:15:23.125Z', 'Mariä Himmelfahrt'],
            ['2032-10-03T07:15:23.125Z', 'Tag der Deutschen Einheit'],
            // The 2032 transition is 03:00 on 2032-10-31, so this 09:15 is CET.
            ['2032-10-31T08:15:23.125Z', 'Reformationstag'],
            ['2032-11-01T08:15:23.125Z', 'Allerheiligen'],
            ['2032-12-25T08:15:23.125Z', '1. Weihnachtstag'],
            ['2032-12-26T08:15:23.125Z', '2. Weihnachtstag']
        ];
        eventData.start = wallDateFromParts(2032, 0, 1, 9, 15, 23, 125);
        eventData.end = wallDateFromParts(2032, 0, 1, 10, 15, 23, 125);
        const expected = fixture.map(([instant, reason]) => ({date: new Date(instant), reason}));
        const actual = new CollisionDetector([
            {country: 'de', state: 'ni'}, {country: 'de', state: 'by', region: 'a'}
        ], undefined, 'de').getCollisions(eventData);
        expect(actual).toHaveLength(15);
        expect(actual.map(collision => ({date: collision.date, reason: collision.reason})))
            .toEqual(expected);
    });

    it('excludes a late occurrence on the day before the country day when the zones differ', () => {
        // 22:00 in Los Angeles is already the holiday's country day in Berlin
        // (D2), so the occurrence is excluded even though its own label day is the
        // day before (D4: the whole occurrence, by its own start).
        const locations: HolidaysCountry[] = [{country: 'de', state: 'by', region: 'a'}];
        eventData.timezone = 'America/Los_Angeles';
        eventData.start = wallDateFromParts(2032, 7, 7, 22, 0);
        eventData.end = wallDateFromParts(2032, 7, 7, 23, 0);
        eventData.repeating = {freq: 'DAILY', interval: 1, until: wallDateFromParts(2032, 7, 8)};

        const actual = new CollisionDetector(locations, undefined, 'de').getCollisions(eventData);

        // 2032-08-07 22:00 in Los Angeles is 2032-08-08 07:00 in Berlin.
        expect(actual).toEqual([{date: new Date('2032-08-08T05:00:00.000Z'),
            reason: 'Augsburger Friedensfest', timezone: 'America/Los_Angeles'}]);
    });

    it('keeps an all-day collision as the DATE label of the day the holiday falls on', () => {
        // An all-day event has no instant to report, so its collision stays the
        // wall day itself — the value the EXDATE branch renders as a DATE label
        // (KL09's documented representation split). The end is exclusive (D6), so
        // 2032-08-08..2032-08-09 is the single day 08-08. The fixture keeps the
        // event's zone on purpose: an all-day event must ignore it, or the label
        // becomes the previous day's instant (KL09-R1).
        const locations: HolidaysCountry[] = [{country: 'de', state: 'by', region: 'a'}];
        eventData.start = wallDateFromParts(2032, 7, 8);
        eventData.end = wallDateFromParts(2032, 7, 9);
        eventData.allDay = true;
        eventData.repeating = {freq: 'YEARLY', interval: 1, until: wallDateFromParts(2032, 11, 31)};

        const actual = new CollisionDetector(locations, undefined, 'de').getCollisions(eventData);

        expect(actual).toEqual([{date: wallDateFromParts(2032, 7, 8), reason: 'Augsburger Friedensfest'}]);
        expect('timezone' in actual[0]).toBe(false);
    });

    it('keeps the DAILY cadence of a non-unit interval', () => {
        // Occurrences are 02-07 and 02-09; 02-08 is the gap day between them.
        // The inclusive day distance this engine used before KL09-R1 reported
        // 02-08 and missed 02-09.
        delete eventData.timezone;
        eventData.start = wallDateFromParts(2032, 1, 7, 9);
        eventData.end = wallDateFromParts(2032, 1, 7, 10);
        eventData.repeating = {freq: 'DAILY', interval: 2, until: wallDateFromParts(2032, 1, 9)};

        const actual = new CollisionDetector(undefined,
            [wallDateFromParts(2032, 1, 8), wallDateFromParts(2032, 1, 9)], 'de').getCollisions(eventData);

        expect(actual).toEqual([{date: wallDateFromParts(2032, 1, 9, 9), reason: 'excluded by user'}]);
    });

    it('keeps a holiday collision behind the window where the count ends', () => {
        // COUNT=1: the only occurrence is 12-26 09:00 Berlin. 1. Weihnachtstag
        // (12-25) is scanned first, its own country day does not overlap the
        // occurrence, and its window reaches 12-27 where the count ends. Aborting
        // the whole scan there lost 2. Weihnachtstag's collision (KL09-R1).
        eventData.start = wallDateFromParts(2032, 11, 26, 9);
        eventData.end = wallDateFromParts(2032, 11, 26, 10);
        eventData.repeating = {freq: 'DAILY', interval: 1, count: 1};

        const actual = new CollisionDetector([{country: 'de', state: 'be'}], undefined, 'de')
            .getCollisions(eventData);

        expect(actual).toEqual([{date: new Date('2032-12-26T08:00:00.000Z'),
            reason: '2. Weihnachtstag', timezone: 'Europe/Berlin'}]);
    });

    it('keeps an earlier exclusion when a later one ends the count first', () => {
        // The March exclusion reaches the end of COUNT=2 before the February one
        // is examined; stopping that one span is correct, ending the loop is not
        // (KL09-R1).
        delete eventData.timezone;
        eventData.start = wallDateFromParts(2032, 1, 7, 9);
        eventData.end = wallDateFromParts(2032, 1, 7, 10);
        eventData.repeating = {freq: 'DAILY', interval: 1, count: 2};

        const actual = new CollisionDetector(undefined,
            [wallDateFromParts(2032, 2, 20), wallDateFromParts(2032, 1, 8)], 'de').getCollisions(eventData);

        expect(actual).toEqual([{date: wallDateFromParts(2032, 1, 8, 9), reason: 'excluded by user'}]);
    });

    it('guards translated reasons and both non-first explicit exclusions within a bounded horizon', () => {
        const dates = [wallDateFromParts(2032, 0, 2), wallDateFromParts(2032, 0, 3),
            wallDateFromParts(2032, 0, 5)];
        eventData.start = wallDateFromParts(2032, 0, 1);
        eventData.end = wallDateFromParts(2032, 0, 1);
        delete eventData.timezone;
        eventData.repeating!.until = wallDateFromParts(2032, 0, 3);
        const actual = new CollisionDetector(undefined, dates, 'de', 'Vom Benutzer ausgeschlossen')
            .getCollisions(eventData);
        expect(actual).toEqual([
            {date: wallDateFromParts(2032, 0, 2), reason: 'Vom Benutzer ausgeschlossen'},
            {date: wallDateFromParts(2032, 0, 3), reason: 'Vom Benutzer ausgeschlossen'}
        ]);
    });
});
