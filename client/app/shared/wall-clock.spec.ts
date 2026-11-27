import { formatZoneDate, instantOfWall, wallDateFromParts, zoneWallDateTimeText } from './wall-clock';

/**
 * The KL09 zone boundary: the wall-to-instant mapping a collision needs.
 *
 * The mapping may not depend on the host calendar, so every expectation here is
 * an absolute instant or an absolute zone reading (see `.git/duely-batch-
 * 20261127/kl09/probe-tz2-r2-*-raw.txt`).
 */
describe('wall-clock zone boundary', () => {
    it('maps an ordinary wall clock onto its zone instant', () => {
        expect(instantOfWall('Europe/Berlin', wallDateFromParts(2032, 7, 8, 9, 0)).toISOString())
            .toBe('2032-08-08T07:00:00.000Z');
        expect(instantOfWall('Europe/Berlin', wallDateFromParts(2032, 0, 1, 0, 0)).toISOString())
            .toBe('2031-12-31T23:00:00.000Z');
        expect(instantOfWall('America/Los_Angeles', wallDateFromParts(2032, 7, 8, 9, 0)).toISOString())
            .toBe('2032-08-08T16:00:00.000Z');
    });

    it('resolves a wall time that does not exist forward onto the first existing instant', () => {
        // 2032-03-28 02:00 to 03:00 does not exist in Europe/Berlin.
        const instant = instantOfWall('Europe/Berlin', wallDateFromParts(2032, 2, 28, 2, 30));
        expect(instant.toISOString()).toBe('2032-03-28T01:30:00.000Z');
        expect(zoneWallDateTimeText('Europe/Berlin', instant)).toBe('20320328T033000');
    });

    it('resolves an ambiguous wall time to its first occurrence', () => {
        // 2032-10-31 02:30 exists twice in Europe/Berlin; the earlier one is CEST.
        const instant = instantOfWall('Europe/Berlin', wallDateFromParts(2032, 9, 31, 2, 30));
        expect(instant.toISOString()).toBe('2032-10-31T00:30:00.000Z');
        expect(zoneWallDateTimeText('Europe/Berlin', instant)).toBe('20321031T023000');
    });

    it('renders a collision day in the context it was recorded in', () => {
        // 23:00Z is already the next day in Berlin and still the old day in UTC.
        expect(formatZoneDate(new Date('2032-12-31T23:00:00Z'), 'Europe/Berlin')).toBe('Jan 01 2033');
        expect(formatZoneDate(new Date('2032-12-31T23:00:00Z'))).toBe('Dec 31 2032');
    });
});
