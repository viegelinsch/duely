import { format, isValid, parse } from 'date-fns';
import { TZDate, tz } from '@date-fns/tz';

/**
 * Date-model boundary shared by the appointment forms, the calendar service and
 * the collision patterns.
 *
 * Duely keeps a wall clock, not an instant: `Appointment.start`/`end` are native
 * `Date`s whose **UTC fields** carry the date and time the user picked (the
 * model boundary adopted in the I3/D2 work). A native instant still had to be
 * chosen for storage and for ical-generator, and this module is the single place
 * that converts between the two views.
 *
 * `@date-fns/tz` supplies the explicit UTC context, so every wall-clock format
 * or field replacement is a zoned computation instead of a chain of mutable
 * `setUTC*` calls. Picker days stay host-local because a `MatDatepicker` works
 * in the host calendar. Collision and exclusion days are no longer host-local
 * (KL09): a named event resolves them in its own zone with `instantOfWall`, a
 * floating or all-day event keeps a wall holder or a DATE label.
 */

/** Explicit UTC context for wall-clock reads and writes. */
const utcWallClock = tz('UTC');

const DAY = 86400000;

/** Wall-clock text that reproduces a model value exactly, fold resolution included. */
const EXACT_WALL_TEXT = "yyyy-MM-dd'T'HH:mm:ss.SSS";

/** The wall-clock text of a model value, for example `2032-04-03` or `22:00`. */
export function formatWallDate(date: Date, pattern = 'yyyy-MM-dd'): string {
  return format(date, pattern, {in: utcWallClock});
}

/** A model value from calendar and wall-clock components. */
export function wallDateFromParts(year: number, monthIndex: number, day: number,
                                   hours = 0, minutes = 0, seconds = 0, milliseconds = 0): Date {
  return new Date(Date.UTC(year, monthIndex, day, hours, minutes, seconds, milliseconds));
}

/** Replaces the wall-clock date, keeping the wall-clock time (immutable). */
export function withWallDay(date: Date, year: number, monthIndex: number, day: number): Date {
  return wallDateFromParts(year, monthIndex, day, date.getUTCHours(), date.getUTCMinutes(),
    date.getUTCSeconds(), date.getUTCMilliseconds());
}

/** Replaces the wall-clock time, keeping the wall-clock date and sub-minute fields. */
export function withWallTime(date: Date, hours: number, minutes: number): Date {
  return wallDateFromParts(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), hours, minutes,
    date.getUTCSeconds(), date.getUTCMilliseconds());
}

/** Adds wall-clock hours; a UTC-offset-free step, so no host DST shift applies. */
export function addWallHours(date: Date, hours: number): Date {
  return new Date(date.getTime() + hours * 3600000);
}

/** Day number (milliseconds at UTC midnight) of a Date or date-only string. */
export function wallDayNumber(value: Date | string | undefined | null): number | null {
  if (value === undefined || value === null) {
    return null;
  }
  if (typeof value === 'string') {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
    return match === null ? null : Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  }
  return isValid(value) ? Date.UTC(value.getUTCFullYear(), value.getUTCMonth(), value.getUTCDate()) : null;
}

/** Day number of a Material datepicker value, without a timezone shift. */
export function wallDayNumberFromPicker(value: Date): number {
  return Date.UTC(value.getFullYear(), value.getMonth(), value.getDate());
}

/** The local-midnight picker value for a day number. */
export function pickerDayFromWallDay(day: number): Date {
  const utc = new Date(day);
  return new Date(utc.getUTCFullYear(), utc.getUTCMonth(), utc.getUTCDate());
}

/**
 * The local-midnight picker value for a model value's wall day.
 *
 * A `MatDatepicker` works in the host calendar, so it must receive a local
 * midnight. Handing it the model value directly would shift the visible day for
 * every host west of UTC.
 */
export function pickerDayFromModel(value: Date): Date {
  return new Date(value.getUTCFullYear(), value.getUTCMonth(), value.getUTCDate());
}

/**
 * The local-midnight picker value for a saved date-only setting, or `null` when
 * the setting is missing/unparseable. Saved `YYYY-MM-DD` strings hydrate the
 * same calendar day in every timezone.
 */
export function pickerDayFromWallValue(value: Date | string | undefined | null): Date | null {
  const day = wallDayNumber(value);
  return day === null ? null : pickerDayFromWallDay(day);
}

/** Parses an `HH:mm` control value; `null` when it is not a valid wall time. */
export function parseWallTime(value: string): {hours: number; minutes: number} | null {
  const parsed = parse(value, 'HH:mm', new Date(2000, 0, 1));
  return isValid(parsed) ? {hours: parsed.getHours(), minutes: parsed.getMinutes()} : null;
}

/** Duely's historical guard against impossible control values. */
export function clampWallHour(hour: number): number {
  return hour >= 24 ? 23 : hour;
}

/** Duely's historical guard against impossible control values. */
export function clampWallMinute(minute: number): number {
  return minute >= 60 ? 59 : minute;
}

/** The wall-clock reading `timezone` shows at `instant`. */
function zoneReading(timezone: string, instant: Date): string {
  return format(instant, EXACT_WALL_TEXT, {in: tz(timezone)});
}

/**
 * The instant at which `timezone` shows the wall clock carried by `wall`.
 *
 * `new TZDate(...fields, zone)` is not usable for this: it resolves an
 * ambiguous wall time (the repeated hour of a DST fold) from the *host* zone, so
 * the same model value produced a different instant on a Berlin host than on a
 * UTC host (KL09 probe-tz, 2032-10-31 02:30 Berlin). Only zone reads enter this
 * mapping:
 *
 * - the offsets one day before and one day after the wall reading give the two
 *   instants a transition can produce;
 * - a candidate that reproduces the wall reading exactly wins, the earlier one
 *   first, so a fold resolves to its first occurrence;
 * - when neither does, the wall time does not exist (a spring-forward gap) and
 *   the first candidate is the forward mapping onto the first existing instant
 *   (`02:30` becomes `03:30`).
 */
export function instantOfWall(timezone: string, wall: Date): Date {
  const naive = wall.getTime();
  const offsetBefore = new TZDate(naive - DAY, timezone).getTimezoneOffset();
  const offsetAfter = new TZDate(naive + DAY, timezone).getTimezoneOffset();
  const first = new Date(naive + offsetBefore * 60000);
  const target = format(wall, EXACT_WALL_TEXT, {in: utcWallClock});
  if (zoneReading(timezone, first) === target) {
    return first;
  }
  const second = new Date(naive + offsetAfter * 60000);
  return zoneReading(timezone, second) === target ? second : first;
}

/** `YYYYMMDDTHHMMSS` of `instant` as `timezone` reads it, for iCalendar values. */
export function zoneWallDateTimeText(timezone: string, instant: Date): string {
  return format(instant, "yyyyMMdd'T'HHmmss", {in: tz(timezone)});
}

/**
 * Calendar-day text of a collision, read in the context the collision was
 * recorded in: the event zone for a real instant, the wall clock otherwise.
 */
export function formatZoneDate(value: Date, timezone?: string, pattern = 'MMM dd yyyy'): string {
  return format(value, pattern, {in: timezone === undefined ? utcWallClock : tz(timezone)});
}
