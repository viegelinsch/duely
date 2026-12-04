/*
 * This file defines the en/de translation key-parity test (Phase 12, task #37).
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 *
 * ---------------------------------------------------------------------------
 * WHY THIS SPEC EXISTS
 * ---------------------------------------------------------------------------
 * `client/assets/i18n/en.json` and `client/assets/i18n/de.json` are loaded at
 * runtime by ngx-translate. A key present in only one locale silently renders
 * as the raw key text for users of the other language, and nothing in the
 * build, lint or existing test gates catches that drift. This spec closes the
 * gap (backlog §2(g)-7): it asserts the two files hold IDENTICAL key sets and,
 * on failure, reports the symmetric difference so the offending keys are named
 * directly in the test output.
 *
 * Deliberately NOT asserted here (all perfectly symmetric across locales, so
 * a parity test cannot detect them — see backlog §3): orphaned keys and runtime
 * translation rendering. The KL24 approved-copy and KL25 document-title blocks
 * at the end are the only places that pin wording, and they do so on purpose:
 * those values carry an explicit user approval, and one of them used to name a
 * file that no longer exists.
 *
 * ---------------------------------------------------------------------------
 * IMPLEMENTATION NOTES
 * ---------------------------------------------------------------------------
 * - The JSON files are imported directly (`resolveJsonModule: true` in the root
 *   tsconfig; esbuild handles JSON imports natively). This avoids Node.js `fs`
 *   which is unavailable in the `@angular/build:unit-test` browser-platform
 *   esbuild bundle.
 * - Keys are extracted RECURSIVELY as dot-separated paths, matching
 *   ngx-translate's own nested-key syntax (`translate.instant('a.b.c')`).
 *   Both files are flat today (127 top-level keys each at task #37), but the
 *   recursion keeps the spec correct if nesting is ever introduced.
 * - Arrays are treated as leaf values, not key namespaces: ngx-translate does
 *   not resolve array indices as key paths.
 * - No TestBed, no Angular imports: this is a pure data-contract test and must
 *   not perturb the frozen 24-failure partition (locked decision 3).
 */

import enData from '../assets/i18n/en.json';
import deData from '../assets/i18n/de.json';

/**
 * Validates one imported locale module and narrows it to a plain key/value
 * record. A JSON module that is not a top-level object (array, string, null)
 * is rejected loudly rather than silently yielding an empty key set.
 */
function asLocaleData(name: string, imported: unknown): Record<string, unknown> {
    if (imported === null || typeof imported !== 'object' || Array.isArray(imported)) {
        throw new Error(`${name}.json must contain a JSON object at its top level`);
    }
    return imported as Record<string, unknown>;
}

/**
 * Recursively collects every translation key as its dot-separated path.
 * Plain objects descend; everything else (strings, numbers, arrays, null) is
 * a leaf value whose own path is the key.
 */
function collectKeys(value: unknown, prefix: string, keys: Set<string>): void {
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
        for (const [property, child] of Object.entries(value as Record<string, unknown>)) {
            collectKeys(child, prefix === '' ? property : `${prefix}.${property}`, keys);
        }
        return;
    }
    keys.add(prefix);
}

/** All dot-separated keys of one locale, sorted for deterministic reporting. */
function keySet(data: Record<string, unknown>): Set<string> {
    const keys = new Set<string>();
    collectKeys(data, '', keys);
    return keys;
}

/** Every key in `source` that is absent from `target`, sorted. */
function missingFrom(source: Set<string>, target: Set<string>): string[] {
    return [...source].filter((key) => !target.has(key)).sort();
}

describe('I18nKeyParity', () => {
    const en = asLocaleData('en', enData);
    const de = asLocaleData('de', deData);
    const enKeys = keySet(en);
    const deKeys = keySet(de);

    it('en.json and de.json define the identical set of translation keys', () => {
        const missingInDe = missingFrom(enKeys, deKeys);
        const missingInEn = missingFrom(deKeys, enKeys);

        // Both directions are asserted with the full sorted difference in the
        // assertion message, so a failure names every offending key at once.
        expect(missingInDe, `keys in en.json but NOT in de.json: ${missingInDe.join(', ')}`).toEqual([]);
        expect(missingInEn, `keys in de.json but NOT in en.json: ${missingInEn.join(', ')}`).toEqual([]);
        expect(enKeys.size, 'key count en.json vs de.json').toBe(deKeys.size);
    });

    it('both locales are non-empty (guards against a silently truncated file)', () => {
        // A parse of an accidentally emptied file would trivially "pass" parity
        // with 0/0 keys; pin the sets to be genuinely populated instead.
        expect(enKeys.size, 'en.json key count').toBeGreaterThan(0);
        expect(deKeys.size, 'de.json key count').toBeGreaterThan(0);
    });
});

/**
 * The copy approved under KL24 on 2026-12-02.
 *
 * The six Settings labels were added with agent-proposed wording, and the two
 * records that describe them disagreed about whether the user had ever
 * confirmed them. The user approved the values as they stand, so they are
 * pinned here as the approved wording rather than as an accident of history.
 *
 * The legal hint is pinned for a different reason: it used to send readers to
 * `static/main.bundle.js`, a Webpack-era file the current esbuild pipeline
 * never produces. KL24 replaced that with the shipped locale files and the key
 * to edit; KL41 then superseded that instruction with a runtime file, so the
 * guard checks the fact that makes the text right - a path the deployment
 * really serves - and rejects both retired routes returning. The wording is
 * KL41's; the guarantee "a real path, no retired artefact" is KL24's.
 */
