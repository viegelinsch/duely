/**
 * This file loads an operator's legal notice from the deployed assets.
 *
 * KL41 selected the runtime file: an operator publishes a notice by saving
 * `assets/legal-notice.json` next to the built bundle - in the server's static
 * directory or inside an installed desktop app - and replaces it whenever the
 * notice changes. Nothing is rebuilt, no server route is added, and the page
 * asks for the same relative URL the translations already use.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, firstValueFrom, map, of } from 'rxjs';

/** Locale code to the operator's HTML fragment for that locale. */
export type LegalNotice = Record<string, string>;

/** The deployed file, relative to the application base, like `./assets/i18n/`. */
export const LEGAL_NOTICE_SOURCE = './assets/legal-notice.json';

/**
 * Reads the operator's notice once per session.
 *
 * Absence has three shapes and all three mean "no notice": a 404 (both the
 * desktop protocol and, since KL40, the Express server answer a missing asset
 * with 404), the SPA fallback page a pre-KL40 server returned for a missing
 * asset (its body is HTML, so JSON parsing rejects it), and malformed content.
 * In every case the page keeps the shipped placeholder instead of showing
 * something half-written.
 */
@Injectable({ providedIn: 'root' })
export class LegalNoticeService {

  private pending: Promise<LegalNotice | null> | null = null;

  constructor(private readonly http: HttpClient) {}

  /** @returns the published notice, or null when none is readable. */
  public load(): Promise<LegalNotice | null> {
    this.pending ??= firstValueFrom(this.http.get(LEGAL_NOTICE_SOURCE, { responseType: 'text' }).pipe(
      map(body => parseLegalNotice(body)),
      catchError(() => of(null))
    ));
    return this.pending;
  }
}

/**
 * Accepts only an object whose values are non-blank strings; every other shape
 * yields null so the caller falls back rather than rendering a broken notice.
 */
export function parseLegalNotice(body: string): LegalNotice | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(body);
  } catch {
    return null;
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    return null;
  }
  const notice: LegalNotice = {};
  for (const [locale, value] of Object.entries(parsed as Record<string, unknown>)) {
    if (typeof value === 'string' && value.trim() !== '') {
      notice[locale] = value;
    }
  }
  return Object.keys(notice).length === 0 ? null : notice;
}
