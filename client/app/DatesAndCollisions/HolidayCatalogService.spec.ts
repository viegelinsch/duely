import { HolidayCatalogService } from './HolidayCatalogService';
import type { HolidaysCountry, HolidaysHoliday } from './holiday-catalogue';
import {
  HolidayCatalogueUnavailable, holidayCatalogue, isHolidayCatalogueLoaded, loadHolidayCatalogue
} from './holiday-catalogue';

/**
 * A service whose load never happened.
 *
 * Both sides of the KL16 boundary are covered below: this class models the
 * missing chunk, the second group resolves the real chunk. The missing side is
 * modelled through the protected seam rather than the module's own state,
 * because the spec harness shares that state between spec files — an "is it
 * still unloaded?" assertion would depend on which other spec file ran first.
 */
class MissingCatalogue extends HolidayCatalogService {
  protected override catalogue(): null {
    return null;
  }
}

describe('HolidayCatalogService when the catalogue chunk is missing', () => {
  it('throws instead of silently exporting a calendar without holiday exclusions', () => {
    const service = new MissingCatalogue();
    expect(() => service.getPublicHolidays([{country: 'de'}], 'de', 2032)).toThrow(HolidayCatalogueUnavailable);
  });

  it('hands out empty dropdown metadata rather than a broken form', () => {
    const service = new MissingCatalogue();
    expect(service.getCountries()).toEqual({});
    expect(service.getStates('de')).toBeNull();
    expect(service.getRegions('de', 'by')).toBeNull();
  });
});

describe('HolidayCatalogService once the catalogue chunk has loaded', () => {
  const locations: HolidaysCountry[] = [
    {country: 'de', state: 'ni'},
    {country: 'de', state: 'by', region: 'a'}
  ];

  beforeAll(async () => { await loadHolidayCatalogue(); });

  it('loads once and resolves every caller to the same constructor', async () => {
    const first = await loadHolidayCatalogue();
    expect(typeof first).toBe('function');
    expect(await loadHolidayCatalogue()).toBe(first);
    expect(holidayCatalogue()).toBe(first);
    expect(isHolidayCatalogueLoaded()).toBe(true);
  });

  it('produces the per-location filtered sequence the inline loop produced', () => {
    const reference = new (holidayCatalogue())();
    const expected: HolidaysHoliday[] = [];
    for (const location of locations) {
      reference.init(location.country, location.state, location.region);
      reference.setLanguages(['de']);
      expected.push(...reference.getHolidays(2032).filter(holiday => holiday.type === 'public'));
    }
    expect(expected.length).toBeGreaterThan(0);
    expect(new HolidayCatalogService().getPublicHolidays(locations, 'de', 2032)).toEqual(expected);
  });

  it('does not leak location, language or year state between calls', () => {
    const service = new HolidayCatalogService();
    const first = service.getPublicHolidays(locations, 'de', 2032);
    service.getPublicHolidays([{country: 'us', state: 'ca'}], 'en', 2033);
    service.getPublicHolidays([{country: 'fr'}], 'fr', 2031);
    expect(service.getPublicHolidays(locations, 'de', 2032)).toEqual(first);
    // The narrower query must not inherit Bavaria's municipality from the call before it.
    const single = service.getPublicHolidays([{country: 'de', state: 'ni'}], 'de', 2032);
    expect(single.map(holiday => holiday.name)).toContain('Neujahr');
    expect(single.map(holiday => holiday.name)).not.toContain('Augsburger Friedensfest');
  });

  it('computes per call instead of caching a result', () => {
    const service = new HolidayCatalogService();
    const first = service.getPublicHolidays(locations, 'de', 2032);
    const second = service.getPublicHolidays(locations, 'de', 2032);
    expect(second).toEqual(first);
    expect(second).not.toBe(first);
  });

  it('never lets the collision path initialise the dropdown catalogue', () => {
    const service = new HolidayCatalogService();
    const countries = service.getCountries();
    const states = service.getStates('de');
    expect(Object.keys(countries).length).toBeGreaterThan(100);
    // The package publishes upper-case state/region codes; the map is the same
    // one the dropdown renders, so the fixture asserts the real spelling.
    expect(states).toHaveProperty('BY');
    service.getPublicHolidays([{country: 'jp'}], 'en', 2032);
    expect(service.getCountries()).toEqual(countries);
    expect(service.getStates('de')).toEqual(states);
    expect(service.getRegions('de', 'BY')).toHaveProperty('A');
  });

  it('gives the dropdown path the same catalogue the collision path uses', () => {
    const service = new HolidayCatalogService();
    expect(service.getPublicHolidays([{country: 'de', state: 'by', region: 'a'}], 'de', 2032)
      .map(holiday => holiday.name)).toContain('Augsburger Friedensfest');
    expect(service.getRegions('de', 'BY')).toHaveProperty('A');
  });
});
