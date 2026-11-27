/**
 * Typed shape of the event data consumed by the collision-detection system.
 *
 * At runtime this object is produced by ical-generator's `ICalEvent.toJSON()`,
 * whose declared return type (`ICalEventJSONData`) serialises dates as ISO
 * strings.  The collision code, however, accesses `.getHours()` / `.getMinutes()`
 * on `start` and reads it through `date-fns` (which requires a `Date`), so the
 * values that actually flow are `Date` instances.  This interface models the
 * *runtime* shape the collision algorithm depends on, replacing the previous
 * blanket `any`.
 */

/** The `repeating` block inside an iCal event JSON payload. */
export interface RepeatingCollisionData {
  freq: string;
  interval: number;
  count?: number;
  until?: Date;
  byDay?: string[];
  byMonth?: number[];
  byMonthDay?: number[];
  bySetPos?: number;
  exclude?: Date[];
}

/** Top-level event data passed to {@link CollisionDetector.getCollisions}. */
export interface EventCollisionData {
  start: Date;
  end: Date;
  repeating: RepeatingCollisionData | null;
  /**
   * The event's IANA zone, or `undefined` for a floating event.
   *
   * It decides the representation of every collision (KL09, D2/D4): a named
   * event gets the real instant of the excluded occurrence in this zone, a
   * floating event keeps a wall-clock holder and an all-day event a DATE label.
   */
  timezone?: string;
  /**
   * The model's all-day flag. Its start and end are DATE labels, and the end is
   * already exclusive (D6), so the covered days are `[start, end)`.
   */
  allDay?: boolean;
}
