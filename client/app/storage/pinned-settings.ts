/**
 * Deployment identity pinned by the host (T16, ADR-0009).
 *
 * A deployment sets environment variables, the host publishes them at
 * `GET /config.json`, and the browser treats each published value as
 * authoritative. Colour, language and theme mode are never pinned: a
 * deployment sets identity, and the visitor keeps their own presentation.
 *
 * The map is validated here, once, for both the fetch path and every caller.
 * Any failure is an empty map, never an error: a browser that cannot read the
 * document keeps its stored settings.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { FLOATING, isTimeZoneName } from '../shared/time-zone-names';

/** The fields a deployment may pin. */
export const PINNED_SETTINGS = [
  'calendarName', 'calendarProdId', 'calendarUrl',
  'timeZone', 'country', 'state', 'region', 'debug'
] as const;

export type PinnedSetting = typeof PINNED_SETTINGS[number];

export type PinnedSettings = Partial<Record<PinnedSetting, string>>;

/** The published document, relative to the base href. */
export const CONFIG_PATH = 'config.json';

/** Wait before an unanswered request counts as an empty map. */
export const CONFIG_TIMEOUT_MS = 2000;

/**
 * @param text A candidate value
 * @return True when the text holds a control character, as on the server
 */
function hasControlCharacter(text: string): boolean {
  for (const character of text) {
    const code = character.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      return true;
    }
  }
  return false;
}

/**
 * Keeps only known fields with usable values.
 * @param raw The parsed document, of unknown shape
 * @return The accepted map, possibly empty
 */
export function readPinnedSettings(raw: unknown): PinnedSettings {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    return {};
  }
  const source = raw as Record<string, unknown>;
  const pinned: PinnedSettings = {};
  for (const key of PINNED_SETTINGS) {
    const value = source[key];
    if (typeof value !== 'string') {
      continue;
    }
    const text = value.trim();
    if (text === '' || hasControlCharacter(text)) {
      continue;
    }
    // A pinned zone must resolve, or the export would emit an unresolvable
    // identifier; `floating` is the one sentinel outside the list.
    if (key === 'timeZone' && text !== FLOATING && !isTimeZoneName(text)) {
      continue;
    }
    if (key === 'debug' && text !== 'ACTIVATED' && text !== 'DEACTIVATED') {
      continue;
    }
    pinned[key] = text;
  }
  return pinned;
}

/**
 * Reads the published map. Every failure answers an empty map: an unreachable
 * host, a document that is not JSON, or a timeout. The desktop scheme answers
 * 404 here, because `config.json` carries an extension and counts as an asset.
 * @param timeoutMs The wait before the request counts as unanswered
 * @return The accepted map, possibly empty
 */
export async function fetchPinnedSettings(timeoutMs = CONFIG_TIMEOUT_MS): Promise<PinnedSettings> {
  try {
    const response = await fetch(CONFIG_PATH, {
      headers: {Accept: 'application/json'},
      signal: AbortSignal.timeout(timeoutMs)
    });
    if (!response.ok || !(response.headers.get('content-type') ?? '').includes('json')) {
      return {};
    }
    return readPinnedSettings(await response.json());
  } catch {
    return {};
  }
}