describe('KL24 approved copy', () => {
    const en = asLocaleData('en', enData);
    const de = asLocaleData('de', deData);

    const approvedSettingsLabels: Record<string, {en: string; de: string}> = {
        'CALENDAR NAME': {en: 'Calendar name', de: 'Kalendername'},
        'CALENDAR PRODUCT ID': {en: 'Product ID', de: 'Produkt-ID'},
        'CALENDAR URL': {en: 'Calendar URL', de: 'Kalender-URL'}
    };

    it('keeps the six approved Settings label values', () => {
        for (const [key, expected] of Object.entries(approvedSettingsLabels)) {
            expect(en[key], `en.json ${key}`).toBe(expected.en);
            expect(de[key], `de.json ${key}`).toBe(expected.de);
        }
    });

    it('points the legal hint at the deployed notice file', () => {
        for (const [locale, data] of Object.entries({en, de})) {
            const hint = data['LEGAL EDIT HINT'];
            expect(typeof hint, `${locale} LEGAL EDIT HINT is a string`).toBe('string');

            const text = hint as string;
            expect(text, `${locale} names the file the deployment serves`).toContain('assets/legal-notice.json');
            expect(text, `${locale} must not send readers back to the locale sources`)
                .not.toMatch(/client\/assets\/i18n/);
            expect(text, `${locale} must not name the key that is no longer the mechanism`)
                .not.toContain('LEGAL DEFAULT MESSAGE');
            expect(text, `${locale} must not point at the retired bundle`).not.toMatch(/main\.bundle|static\//);
        }
    });

    it('translates the legal hint instead of copying the English text', () => {
        expect(de['LEGAL EDIT HINT']).not.toBe(en['LEGAL EDIT HINT']);
    });
});

/**
 * The per-route document titles approved under KL25 on 2026-12-02.
 *
 * The route table names a title key per route; DocumentTitleService resolves it
 * in the active language. Because these strings are the ones a user sees in the
 * tab and in the desktop window title, they are pinned here: the brand prefix
 * and the en dash are part of the approval, not incidental formatting.
 */
describe('KL25 document titles', () => {
    const enTitle = asLocaleData('en', enData);
    const deTitle = asLocaleData('de', deData);

    const approvedTitles: Record<string, {en: string; de: string}> = {
        'DOCUMENT TITLE': {en: 'Duely – iCal generator', de: 'Duely – iCal-Generator'},
        'DOCUMENT TITLE SETTINGS': {en: 'Duely – Settings', de: 'Duely – Einstellungen'},
        'DOCUMENT TITLE ABOUT': {en: 'Duely – About', de: 'Duely – Über'},
        'DOCUMENT TITLE LEGAL': {en: 'Duely – Imprint', de: 'Duely – Impressum'},
        'DOCUMENT TITLE NOT FOUND': {en: 'Duely – Not found', de: 'Duely – Nicht gefunden'}
    };

    it('pins the approved title for every route key in both locales', () => {
        for (const [key, expected] of Object.entries(approvedTitles)) {
            expect(enTitle[key], `en.json ${key}`).toBe(expected.en);
            expect(deTitle[key], `de.json ${key}`).toBe(expected.de);
        }
    });

    it('keeps the brand prefix and the approved en dash instead of an ASCII hyphen', () => {
        for (const [locale, data] of Object.entries({en: enTitle, de: deTitle})) {
            for (const key of Object.keys(approvedTitles)) {
                const value = data[key] as string;
                expect(value, `${locale} ${key} leads with the brand`).toMatch(/^Duely – \S/);
                expect(value, `${locale} ${key} uses no ASCII hyphen separators`).not.toContain('- ');
            }
        }
    });
});

/**
 * The accessible names approved under KL28 on 2026-12-02.
 *
 * Seven icon-only controls were announced by their glyph alone, and two more
 * carried a hard-coded English name. The approved fix translates every name
 * instead of leaving English in place, so the values are pinned here: a name
 * that silently falls back to English is the regression this block catches.
 */
describe('KL28 accessible names', () => {
    const enNames = asLocaleData('en', enData);
    const deNames = asLocaleData('de', deData);

    const approvedNames: Record<string, {en: string; de: string}> = {
        'DUELY HOME': {en: 'Duely home', de: 'Duely Startseite'},
        'SETTINGS': {en: 'Settings', de: 'Einstellungen'},
        'TOGGLE APPOINTMENT': {en: 'Toggle appointment', de: 'Termin umschalten'},
        'REMOVE APPOINTMENT': {en: 'Remove appointment', de: 'Termin entfernen'},
        'TOGGLE RECURRENCE': {en: 'Toggle recurrence', de: 'Wiederholung umschalten'},
        'ADD REMINDER': {en: 'Add reminder', de: 'Erinnerung hinzufügen'},
        'REMOVE REMINDER': {en: 'Remove reminder', de: 'Erinnerung entfernen'}
    };

    it('pins the approved name for every icon-only control in both locales', () => {
        for (const [key, expected] of Object.entries(approvedNames)) {
            expect(enNames[key], `en.json ${key}`).toBe(expected.en);
            expect(deNames[key], `de.json ${key}`).toBe(expected.de);
        }
    });

    it('translates every name instead of repeating the English text', () => {
        for (const key of Object.keys(approvedNames)) {
            expect(deNames[key], `de.json ${key} is translated`).not.toBe(enNames[key]);
        }
    });
});
