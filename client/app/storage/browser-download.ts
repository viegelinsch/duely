/**
 * This file contains the single boundary that hands a saved calendar to the
 * browser's download manager (KL31).
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/**
 * How long the object URL stays alive after the click (KL31).
 *
 * Revoking it immediately would race the download the click has just started,
 * so the URL is released only after the download manager has read it. The
 * delay is the one `file-saver` used before this task replaced it; it is kept
 * rather than retuned, because nothing else in this change depends on it.
 */
export const DOWNLOAD_URL_LIFETIME_MS = 40000;

/**
 * Saves a file through the browser's download manager (KL31).
 *
 * This replaces the deprecated `FileSaver.saveAs(textFile, undefined, true)`
 * call, whose positional BOM flag was the last lint warning in the
 * application. On the one path Duely ships - the Chromium engine, in the
 * browser and in the Electron renderer alike - `file-saver` did exactly this:
 * create an object URL for the blob, click an anchor carrying the file name
 * and `rel="noopener"`, then revoke the URL later. Doing it here removes a
 * CommonJS package, its separate typings and the interop workaround its
 * non-configurable namespace required in the specs, without changing the
 * bytes, the file name or the MIME type handed over.
 *
 * The calendar is written as UTF-8 with no byte-order mark: the text is
 * handed over exactly as exported. `file-saver` never added one on this path
 * either, so this boundary states the policy rather than changing it.
 *
 * The anchor is never inserted into the document; the click on a detached
 * anchor is the only effect, so the save stays tied to the user's action.
 */
export function downloadFile(file: File): void {
  const url = URL.createObjectURL(file);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = file.name;
  anchor.rel = 'noopener';
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), DOWNLOAD_URL_LIFETIME_MS);
}
