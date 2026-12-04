/**
 * This file tests the renderer's one save decision (KL33).
 *
 * Both destinations are exercised through the real boundary: the browser path
 * through the primitives `browser-download.testing.ts` already replaces, and
 * the desktop path through a stand-in for the object the preload installs. The
 * bridge itself is main-process code; this side only decides whom to ask and
 * what a refusal means.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { stubBrowserDownload, type DownloadProbe } from './browser-download.testing';
import {
    DEFAULT_SAVE_TITLE, nativeSaveBridge, saveCalendar, type SaveCalendarRequest
} from './save-file';

const ICS = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nEND:VCALENDAR\r\n';

/** Puts exactly what a preload script would install on the main world. */
function installBridge(value: unknown): void {
    Object.defineProperty(globalThis, 'duely', {configurable: true, writable: true, value});
}

function removeBridge(): void {
    delete (globalThis as {duely?: unknown}).duely;
}

/** jsdom's File has no `Blob.text()`, so content is read through FileReader. */
function readText(file: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === 'string') {
                resolve(reader.result);
                return;
            }
            reject(new Error('FileReader returned a non-text result'));
        };
        reader.onerror = () => reject(reader.error ?? new Error('FileReader failed'));
        reader.readAsText(file);
    });
}

describe('nativeSaveBridge', () => {
    afterEach(removeBridge);

    it('is absent in a build without the preload script', () => {
        expect(nativeSaveBridge()).toBeNull();
    });

    it('ignores anything that is not the one agreed shape', () => {
        installBridge({});
        expect(nativeSaveBridge()).toBeNull();
        installBridge({saveIcs: 'yes'});
        expect(nativeSaveBridge()).toBeNull();
        installBridge({saveIcs: () => undefined});
        expect(nativeSaveBridge()).not.toBeNull();
        installBridge('duely');
        expect(nativeSaveBridge()).toBeNull();
        installBridge(42);
        expect(nativeSaveBridge()).toBeNull();
    });

    it('returns the bridge the preload installed', () => {
        const bridge = {saveIcs: (): Promise<{saved: boolean}> => Promise.resolve({saved: true})};
        installBridge(bridge);
        expect(nativeSaveBridge()).toBe(bridge);
    });
});

describe('saveCalendar', () => {
    let downloads: DownloadProbe;
    const request: SaveCalendarRequest = {text: ICS, suggestedName: 'duely.ics'};

    beforeEach(() => {
        downloads = stubBrowserDownload();
    });

    afterEach(() => {
        downloads.restore();
        removeBridge();
    });

    it('downloads the calendar when no desktop bridge is installed', async () => {
        await saveCalendar(request);

        expect(downloads.files).toHaveLength(1);
        const [file] = downloads.files;
        expect(file.name).toBe('duely.ics');
        expect(file.type).toBe('text/calendar');
        await expect(readText(file)).resolves.toBe(ICS);
    });

    it('asks the desktop bridge and writes nothing itself', async () => {
        const saveIcs = vi.fn<(sent: Required<SaveCalendarRequest>) => Promise<{saved: boolean}>>()
            .mockResolvedValue({saved: true});
        installBridge({saveIcs});

        await saveCalendar({text: ICS, suggestedName: 'calendar.ics', title: 'Kalender speichern'});

        expect(downloads.files).toHaveLength(0);
        expect(saveIcs).toHaveBeenCalledTimes(1);
        expect(saveIcs).toHaveBeenCalledWith({text: ICS, suggestedName: 'calendar.ics', title: 'Kalender speichern'});
    });

    it('gives the dialogue a title when the caller has none', async () => {
        const saveIcs = vi.fn<(sent: Required<SaveCalendarRequest>) => Promise<{saved: boolean}>>()
            .mockResolvedValue({saved: true});
        installBridge({saveIcs});

        await saveCalendar(request);

        expect(saveIcs).toHaveBeenCalledWith({text: ICS, suggestedName: 'duely.ics', title: DEFAULT_SAVE_TITLE});
    });

    it('treats a cancelled dialogue as a decision, not a failure', async () => {
        installBridge({saveIcs: () => Promise.resolve({saved: false})});

        await expect(saveCalendar(request)).resolves.toBeUndefined();
        expect(downloads.files).toHaveLength(0);
    });

    it('passes a refused write back to the caller', async () => {
        installBridge({saveIcs: () => Promise.reject(new Error('duely: the file could not be written'))});

        await expect(saveCalendar(request)).rejects.toThrow('the file could not be written');
        // A failed desktop write must not fall back to a silent browser download.
        expect(downloads.files).toHaveLength(0);
    });

    it('rejects an answer that is not the agreed result', async () => {
        for (const answer of [undefined, null, 'saved', {saved: 'yes'}, {path: '/tmp/duely.ics'}]) {
            installBridge({saveIcs: () => Promise.resolve(answer)});
            await expect(saveCalendar(request)).rejects.toThrow('unexpected result');
        }
        expect(downloads.files).toHaveLength(0);
    });
});
