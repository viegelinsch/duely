/**
 * This file contains the storage solution for the web
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Injectable } from '@angular/core';

import { saveCalendar } from './save-file';
import { StorageService } from './storage.service';

/**
 * Storage mechanism using the browser API
 * for web specific persistency tasks
 */
@Injectable()
export class WebStorageService extends StorageService {

  constructor() {
    super();
  }

/**
 * Download the file using the browser's download dialogue
 * @param text The text data to be stored
 * @param filename The downloadable file's name. Defaults to duely.ics
 * @param title The dialogue title, translated by the caller (KL33)
 * @override
 */
  public saveText(text: string, filename?: string, title?: string): Promise<void> {
    return saveCalendar({text, suggestedName: filename || 'duely.ics', title});
  }


}
