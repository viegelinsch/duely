/**
 * This file contains a service, which handles multiple appointments.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { DEFAULT_CALENDAR_NAME, DEFAULT_CALENDAR_PROD_ID, StorageService } from '../storage/storage.service';
import { CollisionDetector, Collision } from '../DatesAndCollisions/CollisionDetector';
import { EventCollisionData } from '../DatesAndCollisions/EventCollisionData';

import ical, { ICalCalendar, ICalEvent, ICalEventData, ICalAlarmData, ICalRepeatingOptions } from 'ical-generator';
import type { Appointment } from './appointment';
import type { AlarmData } from './alarmData';
import { alarmTrigger } from './alarm-trigger';
import { addWallHours, formatWallDate, wallDateFromParts, zoneWallDateTimeText } from '../shared/wall-clock';
import { DEFAULT_EVENT_TIMEZONE, ExportBlockedError, ExportPlan, PreparedEvent, prepareExport } from './export-plan';
import { exportTables, ZoneTable } from './zone-table';
import type { HolidaysCountry } from '../DatesAndCollisions/holiday-catalogue';

/**
 * ical-generator 11 writes an absolute VALARM trigger as UTC digits but omits
 * the mandatory `Z` as soon as the surrounding event carries a TZID. Probes of
 * the retained snapshot (\.git/duely-batch-20261127/kl10-b1/probe-trigger-*.mjs)
 * show `TRIGGER;VALUE=DATE-TIME:20320405T084500Z` for a floating event and
 * `...T084500` for the same instant in a named zone; the emitted digits are the
 * UTC instant either way. RFC 5545 §3.8.6.3 requires an absolute DATE-TIME
 * trigger to be UTC, so the `Z` is restored on that single line shape. No other
 * line is rewritten.
 */
function absoluteAlarmTriggers(text: string): string {
  return text.replace(/(^|\r?\n)TRIGGER;VALUE=DATE-TIME:(\d{8}T\d{6})(?!Z)/g,
    '$1TRIGGER;VALUE=DATE-TIME:$2Z');
}

/** `YYYYMMDD` wall text of a model value. */
function wallDayText(value: Date): string {
  const pad = (component: number, width: number): string => String(component).padStart(width, '0');
  return pad(value.getUTCFullYear(), 4) + pad(value.getUTCMonth() + 1, 2) + pad(value.getUTCDate(), 2);
}

/** `YYYYMMDDTHHMMSS` wall text of a model value. */
function wallDateTimeText(value: Date): string {
  const pad = (component: number): string => String(component).padStart(2, '0');
  return wallDayText(value) + 'T' + pad(value.getUTCHours()) + pad(value.getUTCMinutes())
    + pad(value.getUTCSeconds());
}

/**
 * Replaces the date values of one property line, keeping its parameters.
 *
 * Every replacement has the same length as the value it replaces, so folding
 * positions and byte lengths stay exactly as the generator wrote them.
 */
function replaceDateValues(line: string, values: readonly string[]): string {
  const colon = line.indexOf(':');
  if (colon < 0) {
    return line;
  }
  let index = 0;
  const body = line.slice(colon + 1).replace(/\d{8}(T\d{6})?/g, match => {
    const next = values[index++];
    return next !== undefined && next.length === match.length ? next : match;
  });
  return line.slice(0, colon + 1) + body;
}

/**
 * Restores Duely's wall-clock digits on the properties ical-generator formats
 * from the host calendar.
 *
 * Duely stores the picked wall components in the UTC fields of `Date`
 * (shared/wall-clock.ts), but generator 11 formats every value that carries a
 * zone from the *local* fields (probe: a 09:00 wall start exported as
 * `...T100000` on a Berlin host and `...T010000` on a Los Angeles host, while a
 * zone-free floating event stayed `...T090000`). The values handed to the
 * generator stay untouched, so its own JSON view and the collision input are
 * unchanged; only the emitted digits are re-read from the wall components. On a
 * UTC host every replacement is byte-for-byte identical.
 *
 * The wall components of every block are read back from the calendar's own
 * events, so an event the service did not create (an injected or pre-populated
 * calendar) is restored exactly like the ones the plan produced.
 */
