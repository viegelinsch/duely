type HolidaysCountry = { country: string; state?: string; region?: string };
type HolidaysHoliday = { date: string; start: Date; end: Date; name: string; type: string; rule: string };
import { getISODay } from 'date-fns';
import { Collision } from '../CollisionDetector';
import { EventCollisionData } from '../EventCollisionData';
import { HolidayCatalogService } from '../HolidayCatalogService';
import { instantOfWall, wallDayNumber } from '../../shared/wall-clock';

/** Milliseconds of one wall-clock day. */
const DAY = 86400000;
/** Last day the engine scans when a series has no UNTIL (D14). */
const HORIZON = Date.UTC(2080, 11, 31);
/**
 * Widest distance between the calendar days of one instant, rounded up: UTC+14
 * and UTC-12 lie 26 hours apart, so a holiday's country day can be two wall days
 * away from the same occurrence's wall day.
 */
const ZONE_SLACK_DAYS = 2;

/** The wall-day geometry of one event, computed once per detection. */
interface EventGeometry {
    /** Wall day number (milliseconds at UTC midnight) of the event start. */
    firstDay: number;
    /** Last wall day an occurrence may start on. */
    lastDay: number;
    /** The event's clock reading inside its wall day, in milliseconds. */
    clock: number;
    /** Wall days one occurrence covers. */
    spanDays: number;
    /** Wall duration of one occurrence, in milliseconds. */
    duration: number;
    /** The start value the patterns read: local midnight of `firstDay`. */
    startMidnight: Date;
    /** The end value the patterns read: local midnight of the last covered day. */
    endMidnight: Date;
}

/**
 * Local midnight of a wall day.
 *
 * The patterns read *local* calendar fields (`getISODay`, `getDate`, `getMonth`,
 * `isSameDay`, `startOfWeek`, calendar distances). Handing them the local
 * midnight of a wall day makes every one of those reads a wall read, so the
 * outcome no longer depends on the host calendar (KL09, D1).
 */
function localMidnight(day: number): Date {
    const wall = new Date(day);
    return new Date(wall.getUTCFullYear(), wall.getUTCMonth(), wall.getUTCDate());
}

/** The wall-clock holder of a wall day at the event's own clock reading. */
function wallHolder(day: number, clock: number): Date {
    return new Date(day + clock);
}


export abstract class RecurrencePattern {
   /** The locations to be considered when checking for collisions with public holidays. */
    private locations: HolidaysCountry[] | undefined;
    /** The dates that are excluded by the user. */
    private userExclusions: Date[] | undefined;
    /** The language. */
    private language: string;
    /**
     * The already-translated reason shown for dates excluded by the user.
     * It is resolved from the i18n locale files by the DI-managed caller
     * (AppointmentsService via TranslateService) and passed in, so the locale
     * JSON is the single source of truth. The English default is only a fallback
     * for direct, non-DI instantiation (e.g. unit tests) where no TranslateService
     * is available.
     */
    private excludedByUserReason: string;


