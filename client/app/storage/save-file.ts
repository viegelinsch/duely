/**
 * Chooses how a generated calendar leaves the application (KL33).
 *
 * There are exactly two destinations. A browser hands the file to its download
 * manager; the desktop build asks the main process for a save dialogue through
 * the one function the preload bridge exposes. The choice is made at call time
 * from what the renderer can see, not from a build-time flag: both builds share
 * one client bundle, and `environment.isElectron` is false in the packaged app
 * as well, because flipping it would also change the router strategy and the
 * base href that make `app://duely` work.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { downloadFile } from './browser-download';

export const DEFAULT_SAVE_TITLE = 'Save calendar';

export interface SaveCalendarRequest {
  readonly text: string;
  readonly suggestedName: string;
  readonly title?: string;
}

/** Mirrors `SaveIcsResult` in `electron/save-ics.ts`, which stays main-process only. */
export interface SaveCalendarResult {
  readonly saved: boolean;
}

/**
 * The object `electron/preload.ts` hands to the main world. Nothing else is
 * visible there, so this shape is the whole desktop privilege.
 */
export interface DuelyBridge {
  saveIcs(request: Required<SaveCalendarRequest>): Promise<SaveCalendarResult>;
}

/**
 * @returns the desktop bridge when the preload script installed one, else null
 */
export function nativeSaveBridge(): DuelyBridge | null {
  const candidate = (globalThis as {duely?: unknown}).duely;
  if (typeof candidate !== 'object' || candidate === null) {
    return null;
  }
  const saveIcs = (candidate as {saveIcs?: unknown}).saveIcs;
  return typeof saveIcs === 'function' ? candidate as DuelyBridge : null;
}

/**
 * Saves the calendar, wherever this build is running.
 *
 * Resolves when the file was written or when the user cancelled the dialogue -
 * cancelling is a decision, not a failure. Rejects when a desktop write fails,
 * so the caller can say so; the browser path has no equivalent error to report.
 */
export async function saveCalendar(request: SaveCalendarRequest): Promise<void> {
  const bridge = nativeSaveBridge();
  if (bridge === null) {
    // KL31's boundary: the same bytes, name and MIME type as before.
    downloadFile(new File([request.text], request.suggestedName, {type: 'text/calendar'}));
    return;
  }
  const result: unknown = await bridge.saveIcs({
    text: request.text,
    suggestedName: request.suggestedName,
    title: request.title ?? DEFAULT_SAVE_TITLE
  });
  if (typeof result !== 'object' || result === null || typeof (result as {saved?: unknown}).saved !== 'boolean') {
    throw new Error('duely: the desktop save bridge returned an unexpected result');
  }
}
