/**
 * The one place the holiday catalogue is named, typed and loaded.
 *
 * KL15 centralises the two structural types that used to be copied into five
 * files, and KL16 makes the package behind them a lazily imported chunk instead
 * of part of the initial bundle. Nothing here constructs a catalogue: the
 * constructor is handed to {@link HolidayCatalogService}, which owns the
 * instances by purpose.
 *
 * Why a dynamic import instead of a static one: `date-holidays` and its
 * transitive calendar data (date-holidays-parser, caldate, moment-timezone,
 * astronomia, and the small non-Gregorian calendars) are 1.4 MB of the initial
 * payload. Every consumer of this module needs the *constructor*, never the data
 * tables at module evaluation time, so the boundary is one awaited load that
 * both the creator and the settings route resolve before their components are
 * built (see `holiday-catalogue.guard.ts`). After it resolves, every consumer
 * stays synchronous — the collision engine is called from inside the export
 * loop and must not become async to satisfy a loader.
 *
 * Failure is explicit: {@link loadHolidayCatalogue} rejects and forgets the
 * pending promise, so the next caller retries instead of inheriting a poisoned
 * cache, and {@link holidayCatalogue} throws {@link HolidayCatalogueUnavailable}
 * rather than handing out an empty catalogue that would silently drop a user's
 * holiday exclusions from an export.
 */

/** A country/state/region triple in the catalogue. */
export type HolidaysCountry = { country: string; state?: string; region?: string };

/** The shape of one catalogue entry as the collision engine reads it. */
export type HolidaysHoliday = {
  date: string;
  start: Date;
  end: Date;
  name: string;
  type: string;
  rule: string;
};

/**
 * The surface Duely uses. Declared structurally so the package's own types stay
 * out of the five call sites that only need these six methods.
 */
export interface HolidayCatalogue {
  init(country?: string, state?: string, region?: string): void;
  setLanguages(languages: string[]): void;
  getHolidays(year: number): HolidaysHoliday[];
  getCountries(): Record<string, string>;
  getStates(country: string): Record<string, string> | null;
  getRegions(country: string, state: string): Record<string, string> | null;
}

/** The catalogue's constructor, once the chunk is loaded. */
export type HolidayCatalogueConstructor = new (
  country?: string,
  state?: string,
  region?: string
) => HolidayCatalogue;

/** Thrown when a consumer asks for the catalogue before the chunk has loaded. */
export class HolidayCatalogueUnavailable extends Error {
  constructor() {
    super('The holiday catalogue has not been loaded yet.');
    this.name = 'HolidayCatalogueUnavailable';
  }
}

let loaded: HolidayCatalogueConstructor | null = null;
let pending: Promise<HolidayCatalogueConstructor> | null = null;

/**
 * Load the holiday catalogue chunk, at most once while it succeeds.
 * @return the catalogue constructor; a second call reuses the first result
 */
export function loadHolidayCatalogue(): Promise<HolidayCatalogueConstructor> {
  if (loaded !== null) {
    return Promise.resolve(loaded);
  }
  pending ??= import('date-holidays').then(module => {
    // The package is CommonJS. Depending on the bundler's interop the export can
    // arrive as `default` or as the module namespace itself, so both shapes are
    // accepted and anything else fails loudly instead of yielding `undefined`.
    const candidate = (module as unknown as { default?: unknown }).default ?? module;
    if (typeof candidate !== 'function') {
      throw new Error('date-holidays did not export a constructor');
    }
    loaded = candidate as HolidayCatalogueConstructor;
    pending = null;
    return loaded;
  }).catch(error => {
    pending = null;
    throw error;
  });
  return pending;
}

/** True once the chunk has loaded successfully. */
export function isHolidayCatalogueLoaded(): boolean {
  return loaded !== null;
}

/**
 * The loaded constructor.
 * @throws HolidayCatalogueUnavailable when the chunk has not loaded
 */
export function holidayCatalogue(): HolidayCatalogueConstructor {
  if (loaded === null) {
    throw new HolidayCatalogueUnavailable();
  }
  return loaded;
}