    constructor(locations: HolidaysCountry[] | undefined, userExclusions: Date[] | undefined, language: string,
                excludedByUserReason: string = 'excluded by user') {
        this.locations = locations;
        this.userExclusions = userExclusions;
        this.language = language;
        this.excludedByUserReason = excludedByUserReason;
    }
     /**
      * checks match of date and calculated event
      * @param date, eventData A date , Event Data.
      * @return      collision dates.
      */
    public abstract isMatch(eventData: EventCollisionData, date: Date): {match: boolean, break: boolean};
    /**
     * Collects every excluded occurrence of a repeating event.
     *
     * The result is anchored in wall/zone space (KL09, D2/D4): an occurrence is
     * identified by the wall day it starts on, a holiday by its *country's* real
     * local day, and the reported date by the representation the event allows —
     * a true instant in the event zone, a wall-clock holder for a floating event
     * or a DATE label for an all-day event. Nothing here reads the host calendar.
     * @param eventData     The data of the event.
     * @return              The excluded occurrences, ascending by date.
     */
    public getCollisions(eventData: EventCollisionData): Collision[] {
        const collisions: Collision[] = [];
        const geometry = this.geometryOf(eventData);
        // The patterns read calendar fields, so they receive local midnights of
        // the wall days; every other comparison runs on the wall day numbers.
        // An all-day event has no instant to report (D6), so a zone a caller
        // still supplies is ignored here as well as in the service adapter
        // (KL09-R1: it turned the DATE label into the previous day's instant).
        const normalized: EventCollisionData = {...eventData,
            start: geometry.startMidnight, end: geometry.endMidnight,
            timezone: eventData.allDay === true ? undefined : eventData.timezone};

        if (this.locations !== undefined) {
            this.holidayCollisions(this.locations, normalized, geometry, collisions);
        }

        if (this.userExclusions !== undefined) {
            this.exclusionCollisions(this.userExclusions, normalized, geometry, collisions);
        }

        return collisions.sort((left: Collision, right: Collision) => +left.date - +right.date);
    }

    /**
     * The wall-day geometry of one event: where it starts, how long one
     * occurrence lasts and where the series ends.
     * @param eventData     The data of the event.
     */
    private geometryOf(eventData: EventCollisionData): EventGeometry {
        const firstDay = wallDayNumber(eventData.start) ?? 0;
        const untilDay = eventData.repeating?.until === undefined
            ? HORIZON : wallDayNumber(eventData.repeating.until) ?? HORIZON;
        const start = eventData.start.getTime();
        const duration = Math.max(0, eventData.end.getTime() - start);
        // An all-day end is already exclusive (D6), a timed end is inclusive and
        // keeps the retained truncated-days rule for an overnight occurrence.
        // Day numbers are milliseconds, so every day count is scaled by DAY.
        const spanDays = eventData.allDay === true
            ? Math.max(1, Math.round(((wallDayNumber(eventData.end) ?? firstDay) - firstDay) / DAY))
            : Math.max(1, Math.trunc(duration / DAY) + 1);

        return {
            firstDay: firstDay,
            lastDay: Math.max(firstDay, untilDay),
            clock: start - firstDay,
            spanDays: spanDays,
            duration: duration,
            startMidnight: localMidnight(firstDay),
            endMidnight: localMidnight(firstDay + (spanDays - 1) * DAY)
        };
    }

    /**
     * Adds every holiday-caused collision: the occurrences whose own interval
     * overlaps a public holiday's country local day (D2/D4).
     * @param locations     The locations to be considered.
     * @param eventData     The normalized event data.
     * @param geometry      The wall-day geometry of the event.
     * @param collisions    The collision list to append to.
     */
    private holidayCollisions(locations: HolidaysCountry[], eventData: EventCollisionData, geometry: EventGeometry,
                              collisions: Collision[]): void {
        const holidayCatalog = new HolidayCatalogService();
        const slack = eventData.timezone === undefined ? 0 : ZONE_SLACK_DAYS;
        const seen = new Set<number>(collisions.map(collision => +collision.date));
        // A country day next to the series boundary can belong to the neighbouring
        // year, so both ends are widened by one year.
        const firstYear = new Date(geometry.firstDay).getUTCFullYear() - 1;
        const lastYear = new Date(geometry.lastDay).getUTCFullYear() + 1;

        for (let year = firstYear; year <= lastYear; year++) {
            let holidays: HolidaysHoliday[] = holidayCatalog.getPublicHolidays(locations, this.language, year);

            if (locations.length > 1) {
                holidays.sort((holiday1: HolidaysHoliday, holiday2: HolidaysHoliday) => {
                    return holiday1.start.getTime() - holiday2.start.getTime();
                });
                holidays = this.removeDuplicates(holidays, 'date');
            }

            for (const holiday of holidays) {
                if (holiday.type !== 'public') {
                    continue;
                }
                this.collectHoliday(holiday, eventData, geometry, slack, seen, collisions);
            }
        }
    }

