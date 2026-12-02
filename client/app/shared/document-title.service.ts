/*
 * This file keeps the document title in step with the active route and the
 * active language.
 *
 * KL28: it also keeps the document language (`<html lang>`) in step with the
 * active language, which is the WCAG 3.1.1 requirement the static value in
 * index.html alone cannot satisfy once the user switches languages.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { DOCUMENT } from '@angular/common';
import { DestroyRef, Inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { filter } from 'rxjs';

/**
 * Title key of the root route, and the fallback for any route that does not
 * declare its own `titleKey` in its route data.
 */
export const DEFAULT_TITLE_KEY = 'DOCUMENT TITLE';

/**
 * Translates the document title from the route's `titleKey` and re-applies it
 * whenever the language changes.
 *
 * The static `<title>` in index.html stays as the pre-bootstrap fallback; this
 * service only replaces it once the active language's table is loaded, so a
 * slow or failed locale request can never blank the tab or leak a raw key.
 */
@Injectable({ providedIn: 'root' })
export class DocumentTitleService {

    private started = false;

    /**
     * @param documentTitle Angular's Title service (browser and Electron)
     * @param router supplies the active route tree
     * @param translate supplies the active language and its table
     * @param destroyRef tears the subscriptions down with the injector
     * @param document owns the root element whose `lang` is kept in step
     */
    constructor(
        private readonly documentTitle: Title,
        private readonly router: Router,
        private readonly translate: TranslateService,
        private readonly destroyRef: DestroyRef,
        @Inject(DOCUMENT) private readonly document: Document
    ) {}

    /**
     * Subscribes to navigation and language changes. The app shell owns the
     * call because it lives exactly as long as the window does.
     */
    public start(): void {
        if (this.started) {
            return;
        }
        this.started = true;
        this.router.events
            .pipe(filter(event => event instanceof NavigationEnd), takeUntilDestroyed(this.destroyRef))
            .subscribe(() => this.apply());
        this.translate.onLangChange
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(() => this.apply());
        this.apply();
    }

    /**
     * Applies the active route's title in the active language.
     */
    private apply(): void {
        this.applyLanguage();
        const key = this.currentTitleKey();
        // `instant` is typed `any` upstream; treat the value as unknown and
        // narrow it before use.
        const translated = this.translate.instant(key) as unknown;
        // `instant` returns the key itself until the table for the active
        // language has arrived; leaving the static fallback in place is better
        // than writing a raw key or an empty title.
        if (typeof translated === 'string' && translated !== key) {
            this.documentTitle.setTitle(translated);
        }
    }

    /**
     * KL28: mirrors the active language onto the root element (WCAG 3.1.1).
     * The `lang` in index.html is only the pre-bootstrap value; without this
     * the document keeps claiming English while German text is on screen, so
     * assistive technology pronounces it with the wrong voice. The language
     * code is written as is, which is what ngx-translate and the locale files
     * use (`en`, `de`).
     */
    private applyLanguage(): void {
        // `currentLang` is a ReadonlySignal in this ngx-translate major, not the
        // string it reads like; `getCurrentLang()` is the string accessor the
        // date picker already uses. Reading the signal here would yield an
        // object, not a language tag.
        const language = this.translate.getCurrentLang() as unknown;
        if (typeof language === 'string' && language !== '') {
            this.document.documentElement.lang = language;
        }
    }

    /**
     * Walks the active route tree and takes the deepest declared title key.
     * @return the active title key, or the root key when none is declared
     */
    private currentTitleKey(): string {
        let route: ActivatedRoute | null = this.router.routerState.root;
        let key = DEFAULT_TITLE_KEY;
        while (route) {
            // Route data is untyped by design; narrow it before trusting it.
            const data = route.snapshot.data as Record<string, unknown>;
            const candidate = data['titleKey'];
            if (typeof candidate === 'string') {
                key = candidate;
            }
            route = route.firstChild;
        }
        return key;
    }
}
