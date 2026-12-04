/**
 * KL41: the file parser is the fallback contract, so it is tested on its own.
 *
 * The page can meet the notice source in three shapes and only one of them is a
 * notice: a 404 or a network failure (handled by the service's catch), the
 * server's HTML fallback page (a 200 whose body parses as no JSON at all), and
 * a JSON document whose values are not all usable fragments. The service spec
 * also pins that the file is read once per session, because the language switch
 * re-selects from what was already read.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { LEGAL_NOTICE_SOURCE, LegalNoticeService, parseLegalNotice } from './legal-notice.service';

describe('parseLegalNotice', () => {

  it('keeps every declared locale whose value is a non-blank string', () => {
    expect(parseLegalNotice('{"en": "<p>English</p>", "de": "<p>Deutsch</p>"}'))
      .toEqual({en: '<p>English</p>', de: '<p>Deutsch</p>'});
  });

  it('rejects the fallback page, which is HTML rather than JSON', () => {
    expect(parseLegalNotice('<!doctype html><html><body><app-root></app-root></body></html>')).toBeNull();
  });

  it('rejects a document that is not a locale map', () => {
    for (const body of ['["<p>x</p>"]', '"<p>x</p>"', '42', 'null']) {
      expect(parseLegalNotice(body), body).toBeNull();
    }
  });

  it('drops blank and non-string entries instead of rendering them', () => {
    expect(parseLegalNotice('{"en": "   ", "de": 42, "fr": "<p>Bonjour</p>"}'))
      .toEqual({fr: '<p>Bonjour</p>'});
  });

  it('returns null when nothing usable is left, so the caller falls back', () => {
    expect(parseLegalNotice('{"en": "", "de": "  "}')).toBeNull();
  });
});

describe('LegalNoticeService', () => {

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ provideHttpClient(), provideHttpClientTesting() ]
    });
  });

  it('reads the deployed file once per session', async () => {
    const service = TestBed.inject(LegalNoticeService);
    const http = TestBed.inject(HttpTestingController);
    const first = service.load();
    const second = service.load();
    const request = http.expectOne(LEGAL_NOTICE_SOURCE);
    expect(request.request.responseType).toBe('text');
    request.flush('{"en": "<p>English</p>"}');

    await expect(first).resolves.toEqual({en: '<p>English</p>'});
    await expect(second).resolves.toEqual({en: '<p>English</p>'});
    http.verify();
  });

  it('resolves to null when the file cannot be read', async () => {
    const service = TestBed.inject(LegalNoticeService);
    const pending = service.load();
    TestBed.inject(HttpTestingController).expectOne(LEGAL_NOTICE_SOURCE)
      .flush('', {status: 404, statusText: 'Not Found'});

    await expect(pending).resolves.toBeNull();
  });
});
