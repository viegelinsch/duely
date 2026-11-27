import { CanActivateFn } from '@angular/router';

import { loadHolidayCatalogue } from './holiday-catalogue';

/**
 * Resolves the holiday catalogue chunk before a route that needs it activates.
 *
 * KL16: the two routes that build holiday dropdowns (`''` = Creator, `settings`)
 * wait here, so every component and service downstream keeps its synchronous
 * API — `HolidayCatalogService.getCountries()` and friends are called from
 * constructors and template handlers, and the collision engine is called from
 * inside the export loop.
 *
 * Failure does not block navigation. A chunk that cannot be fetched (an
 * interrupted install, a broken static host) must not make the whole app
 * unreachable: the route activates, the dropdowns stay empty, and an export
 * that needs holiday exclusions is refused with `CATALOGUE_UNAVAILABLE` instead
 * of silently writing a calendar without them. The next navigation retries,
 * because `loadHolidayCatalogue` drops a failed promise.
 */
export const holidayCatalogueGuard: CanActivateFn = async () => {
  try {
    await loadHolidayCatalogue();
  } catch (error) {
    console.error('Duely: the holiday catalogue could not be loaded.', error);
  }
  return true;
};