function restoreWallClock(calendar: ICalCalendar): string {
  const text = calendar.toString();
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const lines = text.split(eol);
  const events = calendar.events();
  const output: string[] = [];
  let block = -1;
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    if (line === 'BEGIN:VEVENT') {
      block++;
      output.push(line);
      continue;
    }
    if (block < 0 || !/^(DTSTART|DTEND|EXDATE|TRIGGER|RRULE)/.test(line)) {
      output.push(line);
      continue;
    }
    // A long EXDATE list is folded; rewrite the logical line and hand the
    // result back in the original fold segments.
    const segments = [line];
    while (index + 1 < lines.length && /^[ \t]/.test(lines[index + 1])) {
      segments.push(lines[index + 1].slice(1));
      index++;
    }
    const logical = segments.join('');
    const rewritten = rewriteEventLine(logical, calendar, events[block]);
    if (rewritten === logical) {
      // `segments` had their continuation space stripped for the rewrite, so it
      // has to be restored: a folded line without it is no longer a fold.
      output.push(line, ...segments.slice(1).map(segment => ' ' + segment));
      continue;
    }
    if (rewritten.length !== logical.length) {
      output.push(rewritten);
      continue;
    }
    let offset = 0;
    segments.forEach((segment, position) => {
      const part = rewritten.slice(offset, offset + segment.length);
      offset += segment.length;
      output.push(position === 0 ? part : ' ' + part);
    });
  }
  return output.join(eol);
}

/**
 * RFC 5545 §3.3.10 requires UNTIL to carry the same value type as DTSTART.
 *
 * An all-day series has a DATE DTSTART, and the plan hands the generator the
 * model's inclusive day label, but generator 11 writes the last included day as
 * a midnight DATE-TIME: `UNTIL=20320229T000000Z` for a named series and
 * `UNTIL=20320229T000000` for a floating one (measured). Dropping that midnight
 * keeps the same last included day and makes the value a DATE. Only this exact
 * generated shape is rewritten; a COUNT series has no UNTIL and is untouched.
 */
function dateValuedUntil(line: string): string {
  return line.replace(/UNTIL=(\d{8})T000000Z?/g, 'UNTIL=$1');
}

/** One property line of one event, in Duely's wall clock. */
function rewriteEventLine(line: string, calendar: ICalCalendar, event: ICalEvent | undefined): string {
  if (event === undefined) {
    return line;
  }
  const allDay = event.allDay();
  // Before the zone checks: a floating all-day series has no zone either.
  if (line.startsWith('RRULE')) {
    return allDay ? dateValuedUntil(line) : line;
  }
  // The generator falls back to the calendar-level zone when the event has none.
  const zone = event.timezone() ?? calendar.timezone();
  if (zone === null) {
    // A zone-free value already takes the generator's UTC branch.
    return line;
  }
  const start = asDate(event.start());
  const storedEnd = event.end();
  const end = storedEnd === null || storedEnd === undefined ? null : asDate(storedEnd);
  if (line.startsWith('DTSTART')) {
    return replaceDateValues(line, [allDay ? wallDayText(start) : wallDateTimeText(start)]);
  }
  if (line.startsWith('DTEND')) {
    if (end === null) {
      return line;
    }
    return replaceDateValues(line, [allDay ? wallDayText(end) : wallDateTimeText(end)]);
  }
  if (line.startsWith('EXDATE')) {
    // An all-day list is written from the calendar-level zone, a timed one from
    // the event zone.
    if (allDay && calendar.timezone() === null) {
      return line;
    }
    const exclude = repeatingOf(event)?.exclude ?? [];
    const values = Array.isArray(exclude) ? exclude : [exclude];
    // A named timed collision is a real instant (KL09), so its digits are that
    // instant read in the event zone; an all-day collision is a DATE label.
    return replaceDateValues(line, values.map(value => allDay
      ? wallDayText(asDate(value)) : zoneWallDateTimeText(zone, asDate(value))));
  }
  const digits = event.alarms().flatMap(alarm => {
    const trigger = alarm.trigger();
    return trigger instanceof Date ? [wallDateTimeText(trigger)] : [];
  });
  return replaceDateValues(line, digits);
}

