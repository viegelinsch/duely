/**
 * The one place the main process writes a calendar the user asked to save
 * (KL33).
 *
 * The renderer never names a path and never touches the file system: it hands
 * over the generated text, a suggested file name and the dialogue title, the
 * operating system returns a path, and only that returned path is written.
 *
 * This module deliberately imports nothing from Electron. `main.ts` supplies
 * the real dialogue and writer, and the decision logic - what a request may
 * contain, what a cancelled dialogue means, which bytes reach the disk - is
 * exercised by a plain Node gate without a window.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/**
 * A generated calendar is text, so the cap is generous: the largest series
 * Duely will plan stays far below it, and the limit exists to reject a
 * runaway caller rather than to trim a real export.
 */
export const MAX_SAVE_BYTES = 8 * 1024 * 1024;

export const MAX_NAME_LENGTH = 120;
export const MAX_TITLE_LENGTH = 80;
export const DEFAULT_SAVE_NAME = 'duely.ics';
export const DEFAULT_SAVE_TITLE = 'Save calendar';

/** What the renderer may ask for. */
export interface SaveIcsRequest {
  readonly text: string;
  readonly suggestedName: string;
  readonly title: string;
}

/** What the dialogue returns; `filePath` is only meaningful when not cancelled. */
export interface SaveIcsDialogChoice {
  readonly canceled: boolean;
  readonly filePath?: string;
}

export interface SaveIcsDialogOptions {
  readonly title: string;
  readonly defaultPath: string;
  readonly filters: ReadonlyArray<{ readonly name: string; readonly extensions: readonly string[] }>;
}

/**
 * Injected so the same logic runs against the real dialogue in the packaged app
 * and against a fake in a gate.
 */
export interface SaveIcsDeps {
  readonly showSaveDialog: (options: SaveIcsDialogOptions) => Promise<SaveIcsDialogChoice>;
  readonly writeFile: (file: string, data: Buffer) => Promise<void>;
}

/** `saved: false` is a cancelled dialogue, which is a decision, not a failure. */
export interface SaveIcsResult {
  readonly saved: boolean;
  readonly path?: string;
}

/**
 * Removes C0 control characters and DEL.
 *
 * Written as a code-point filter rather than a character class: a control
 * character range in a regular expression is exactly what `no-control-regex`
 * forbids, and the intent here is clearer as "keep printable text".
 */
function stripControl(value: string): string {
  let kept = '';
  for (const character of value) {
    const code = character.codePointAt(0) ?? 0;
    if (code > 0x1f && code !== 0x7f) {
      kept += character;
    }
  }
  return kept;
}

/**
 * Keeps a caller-supplied name usable and local: a name is a name, never a
 * path, and it always ends in `.ics` so the dialogue filters on something
 * truthful. An overlong name gives up characters, never its suffix.
 */
export function normalizeSaveName(value: unknown): string {
  if (typeof value !== 'string') {
    return DEFAULT_SAVE_NAME;
  }
  // Basename only, so a name cannot smuggle a directory separator past the
  // dialogue, and control characters cannot reach a file name.
  const base = value.split(/[\\/]/).pop() ?? '';
  const cleaned = stripControl(base).trim();
  if (cleaned === '' || cleaned === '.' || cleaned === '..') {
    return DEFAULT_SAVE_NAME;
  }
  const stem = cleaned.replace(/\.ics$/i, '').slice(0, MAX_NAME_LENGTH - 4);
  return stem === '' ? DEFAULT_SAVE_NAME : `${stem}.ics`;
}

function normalizeTitle(value: unknown): string {
  if (typeof value !== 'string') {
    return DEFAULT_SAVE_TITLE;
  }
  const cleaned = stripControl(value).trim();
  return cleaned === '' ? DEFAULT_SAVE_TITLE : cleaned.slice(0, MAX_TITLE_LENGTH);
}

/**
 * Validates a request that arrived over IPC. Anything malformed throws here,
 * so the writer below only ever sees a string it can encode.
 */
export function parseSaveRequest(request: unknown): SaveIcsRequest {
  if (typeof request !== 'object' || request === null || Array.isArray(request)) {
    throw new TypeError('save request must be an object');
  }
  const record = request as Record<string, unknown>;
  const text = record['text'];
  if (typeof text !== 'string') {
    throw new TypeError('save request text must be a string');
  }
  if (Buffer.byteLength(text, 'utf8') > MAX_SAVE_BYTES) {
    throw new RangeError(`save request text exceeds ${MAX_SAVE_BYTES} bytes`);
  }
  return {
    text,
    suggestedName: normalizeSaveName(record['suggestedName']),
    title: normalizeTitle(record['title'])
  };
}

/**
 * Asks for a destination, then writes the accepted text as UTF-8.
 *
 * The bytes are the string and nothing else: no byte-order mark is added, so a
 * file written here is byte-identical to the calendar the two downloads
 * produce (KL31). A rejected write propagates, and the renderer reports it.
 */
export async function saveIcs(request: unknown, deps: SaveIcsDeps): Promise<SaveIcsResult> {
  const parsed = parseSaveRequest(request);
  const choice = await deps.showSaveDialog({
    title: parsed.title,
    defaultPath: parsed.suggestedName,
    filters: [{ name: 'iCalendar', extensions: ['ics'] }]
  });
  if (choice.canceled || typeof choice.filePath !== 'string' || choice.filePath === '') {
    return { saved: false };
  }
  await deps.writeFile(choice.filePath, Buffer.from(parsed.text, 'utf8'));
  return { saved: true, path: choice.filePath };
}
