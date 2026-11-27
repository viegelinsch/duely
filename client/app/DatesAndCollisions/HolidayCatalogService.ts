import { Injectable } from '@angular/core';

import type { HolidayCatalogue, HolidayCatalogueConstructor, HolidaysCountry, HolidaysHoliday } from './holiday-catalogue';
import { HolidayCatalogueUnavailable, holidayCatalogue, isHolidayCatalogueLoaded } from './holiday-catalogue';

/**
 * Shared owner of the `date-holidays` catalogue: one instance per purpose.
 *
 * HISTORY, kept because the register records it: task #63 extracted the
 * construction site that lived inline in `RecurrencePattern.getCollisions()`
 * into this service. That was a **single-site extraction, NOT a deduplication** —
 * `CollisionDetector.ts` has never constructed a holiday catalogue (git-proven),
 * so there was no second copy to merge, and the five-way duplicated
 * `HolidaysCountry` alias was the real duplication in those files.
 *
 * KL15 is the first change that actually consolidates construction sites: the
 * settings form and the recurrence form each used to call `new Holidays()` for
 * their dropdown metadata, so three sites existed. Both now ask this service.
 *
 * WHY TWO INSTANCES AND NOT ONE: `date-holidays` instances are **stateful**.
 * The collision path calls `init()` and `setLanguages()` inside nested loops,
 * while the dropdown path calls `getCountries()`/`getStates()`/`getRegions()`
 * and never initialises anything. Sharing one object would create a
 * cross-contamination channel that does not exist today — (h.1) named
 * "separate internal instances per purpose" as the design that would change
 * that decision, and that is what this class does. Neither instance is exposed.
 *
 * The catalogue is a lazily loaded chunk (KL16), so no instance exists until the
 * route guard has resolved it. Metadata calls return empty maps while it is
 * missing — a dropdown with no options is recoverable — while
 * `getPublicHolidays()` throws `HolidayCatalogueUnavailable`, because returning
 * no holidays there would silently export the very occurrences the user asked
 * to exclude.
 *
 * BEHAVIOUR PRESERVATION (locked decision 9): there is still **no caching, no
 * memoisation, no reordering and no batching** of years or locations. The exact
 * per-location, per-year `init(country, state, region)` -> `setLanguages([language])`
 * -> `getHolidays(year)` sequence and the single reused collision instance (one
 * per `getCollisions()` call, created by the caller) are unchanged.
 */
@Injectable({ providedIn: 'root' })
export class HolidayCatalogService {
  /** The collision-path catalogue; initialised per location, one per service instance. */
  private collisionCatalogue?: HolidayCatalogue;
  /** The dropdown catalogue; never initialised, so it stays location-neutral. */
  private metadataCatalogue?: HolidayCatalogue;

  private get collision(): HolidayCatalogue {
    const Catalogue = this.catalogue();
    if (Catalogue === null) {
      throw new HolidayCatalogueUnavailable();
    }
    return this.collisionCatalogue ??= new Catalogue();
  }

  private get metadata(): HolidayCatalogue | null {
    const Catalogue = this.catalogue();
    return Catalogue === null ? null : this.metadataCatalogue ??= new Catalogue();
  }

  /**
   * The catalogue constructor, or `null` while the chunk has not loaded.
   *
   * This is the whole load boundary in one place. It is `protected` so a spec
   * can model a load that never happened without depending on module state that
   * the test harness shares between spec files.
   */
  protected catalogue(): HolidayCatalogueConstructor | null {
    return isHolidayCatalogueLoaded() ? holidayCatalogue() : null;
  }

  /**
   * Retrieve the public holidays of one year across all given locations, in the exact order
   * the pre-extraction inline loop produced them (per location, filtered to `type === 'public'`).
   * Multi-location sorting and duplicate removal remain the caller's responsibility, unchanged.
   * @param locations  The locations to be considered when checking for public holidays.
   * @param language   The language used to localise public-holiday names.
   * @param year       The year to retrieve.
   * @return           The public holidays of that year across all locations.
   * @throws HolidayCatalogueUnavailable when the catalogue chunk has not loaded.
   */
  public getPublicHolidays(locations: HolidaysCountry[], language: string, year: number): HolidaysHoliday[] {
    const hd = this.collision;
    const holidays: HolidaysHoliday[] = [];

    for (const location of locations) {
      hd.init(location.country, location.state, location.region);
      hd.setLanguages([language]);
      const holidaysOfYear: HolidaysHoliday[] = hd.getHolidays(year);

      for (const hol of holidaysOfYear) {
        if (hol.type === 'public') {
          holidays.push(hol);
        }
      }
    }

    return holidays;
  }

  /**
   * All countries the catalogue knows, as the dropdown expects them.
   * @return country code to name; empty while the catalogue chunk is missing.
   */
  public getCountries(): Record<string, string> {
    return this.metadata?.getCountries() ?? {};
  }

  /**
   * The states of one country, if it has any.
   * @param country the country code
   * @return state code to name, or `null` when the country has no states
   */
  public getStates(country: string): Record<string, string> | null {
    return this.metadata?.getStates(country) ?? null;
  }

  /**
   * The regions of one country/state pair, if it has any.
   * @param country the country code
   * @param state   the state code
   * @return region code to name, or `null` when there are no regions
   */
  public getRegions(country: string, state: string): Record<string, string> | null {
    return this.metadata?.getRegions(country, state) ?? null;
  }
}
