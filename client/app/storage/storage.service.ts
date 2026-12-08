/**
 * This file contains a mockup of the storage solutions
 * It will be replaced with the real service
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Injectable } from '@angular/core';

import { PINNED_SETTINGS, readPinnedSettings, type PinnedSetting, type PinnedSettings } from './pinned-settings';

/**
 * Default iCal product metadata (KL23).
 *
 * Both identifiers name this application and nothing else: the PRODID once
 * credited the originating institution, and the URL named one host.
 * `example.org` is reserved for documentation (RFC 2606, RFC 6761 §6.5) so it
 * never resolves to a real service. These values seed a first run and are the
 * fallback when a stored value is blank or whitespace-only; a stored value is
 * never rewritten.
 */
export const DEFAULT_CALENDAR_NAME = 'Duely';
export const DEFAULT_CALENDAR_PROD_ID = '//Duely//EN';
export const DEFAULT_CALENDAR_URL = 'https://duely.example.org';

/**
 * Seconds the not-found view waits before it returns home (T14). `'0'` keeps
 * the page, which is the only way to read the notice at leisure.
 */
export const DEFAULT_REDIRECT_AFTER_404 = '10';

/** Upper bound for that delay, in whole seconds. */
export const MAX_REDIRECT_AFTER_404 = 3600;

/**
 * This service offers methods to store data
 * @since 0.4.0
 */
@Injectable()
export abstract class StorageService {

  // actual settings:
  public settings = {
    color: 'red',
    // 'light' | 'dark' — stored as a string (like `debug`/`color`) so a future
    // 'auto' value is non-breaking. Mirrored onto <html> by ThemeService.
    themeMode: 'light',
    country: '',
    state: '',
    region: '',
    timeZone: 'floating',
    language: 'en',
    debug: 'DEACTIVATED',
    // Stored as a string like every other setting; seconds, not milliseconds.
    redirectAfter404: DEFAULT_REDIRECT_AFTER_404,
    // iCal product metadata; the defaults are shared with the export boundary
    // so a blank stored value resolves to the same application identity.
    calendarName: DEFAULT_CALENDAR_NAME,
    calendarProdId: DEFAULT_CALENDAR_PROD_ID,
    calendarUrl: DEFAULT_CALENDAR_URL
  };

  public settingsLoaded = false;

  /** The values a fresh install holds, kept apart from `settings`. */
  private readonly defaults = { ...this.settings };

  /**
   * The map a deployment pinned (T16). It wins over every stored value and is
   * never written to storage.
   */
  private pinned: PinnedSettings = {};

  constructor() {
    this.loadSettings();
  }
  /** gets color string from form
      @eturns color  */
  public getColor(): string {
    return this.settings.color;
  }

  /** @returns debug activated if activated */
  public getDebug(): boolean {
    return this.settings.debug === 'ACTIVATED';
  }

  /** loads the saved settings */
  public loadSettings(): void {
    // overwrite settings if can be found
    const settingsstr = localStorage.getItem('settings');
    if (settingsstr) {
      this.settingsLoaded = true;
      const persisted = JSON.parse(settingsstr) as Record<string, unknown>;
      const stringKeys: (keyof typeof this.settings)[] = [
        'color', 'themeMode', 'language', 'timeZone',
        'country', 'region', 'state', 'debug',
        'calendarName', 'calendarProdId', 'calendarUrl',
        'redirectAfter404'
      ];
      for (const key of stringKeys) {
        if (Object.prototype.hasOwnProperty.call(persisted, key)) {
          this.settings[key] = this.normalizeString(persisted[key], this.settings[key]);
        }
      }
      // T14: a hand-edited blob must not put a fraction or an absurd delay in
      // front of setTimeout.
      this.settings.redirectAfter404 = this.normalizeSeconds(this.settings.redirectAfter404);
    }
    // T16: a pinned value outranks the stored blob and the default. The blob
    // stays as it is, so the pin is reversible by the operator alone.
    for (const key of PINNED_SETTINGS) {
      const value = this.pinned[key];
      if (value !== undefined) {
        this.settings[key] = value;
      }
    }
  }

  /**
   * Applies the map a deployment published. Values are validated once, and the
   * stored blob is only read.
   * @param published The parsed document, of unknown shape
   */
  public pinSettings(published: unknown): void {
    this.pinned = readPinnedSettings(published);
    this.loadSettings();
  }

  /**
   * @param key A settings key
   * @return True when the deployment pinned this field
   */
  public isPinned(key: PinnedSetting): boolean {
    return this.pinned[key] !== undefined;
  }

  /**
   * @param key A pinned settings key
   * @return The pinned value, or an empty string when the field is free
   */
  public pinnedValue(key: PinnedSetting): string {
    return this.pinned[key] ?? '';
  }

  /**
   * Validates a persisted value against the expected type (string) and falls
   * back to the current default when the stored value is null, undefined, or
   * of the wrong type. Prevents corrupted or hand-edited localStorage from
   * injecting non-string values into the settings object.
   */
  private normalizeString(persisted: unknown, fallback: string): string {
    return typeof persisted === 'string' ? persisted : fallback;
  }

  /**
   * Keeps a stored delay inside 0 to MAX_REDIRECT_AFTER_404 whole seconds.
   * @param persisted The stored value, already known to be a string
   * @return The clamped value, or the default when it is not a whole number
   */
  private normalizeSeconds(persisted: string): string {
    const text = persisted.trim();
    if (!/^\d+$/.test(text)) {
      return DEFAULT_REDIRECT_AFTER_404;
    }
    return String(Math.min(MAX_REDIRECT_AFTER_404, Number(text)));
  }

  /** get settings and saved them in JSON */
  public saveSettings(settings: typeof this.settings): void {
    const persisted = { ...settings };
    // T16: the pin belongs to the deployment, not to the visitor's blob. A
    // pinned field keeps the value the blob already held, so withdrawing the
    // pin restores the visitor's own choice instead of the pinned one.
    for (const key of PINNED_SETTINGS) {
      if (this.isPinned(key)) {
        persisted[key] = this.storedValue(key);
      }
    }
    localStorage.setItem('settings', JSON.stringify(persisted));
    this.loadSettings();
  }

  /**
   * @param key A pinned settings key
   * @return The value the blob already holds, or the field's default
   */
  private storedValue(key: PinnedSetting): string {
    const blob = localStorage.getItem('settings');
    if (blob !== null) {
      try {
        const parsed = JSON.parse(blob) as Record<string, unknown>;
        const value = parsed[key];
        if (typeof value === 'string') {
          return value;
        }
      } catch {
        // A corrupt blob is replaced by this save, as it always was.
      }
    }
    return this.defaults[key];
  }

  /**
   * Stores a piece of text either witin the file system
   * or by downloading it as a text file
   * @param text The file contents that are to be stored
   * @param filename The default file name of the stored file
   * @param title The save dialogue title, used where the build shows one (KL33)
   * @since 0.4.0
   */
  public abstract saveText(text: string, filename?: string, title?: string): Promise<void>;

}
