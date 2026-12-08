/**
 * This file contains the not-found view. It names the error and offers the way
 * back to the start page.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Component, ChangeDetectionStrategy, NgZone, OnDestroy, OnInit } from '@angular/core';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';
import { Router, RouterLink } from '@angular/router';

import { StorageService } from '../storage/storage.service';

/**
 * Component used by Angular to find the corresponding HTML page
 * and to display the correct information
 */
@Component({
  selector: 'rac-not-found',
  standalone: true,
  imports: [TranslatePipe, RouterLink],
  templateUrl: './notFound.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./notFound.component.scss']
})
export class NotFoundComponent implements OnInit, OnDestroy {

  /** The pending redirect home, or undefined when the delay is 0 (T14). */
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor(
    private translate: TranslateService,
    private storage: StorageService,
    private router: Router,
    private zone: NgZone
  ) { }

  /**
   * Returns the visitor to the start page after the stored delay. A delay of 0
   * keeps this page, so the notice can be read at leisure.
   */
  ngOnInit(): void {
    const seconds = Number(this.storage.settings.redirectAfter404);
    if (!Number.isFinite(seconds) || seconds <= 0) {
      return;
    }
    // The wait runs outside the zone, so it does not hold the application
    // unstable for its whole length. The callback re-enters, so the destination
    // page is rendered.
    this.zone.runOutsideAngular(() => {
      this.timer = setTimeout(
        () => this.zone.run(() => { void this.router.navigateByUrl('/'); }),
        seconds * 1000
      );
    });
  }

  /** Drops a pending redirect, so a visited page is not left again after 404. */
  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }

}
