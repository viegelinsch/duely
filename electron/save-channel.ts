/**
 * The one IPC channel name shared by the main process, the preload bridge and
 * the gate that asserts the pair (KL33).
 *
 * It lives alone so the preload bundle carries a string rather than the save
 * logic: the sandboxed preload only needs to know where to send the request.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

export const SAVE_ICS_CHANNEL = 'duely:save-ics';
