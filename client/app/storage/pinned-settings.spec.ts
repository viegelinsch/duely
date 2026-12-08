/**
 * T16: the published deployment map is validated once and never throws.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { fetchPinnedSettings, readPinnedSettings } from './pinned-settings';

describe('readPinnedSettings', () => {
  it('keeps every known field and trims its value', () => {
    expect(readPinnedSettings({
      calendarName: '  Pinned calendar  ',
      calendarProdId: '//Pinned//EN',
      calendarUrl: 'https://pinned.example.test',
      timeZone: 'Europe/Berlin',
      country: 'DE',
      state: 'BY',
      region: 'A',
      debug: 'ACTIVATED'
    })).toEqual({
      calendarName: 'Pinned calendar',
      calendarProdId: '//Pinned//EN',
      calendarUrl: 'https://pinned.example.test',
      timeZone: 'Europe/Berlin',
      country: 'DE',
      state: 'BY',
      region: 'A',
      debug: 'ACTIVATED'
    });
  });

  it('never pins colour, language or theme mode', () => {
    expect(readPinnedSettings({
      color: 'blue', language: 'de', themeMode: 'dark', redirectAfter404: '0'
    })).toEqual({});
  });

  it('refuses a blank value, a control character and a value that is not a string', () => {
    expect(readPinnedSettings({
      calendarName: '   ',
      calendarProdId: 'a\nb',
      calendarUrl: 7,
      timeZone: null,
      country: {},
      state: ['DE']
    })).toEqual({});
  });

  it('refuses a zone the runtime cannot resolve and keeps the two it can', () => {
    expect(readPinnedSettings({ timeZone: 'Mars/Olympus' })).toEqual({});
    expect(readPinnedSettings({ timeZone: 'floating' })).toEqual({ timeZone: 'floating' });
    expect(readPinnedSettings({ timeZone: 'Europe/Berlin' })).toEqual({ timeZone: 'Europe/Berlin' });
  });

  it('refuses an unknown debug word', () => {
    expect(readPinnedSettings({ debug: 'ON' })).toEqual({});
    expect(readPinnedSettings({ debug: 'DEACTIVATED' })).toEqual({ debug: 'DEACTIVATED' });
  });

  it('answers an empty map for a document that is not an object', () => {
    expect(readPinnedSettings(null)).toEqual({});
    expect(readPinnedSettings('calendarName=x')).toEqual({});
    expect(readPinnedSettings(['calendarName'])).toEqual({});
  });
});

describe('fetchPinnedSettings', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('reads the published map', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(new Response(
      JSON.stringify({ calendarProdId: '//Pinned//EN', timeZone: 'Nowhere/Nowhere' }),
      { status: 200, headers: { 'content-type': 'application/json; charset=utf-8' } }
    ))));
    // The unresolvable zone is dropped; the accepted field stays.
    await expect(fetchPinnedSettings()).resolves.toEqual({ calendarProdId: '//Pinned//EN' });
  });

  it('answers an empty map to a 404, which is what the desktop scheme returns', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(new Response('missing asset\n', {
      status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' }
    }))));
    await expect(fetchPinnedSettings()).resolves.toEqual({});
  });

  it('answers an empty map to a page that is not the document', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(new Response('<!doctype html>', {
      status: 200, headers: { 'content-type': 'text/html' }
    }))));
    await expect(fetchPinnedSettings()).resolves.toEqual({});
  });

  it('answers an empty map when the request fails', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new TypeError('network down'))));
    await expect(fetchPinnedSettings()).resolves.toEqual({});
  });
});
