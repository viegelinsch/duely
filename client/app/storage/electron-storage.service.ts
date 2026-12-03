/**
 * This file contains the storage solution for Electron
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Injectable } from '@angular/core';

import { downloadFile } from './browser-download';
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
 * Download the file using the browser download dialogue of the renderer
 * @param text The text data to be stored
 * @param filename The default file name
 * @override
 */
  public saveText(text: string, filename?: string): void {
     // KL31: the renderer saves through the same boundary as the web build.
     // A native Electron save dialog is still a separate contract (KL33).
     filename = filename || 'duely.ics';
     const textFile = new File([text], filename, {type: 'text/calendar'});
     downloadFile(textFile);
  }

}
