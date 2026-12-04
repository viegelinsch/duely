/**
 * This file contains the legal notice page required
 * to show the hoster of the page and other legal information
 *
 * Since KL41 the page has two states. It renders the shipped placeholder
 * synchronously, exactly as it did before, and swaps in an operator's notice
 * when one is published at `assets/legal-notice.json`. The notice travels
 * through the existing `[innerHTML]` binding, so Angular's sanitizer is the
 * injection boundary; nothing here bypasses it.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Component, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { LegalNotice, LegalNoticeService } from './legal-notice.service';

/**
 * Component used by Angular to find the corresponding HTML page
 * and to display the correct information
 */
@Component({
  selector: 'rac-impress',
  standalone: true,
  templateUrl: './legal.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./legal.component.scss']
})
export class LegalComponent implements OnDestroy {

  /** The HTML the template renders: the placeholder until a notice is read. */
  public content = '';
  private readonly langChangeSub: Subscription;
  private notice: LegalNotice | null = null;
  private destroyed = false;

  constructor(private translate: TranslateService, private changeDetector: ChangeDetectorRef,
              private notices: LegalNoticeService) {
    // The HTML string is assembled synchronously here, so instant() is required:
    // it returns the already-loaded translation immediately, whereas get() would
    // return an Observable and could not be interpolated into a plain string.
    this.buildContent();
    // Rebuild when the user switches language so /legal is never stale.
    this.langChangeSub = this.translate.onLangChange.subscribe(() => this.buildContent());
    // The operator's file arrives asynchronously. Until it does - and if it
    // never does - the placeholder above is what the reader sees, so a missing
    // or slow file cannot blank the page.
    void this.notices.load().then(notice => {
      if (this.destroyed || notice === null) return;
      this.notice = notice;
      this.buildContent();
    });
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.langChangeSub.unsubscribe();
  }

  /**
   * Two states, one assembly. Without a published notice the page is the shipped
   * placeholder and the edit hint explains how to publish one. With a notice the
   * translated heading stays, the operator's fragment replaces the body, and the
   * hint disappears because it no longer describes the page.
   */
  private buildContent(): void {
    // ngx-translate types `instant()` as `any`; the heading is always the
    // translated string, so it is converted once instead of interpolated twice.
    const heading = String(this.translate.instant('LEGAL NOTICE'));
    const notice = this.publishedNotice();
    this.content = notice === null
      ? `<h1>${heading}</h1>
    ${this.translate.instant('LEGAL DEFAULT MESSAGE')}
    ${this.translate.instant('LEGAL EDIT HINT')}`
      : `<h1>${heading}</h1>
    ${notice}`;
    this.changeDetector.markForCheck();
  }

  /**
   * The active language's fragment, else the first entry the published file
   * declares, else null so the placeholder stays. The parser has already dropped
   * blank and non-string entries, so every value consulted here is a fragment an
   * operator meant to publish.
   */
  private publishedNotice(): string | null {
    const notice = this.notice;
    if (notice === null) return null;
    const current = this.translate.getCurrentLang();
    const locales: string[] = [...(typeof current === 'string' ? [current] : []), ...Object.keys(notice)];
    for (const locale of locales) {
      const fragment: string | undefined = notice[locale];
      if (fragment !== undefined && fragment.trim() !== '') return fragment;
    }
    return null;
  }

}