    /**
     * Adds the occurrences one public holiday excludes.
     * @param holiday       The public holiday.
     * @param eventData     The normalized event data.
     * @param geometry      The wall-day geometry of the event.
     * @param slack         Wall days around the holiday day a named event may span.
     * @param seen          The already-reported collision times.
     * @param collisions    The collision list to append to.
     */
    private collectHoliday(holiday: HolidaysHoliday, eventData: EventCollisionData, geometry: EventGeometry,
                           slack: number, seen: Set<number>, collisions: Collision[]): void {
        const holidayDay = wallDayNumber(holiday.date);
        if (holidayDay === null) {
            return;
        }

        // An occurrence starts at most `spanDays - 1` days before the holiday day,
        // plus the zone slack in either direction for a named event.
        const firstCandidate = holidayDay - (geometry.spanDays - 1) * DAY - slack * DAY;
        const lastCandidate = holidayDay + slack * DAY;

        for (let day = firstCandidate; day <= lastCandidate; day += DAY) {
            if (day < geometry.firstDay || day > geometry.lastDay) {
                continue;
            }
            const isMatchResult = this.isMatch(eventData, localMidnight(day));
            const start = wallHolder(day, geometry.clock);

            if (isMatchResult.match === true && this.overlapsHoliday(holiday, start, geometry, eventData.timezone)) {
                this.pushCollision(collisions, seen, start, holiday.name, eventData.timezone);
            }

            if (isMatchResult.break === true) {
                // The occurrence count ends at this candidate. That bounds this
                // holiday's window only: a later holiday's window reaches back
                // over earlier days, which can still be real occurrences
                // (KL09-R1, e.g. 2. Weihnachtstag behind 1. Weihnachtstag).
                break;
            }
        }
    }

    /**
     * D4: does the occurrence starting at `start` overlap the holiday's day?
     *
     * A named event compares the occurrence's own instants with the catalogue's
     * half-open country-day interval `[start, end)`, so the holiday is the
     * country's real local day (D2) and any positive overlap excludes the whole
     * occurrence. A floating or all-day occurrence has no instant: the scan
     * window already limits it to the holiday's wall day.
     * @param holiday       The public holiday.
     * @param start         The occurrence start as a wall-clock holder.
     * @param geometry      The wall-day geometry of the event.
     * @param timezone      The event zone, absent for a floating event.
     */
    private overlapsHoliday(holiday: HolidaysHoliday, start: Date, geometry: EventGeometry,
                            timezone?: string): boolean {
        if (timezone === undefined) {
            return true;
        }

        const from = instantOfWall(timezone, start);
        const to = instantOfWall(timezone, new Date(start.getTime() + geometry.duration));
        if (from.getTime() === to.getTime()) {
            return from.getTime() >= holiday.start.getTime() && from.getTime() < holiday.end.getTime();
        }
        return from.getTime() < holiday.end.getTime() && to.getTime() > holiday.start.getTime();
    }

    /**
     * Adds every user-excluded occurrence. An exclusion names a wall day and
     * excludes the occurrence covering that day, reported by its own start.
     * @param userExclusions    The dates that are excluded by the user.
     * @param eventData         The normalized event data.
     * @param geometry          The wall-day geometry of the event.
     * @param collisions        The collision list to append to.
     */
    private exclusionCollisions(userExclusions: Date[], eventData: EventCollisionData, geometry: EventGeometry,
                                collisions: Collision[]): void {
        const seen = new Set<number>(collisions.map(collision => +collision.date));

        for (const exDate of userExclusions) {
            const day = wallDayNumber(exDate);
            if (day === null || day < geometry.firstDay || day > geometry.lastDay) {
                continue;
            }

            for (let offset = 0; offset < geometry.spanDays; offset++) {
                const candidate = day - offset * DAY;
                if (candidate < geometry.firstDay) {
                    continue;
                }
                const isMatchResult = this.isMatch(eventData, localMidnight(candidate));

                if (isMatchResult.match === true) {
                    this.pushCollision(collisions, seen, wallHolder(candidate, geometry.clock),
                        this.excludedByUserReason, eventData.timezone);
                }

                if (isMatchResult.break === true) {
                    // Only this exclusion's day span ends here; the remaining
                    // exclusions are independent and may lie earlier (KL09-R1).
                    break;
                }
            }
        }
    }

