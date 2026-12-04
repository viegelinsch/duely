/**
 * This file contains the storage solution for Electron
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Injectable } from '@angular/core';

import { saveCalendar } from './save-file';
import { StorageService } from './storage.service';

/**
 * Storage mechanism using the filesystem
 * for Electron specific persistency tasks
 */
@Injectable()
export class ElectronStorageService extends StorageService {

  constructor() {
    super();
  }

/**
 * Save the file, preferring the desktop save dialogue when the preload bridge
 * installed one and falling back to the browser download otherwise (KL33)
 * @param text The text data to be stored
 * @param filename The default file name
 * @param title The dialogue title, translated by the caller
 * @override
 */
  public saveText(text: string, filename?: string, title?: string): Promise<void> {
     // KL33: the renderer asks the main process for a dialog and writes nothing
     // itself; `save-file.ts` owns the choice between that and the download.
     return saveCalendar({text, suggestedName: filename || 'duely.ics', title});
  }

}
