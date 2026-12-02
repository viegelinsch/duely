/**
 * This file handles the input form and the genral user interface
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { StorageService } from './storage/storage.service';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';
import { ThemeService } from './theme/theme.service';
import { DocumentTitleService } from './shared/document-title.service';

/**
 * @version 0.4.0
 * @since 0.2.0
 * Main component that handles the application shell
 */
@Component({
  selector: 'rac-root',
  standalone: true,
  imports: [
    RouterLink,
    RouterOutlet,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    TranslatePipe
  ],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  /**
   * Creates the component and imports required dependencies
   * @param storage The environment specific storage service
   * @param translate The runtime translation service
   * @param theme The color/theme service
   * @param documentTitle Keeps the tab/window title in step with route and language
   */
  constructor(public storage: StorageService, private translate: TranslateService, private theme: ThemeService, documentTitle: DocumentTitleService) {
    translate.addLangs(['de', 'en']);

    translate.setFallbackLang('en');
    translate.use(storage.settings.language);
    theme.apply();
    // KL25: start after `use()` so the first language load triggers the title.
    documentTitle.start();
  }

}
