/**
 * The renderer's only privileged surface (KL33).
 *
 * The window still runs with `sandbox: true`, `contextIsolation: true` and no
 * Node integration. This script is the single object the main world receives:
 * one function that asks the main process to save a calendar. No file system,
 * no path, no general IPC and no callback from the other side is exposed, so a
 * renderer that were ever compromised could not name a file to read or write.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { contextBridge, ipcRenderer } from 'electron';
import { SAVE_ICS_CHANNEL } from './save-channel';
import type { SaveIcsRequest, SaveIcsResult } from './save-ics';

/** The one object the renderer can see; `save-file.ts` detects exactly this. */
export interface DuelyBridge {
  saveIcs(request: SaveIcsRequest): Promise<SaveIcsResult>;
}

const bridge: DuelyBridge = {
  saveIcs(request: SaveIcsRequest): Promise<SaveIcsResult> {
    // `invoke` carries one request and one answer. Arguments are validated in
    // the main process, not here: a preload check would be a second, weaker
    // copy of the same rule.
    return ipcRenderer.invoke(SAVE_ICS_CHANNEL, request) as Promise<SaveIcsResult>;
  }
};

contextBridge.exposeInMainWorld('duely', bridge);