/** The repeating options of an event, or `null` for a plain text rule. */
function repeatingOf(event: ICalEvent): ICalRepeatingOptions | null {
  const repeating = event.repeating() as unknown;
  return repeating !== null && typeof repeating === 'object'
    ? repeating as ICalRepeatingOptions : null;
}

/** The instant behind a generated date value. */
function asDate(value: unknown): Date {
  return value instanceof Date ? value : new Date(String(value));
}

/**
 * The exported product metadata with blank values resolved (KL23).
 *
 * Settings refuses to save a blank Name or Product ID, but a stored blob can
 * still carry one: it may have been written before that validation existed, or
 * by hand. ical-generator would then substitute its own
 * `//sebbo.net//ical-generator//EN` PRODID, so this boundary falls back to
 * Duely's own defaults. The URL is optional; a blank one omits the property
 * instead of emitting an empty line. Visible values are trimmed, nothing else
 * is rewritten.
 */
function calendarMetadata(settings: StorageService['settings']):
    {name: string; prodId: string; url?: string} {
  const url = settings.calendarUrl.trim();
  return {
    name: settings.calendarName.trim() || DEFAULT_CALENDAR_NAME,
    prodId: settings.calendarProdId.trim() || DEFAULT_CALENDAR_PROD_ID,
    ...(url === '' ? {} : {url})
  };
}

/**
 * This Service holds and grants access onto multiple appointments.
 */
