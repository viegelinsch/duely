import { isSameDay } from 'date-fns';
import { RecurrencePattern } from './RecurrencePattern';
import { EventCollisionData } from '../EventCollisionData';

/**
 * The class DailyRecurrencePattern.
 */
export class DailyRecurrencePattern extends RecurrencePattern {

    /**
     * Check if a given date matches the recurrence pattern.
     *
     * @param eventData     The data of the event.
     * @param date          The date to check.
     */
    public isMatch(eventData: EventCollisionData, date: Date): {match: boolean, break: boolean} {
        if (isSameDay(date, eventData.start) === true) {
            return {match: true, break: false};
        } else {
            const diff = this.daysBetween(eventData.start, date);

            if (diff % eventData.repeating!.interval === 0) {
                if (eventData.repeating!.count !== undefined) {
                    // `diff` is zero-based, so the occurrence ordinal is
                    // diff / interval + 1 (KL09-R1).
                    if (diff / eventData.repeating!.interval + 1 > eventData.repeating!.count) {
                        return {match: false, break: true};
                    } else {
                        return {match: true, break: false};
                    }
                } else {
                    return {match: true, break: false};
                }
            } else {
                return {match: false, break: false};
            }
        }
    }
}