    /**
     * Records one excluded occurrence in the representation its event allows.
     * @param collisions    The collision list to append to.
     * @param seen          The already-reported collision times.
     * @param start         The occurrence start as a wall-clock holder.
     * @param reason        The reason shown for the collision.
     * @param timezone      The event zone, absent for a floating event.
     */
    private pushCollision(collisions: Collision[], seen: Set<number>, start: Date, reason: string,
                          timezone?: string): void {
        const date = timezone === undefined ? start : instantOfWall(timezone, start);
        if (seen.has(+date) === false) {
            seen.add(+date);
            collisions.push(timezone === undefined ? {date: date, reason: reason}
                : {date: date, reason: reason, timezone: timezone});
        }
    }

     /**
      * Remove duplicates from array.
      * @param originalArray  array.
      * @return      trimmed array.
      */
    private removeDuplicates(originalArray: HolidaysHoliday[], objKey: keyof HolidaysHoliday): HolidaysHoliday[] {
        const trimmedArray: HolidaysHoliday[] = [];
        const values: unknown[] = [];
        let value: unknown;

        for (let i = 0; i < originalArray.length; i++) {
            value = originalArray[i][objKey];

            if (values.indexOf(value) === -1) {
                trimmedArray.push(originalArray[i]);
                values.push(value);
            }
        }

        return trimmedArray;
    }

     /**
      * Calculates amount of days between two dates.
      * @param start : date  A start date.
      * @param end : date  A ende date.
      * @return      number of days.
      */
    protected daysBetween(start: Date, end: Date): number {
        // Day distance of the previous Moment `end.diff(start, 'days')`: whole
        // days truncated towards zero, with the host DST offset difference
        // removed so a 23- or 25-hour local day still counts as one. A calendar
        // difference would not be equivalent: an overnight event (22:00 to
        // 02:00) is a single day pair here, not two. Both operands are local
        // midnights of wall days (KL09), so this is the wall-day distance.
        //
        // The result is zero-based (0 for the same day), which is what an
        // interval divisor and a COUNT ordinal need; the previous inclusive
        // `days + 1` shifted every `interval > 1` cadence by one day (KL09-R1).
        const zoneDelta = (end.getTimezoneOffset() - start.getTimezoneOffset()) * 60000;
        return Math.trunc((end.getTime() - start.getTime() - zoneDelta) / 86400000);
    }

    /**
     * Convert weekday abbreviation to iso weekday.
     * @param weekday   The abbreviation of the weekday.
     * @return          The iso weekday.
     */
    protected getIsoWeekday(weekday: string): number {
        let isoWeekday = 0;

        switch (weekday) {
            case 'MO': {
                isoWeekday = 1;
                break;
            }
            case 'TU': {
                isoWeekday = 2;
                break;
            }
            case 'WE': {
                isoWeekday = 3;
                break;
            }
            case 'TH': {
                isoWeekday = 4;
                break;
            }
            case 'FR': {
                isoWeekday = 5;
                break;
            }
            case 'SA': {
                isoWeekday = 6;
                break;
            }
            case 'SU': {
                isoWeekday = 7;
                break;
            }
        }

        return isoWeekday;
    }

    /**
     * Checks if day in week
     * @param weekdays   The String of the weekday.
     * @return          true
     * @return          false
     */
    protected isIn(weekdays: string[], date: Date): boolean {
        for (const weekday of weekdays) {
            if (this.getIsoWeekday(weekday) === getISODay(date)) {
                return true;
            }
        }

        return false;
    }
}
