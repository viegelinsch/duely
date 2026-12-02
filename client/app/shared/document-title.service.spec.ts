/*
 * This file defines unit tests for the document title service.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Subject } from 'rxjs';

import { DocumentTitleService } from './document-title.service';

interface RouteNode {
    snapshot: { data: Record<string, unknown> };
    firstChild: RouteNode | null;
}

function routeNode(data: Record<string, unknown>, child: RouteNode | null = null): RouteNode {
    return { snapshot: { data }, firstChild: child };
}

const EN = {
    'DOCUMENT TITLE': 'Duely – iCal generator',
    'DOCUMENT TITLE SETTINGS': 'Duely – Settings'
};

const DE = {
    'DOCUMENT TITLE': 'Duely – iCal-Generator',
    'DOCUMENT TITLE SETTINGS': 'Duely – Einstellungen'
};

const STATIC_FALLBACK = 'static fallback';

describe('DocumentTitleService', () => {
    let title: Title;
    let service: DocumentTitleService;
    let navigation: Subject<NavigationEnd>;
    let language: Subject<{ lang: string; translations: Record<string, string> }>;
    let table: Record<string, string>;
    let root: RouteNode;
    let currentLanguage: string;

    beforeEach(() => {
        navigation = new Subject<NavigationEnd>();
        language = new Subject<{ lang: string; translations: Record<string, string> }>();
        table = { ...EN };
        root = routeNode({ titleKey: 'DOCUMENT TITLE' });
        currentLanguage = 'en';
        document.title = STATIC_FALLBACK;
        document.documentElement.lang = '';

        const router = {
            events: navigation.asObservable(),
            routerState: {
                get root(): RouteNode {
                    return root;
                }
            }
        };
        // The real service exposes `getCurrentLang()`; mocking the same shape is
        // what keeps this spec honest about the library it stands in for.
        const translate = {
            onLangChange: language.asObservable(),
            instant: (key: string): string => table[key] ?? key,
            getCurrentLang: (): string => currentLanguage
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: Router, useValue: router },
                { provide: TranslateService, useValue: translate }
            ]
        });
        title = TestBed.inject(Title);
        service = TestBed.inject(DocumentTitleService);
    });

    it('applies the root title on start once the table is loaded', () => {
        service.start();

        expect(title.getTitle()).toBe('Duely – iCal generator');
    });

    it('uses the deepest declared title key after navigation', () => {
        root = routeNode({ titleKey: 'DOCUMENT TITLE' }, routeNode({ titleKey: 'DOCUMENT TITLE SETTINGS' }));
        service.start();

        navigation.next(new NavigationEnd(1, '/settings', '/settings'));

        expect(title.getTitle()).toBe('Duely – Settings');
    });

    it('falls back to the root key for a route without title data', () => {
        root = routeNode({ titleKey: 'DOCUMENT TITLE' }, routeNode({}));
        service.start();

        navigation.next(new NavigationEnd(1, '/creator', '/creator'));

        expect(title.getTitle()).toBe('Duely – iCal generator');
    });

    it('re-applies the active route when the language changes', () => {
        root = routeNode({ titleKey: 'DOCUMENT TITLE' }, routeNode({ titleKey: 'DOCUMENT TITLE SETTINGS' }));
        service.start();

        table = { ...DE };
        currentLanguage = 'de';
        language.next({ lang: 'de', translations: { ...DE } });

        expect(title.getTitle()).toBe('Duely – Einstellungen');
    });

    it('KL28: writes the active language onto the root element on start', () => {
        service.start();

        expect(document.documentElement.lang).toBe('en');
    });

    it('KL28: moves the document language when the language changes', () => {
        service.start();
        expect(document.documentElement.lang).toBe('en');

        currentLanguage = 'de';
        language.next({ lang: 'de', translations: { ...DE } });

        expect(document.documentElement.lang).toBe('de');
    });

    it('KL28: leaves the document language alone while no language is active', () => {
        currentLanguage = '';
        document.documentElement.lang = STATIC_FALLBACK;

        service.start();

        expect(document.documentElement.lang).toBe(STATIC_FALLBACK);
    });

    it('keeps the static fallback instead of writing a raw key or an empty title', () => {
        table = {};
        root = routeNode({ titleKey: 'DOCUMENT TITLE' }, routeNode({ titleKey: 'DOCUMENT TITLE SETTINGS' }));

        service.start();
        navigation.next(new NavigationEnd(1, '/settings', '/settings'));

        expect(title.getTitle()).toBe(STATIC_FALLBACK);
    });
});