@Injectable()
export class AppointmentsService {
  public events: Appointment[] = [];
  private collisions: Collision[] = new Array<Collision>();

/**
 * contructor initializes Storage
 */
  constructor(private StorageService: StorageService, private translate: TranslateService) {
  }

/**
 * gets the appointment data and returns it as array
 */
  public getAppointments(): Promise<Appointment[]> {
    return Promise.resolve(this.events);
  }

/**
 * gets appointment data and returns a default appointment
 */
  public addAppointment(appointment: Appointment | null): void {
    if (appointment != null) {
      this.events.push(appointment);
    } else {
      this.events.push(this.defaultAppointment());
    }
  }
/**
 * gets the appointment data and removes it
 */
  public removeAppointment(appointment: Appointment): void {
    const index = this.events.indexOf(appointment);
    if (index > -1) {
      this.events.splice(index, 1);
    }
  }
/**
 * initializes the data for the output of the data
 *
 * The calendar deliberately carries no default timezone *name*. ical-generator
 * drops the `Z` from DTSTAMP and writes UNTIL as a local-looking value whenever
 * the calendar has one, which RFC 5545 §3.8.7.2 and §3.8.5.3 reject. It carries
 * a VTIMEZONE generator instead (KL11): every event TZID is published as a
 * finite table (creator/zone-table.ts) built from the same runtime zone data
 * that resolved the wall times, so a consumer resolves those digits with the
 * observances the export measured instead of a table of its own. `name` stays
 * null, so DTSTAMP and UNTIL keep their UTC form. The selected zone is still
 * advertised as X-WR-TIMEZONE and each event keeps its own TZID.
 *
 * KL15 restored `private`: the one spec that spied on this method now asserts
 * the same header through storage configuration and `getICalString()`.
 */
  private initializeCalendar(tables?: ReadonlyMap<string, ZoneTable>): ICalCalendar {
    const metadata = calendarMetadata(this.StorageService.settings);
    const calendar = ical({
      name: metadata.name,
      prodId: metadata.prodId,
      url: metadata.url,
      timezone: tables === undefined || tables.size === 0 ? undefined : {
        name: null,
        generator: (zone: string): string | null => tables.get(zone)?.vtimezone ?? null
      }
    });
    const timeZone = this.StorageService.settings.timeZone;
    if (timeZone && timeZone !== 'floating') {
      calendar.x([{key: 'X-WR-TIMEZONE', value: timeZone}]);
    }
    return calendar;
  }
/**
 * Validates every appointment against the accepted export contracts.
 *
 * The creator uses this before `saveText` so a blocked export never downloads a
 * partial calendar and never reaches the storage boundary.
 */
  public prepareExport(): ExportPlan {
    return prepareExport(this.events);
  }
/**
 * gets the data from the events , returns an ICal-String
 *
 * Throws {@link ExportBlockedError} instead of emitting a calendar the plan
 * cannot certify; the app never writes a partial file.
 */
  public getICalString(): string {
    const plan = this.prepareExport();
    if (!plan.ok) {
      throw new ExportBlockedError(plan.issues);
    }
    // Built before the calendar so a table that cannot cover its own values
    // refuses the export instead of publishing a calendar it cannot certify.
    const calendar = this.initializeCalendar(exportTables(plan.prepared));

    for (const prepared of plan.prepared) {
      this.addEventToCalendar(calendar, prepared.appointment, prepared);
    }

    return absoluteAlarmTriggers(restoreWallClock(calendar));
  }
/**
 * creats the format for the an appointment in the formular , returns the format
 */
  defaultAppointment(): Appointment {
    // Default start: the next full hour of the *host* wall clock, stored in the
    // UTC fields of the model value (see shared/wall-clock.ts).
    const now = new Date();
    const start = wallDateFromParts(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours());
    const end = addWallHours(start, 1);
    const app = <Appointment>{
      summary: '',
      start: start,
      end: end,
      description: '',
      status: 'confirmed',
      // The event timezone is a required choice; a new appointment has none, so
      // the mandatory default applies instead of an implicit floating event.
      timezone: DEFAULT_EVENT_TIMEZONE,
      recurringSettings: {
        frequency: 'NEVER',
        interval: 1,
        ends: 'NEVER',
        monday: false,
        tuesday: false,
        wednesday: false,
        thursday: false,
        friday: false,
        saturday: false,
        sunday: false,
        repByMonthly: 'MONTH',
        repByYearly: 'DAYMONTHYEAR',
        count: 1,
        untilDate: formatWallDate(now),
        exclusions: [],
      },
      valid: [false, true, true, true]
    };
    return app;
  }
/**
 * Validates one appointment and fails closed when it cannot be exported.
 */
  private prepareEvent(event: Appointment): PreparedEvent {
    const plan = prepareExport([event]);
    if (!plan.ok) {
      throw new ExportBlockedError(plan.issues);
    }
    return plan.prepared[0];
  }
/**
 * The collision input of one appointment.
 *
 * KL09: the detector works in wall/zone space. The event zone travels with the
 * event so a named timed event can report an excluded occurrence as a real
 * instant. A floating event has no zone and an all-day event no instant (D6),
 * so both keep a wall holder or a DATE label and send no zone either — sending
 * one turned an all-day label into an instant and shifted its EXDATE back a day
 * (KL09-R1). The export cutoff is handed over as a date-only holder, which is
 * the wall day the detector scans through.
 */
  private collisionData(prepared: PreparedEvent): EventCollisionData {
    const {appointment, recurrence, untilLabel, timezone, allDay, floating} = prepared;
    return {
      start: new Date(appointment.start),
      end: new Date(appointment.end ?? appointment.start),
      timezone: floating || allDay ? undefined : timezone,
      allDay: allDay,
      repeating: recurrence === undefined ? null : {
        freq: recurrence.freq,
        interval: recurrence.interval,
        count: recurrence.count,
        until: untilLabel === undefined
          ? undefined
          : wallDateFromParts(Number(untilLabel.slice(0, 4)), Number(untilLabel.slice(5, 7)) - 1,
              Number(untilLabel.slice(8, 10))),
        byDay: recurrence.byDay === undefined ? undefined : [...recurrence.byDay],
        byMonth: recurrence.byMonth === undefined ? undefined : [...recurrence.byMonth],
        byMonthDay: recurrence.byMonthDay === undefined ? undefined : [...recurrence.byMonthDay],
        bySetPos: recurrence.bySetPos,
        exclude: undefined
      }
    };
  }
/**
 * gets the data from the events , returns an ICal-String
 */
  public addEventToCalendar(calendar: ICalCalendar, event: Appointment, prepared?: PreparedEvent): void {
    // Guard clause: recurringSettings is required for this function
    if (!event.recurringSettings) {
      console.warn('addEventToCalendar called without recurringSettings');
      return;
    }
    const validated = prepared ?? this.prepareEvent(event);

    const start = new Date(event.start);
    const end = new Date(event.end ?? event.start);

    // Duely stores 'floating' as its sentinel for "no timezone" (see
    // defaultAppointment and the advanced settings form). ical-generator 8+
    // treats every string as a TZID and would emit DTSTART;TZID=floating, so the
    // sentinel maps onto the library's explicit floating flag instead.
    const data: Record<string, unknown> = {
      start,
      end,
      stamp: new Date(),
      summary: event.summary,
      location: event.location,
      description: event.description,
      allDay: event.allDay,
      status: event.status,
      timezone: validated.floating ? undefined : validated.timezone,
      floating: validated.floating ? true : undefined
    };
    if (validated.recurrence !== undefined) {
      // `until` is already the inclusive final-day cutoff prepared by the export
      // plan: a real instant for a named event, a wall holder for floating and a
      // DATE label for all-day events.
      data['repeating'] = {...validated.recurrence, until: validated.until};
    }
    const created = calendar.createEvent(data as unknown as ICalEventData);

    // get exclusion data
    const exclusionDates: Date[] = [];
    const holidayCountries: HolidaysCountry[] = [];
    for (const exclusion of event.recurringSettings.exclusions) {
      if (exclusion.type === 'date') {
        exclusionDates.push(new Date(exclusion.date!));
      } else if (exclusion.type === 'holidays') {
        holidayCountries.push({
          country: exclusion.holiday_countries ?? '',
          state: exclusion.holiday_states,
          region: exclusion.holiday_regions
        });
      }
    }
    this.collisions = [];

    // write collisions to excluded dates
    const eventData = this.collisionData(validated);
    if (eventData.repeating != null && validated.recurrence !== undefined) {
      const collisionDetector = new CollisionDetector(holidayCountries, exclusionDates,
        this.StorageService.settings.language, this.translate.instant('EXCLUDED BY USER') as string);
      const cols: Collision[] = collisionDetector.getCollisions(eventData);

      this.collisions = this.collisions.concat(cols);
      const exDates = cols.map(col => col.date);

      // v11 emits an empty, malformed `EXDATE:` line when the exclusion set is
      // empty, so only write back when the detector actually found collisions.
      if (exDates.length > 0) {
        created.repeating({...validated.recurrence, until: validated.until, exclude: exDates} as unknown as ICalRepeatingOptions);
      }
    }

    // add alarm to all events
    event.alarms?.forEach((val: AlarmData) => {
      if ((val.repeat ?? 0) > 1) {
        created.createAlarm({
          type: val.type,
          trigger: alarmTrigger(start, val),
          // v11 requires the RFC 5545 repeat pair as an object; the flat
          // `repeat`/`interval` numbers of v7 are rejected at runtime.
          repeat: {times: val.repeat!, interval: val.interval! > 0 ? (val.interval! * 60) : 1},
          description: val.description,
        } as unknown as ICalAlarmData);
      } else {
        created.createAlarm({
          type: val.type,
          trigger: alarmTrigger(start, val),
          description: val.description,
        } as unknown as ICalAlarmData);
      }
    });
  }
  /**
   * gets the collision array
   *  @returns collision
   */
  public getCollisions(): Collision[] {
    return this.collisions;
  }
}
