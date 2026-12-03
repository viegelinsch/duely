/**
 * This file tests the single download boundary (KL31).
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import type { MockInstance } from 'vitest';

import { DOWNLOAD_URL_LIFETIME_MS, downloadFile } from './browser-download';

/**
 * jsdom has neither half of the object-URL API and its anchor click triggers a
 * navigation warning, so the three browser primitives this boundary uses are
 * replaced with spies. Each test asserts both halves: what is handed over and
 * when the URL is released.
 */
describe('downloadFile', () => {
    const createObjectURL = vi.fn<(file: Blob) => string>();
    const revokeObjectURL = vi.fn<(url: string) => void>();
    let click: MockInstance<HTMLAnchorElement['click']>;

    function define(obj: object, name: string, value: unknown): void {
        Object.defineProperty(obj, name, {configurable: true, writable: true, value});
    }

    beforeEach(() => {
        vi.useFakeTimers();
        createObjectURL.mockReset().mockReturnValue('blob:duely');
        revokeObjectURL.mockReset();
        define(URL, 'createObjectURL', createObjectURL);
        define(URL, 'revokeObjectURL', revokeObjectURL);
        click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
    });

    afterEach(() => {
        click.mockRestore();
        vi.useRealTimers();
    });

    it('hands the file over through one detached anchor', () => {
        const file = new File(['BEGIN:VCALENDAR\r\nEND:VCALENDAR\r\n'], 'duely.ics', {type: 'text/calendar'});

        downloadFile(file);

        expect(createObjectURL).toHaveBeenCalledWith(file);
        expect(click).toHaveBeenCalledTimes(1);
        const anchor = click.mock.instances[0] as HTMLAnchorElement;
        expect(anchor.getAttribute('href')).toBe('blob:duely');
        expect(anchor.download).toBe('duely.ics');
        expect(anchor.rel).toBe('noopener');
        // The anchor is never inserted, so the click is the only effect.
        expect(document.querySelectorAll('a')).toHaveLength(0);
    });

    it('keeps the object URL alive until the download has been read', () => {
        downloadFile(new File(['x'], 'duely.ics', {type: 'text/calendar'}));

        expect(revokeObjectURL).not.toHaveBeenCalled();
        vi.advanceTimersByTime(DOWNLOAD_URL_LIFETIME_MS - 1);
        expect(revokeObjectURL).not.toHaveBeenCalled();
        vi.advanceTimersByTime(1);
        expect(revokeObjectURL).toHaveBeenCalledTimes(1);
        expect(revokeObjectURL).toHaveBeenCalledWith('blob:duely');
    });

    it('releases one URL per save when two downloads overlap', () => {
        createObjectURL.mockReturnValueOnce('blob:first').mockReturnValueOnce('blob:second');

        downloadFile(new File(['one'], 'first.ics', {type: 'text/calendar'}));
        downloadFile(new File(['two'], 'second.ics', {type: 'text/calendar'}));

        expect(createObjectURL).toHaveBeenCalledTimes(2);
        expect(click).toHaveBeenCalledTimes(2);
        vi.advanceTimersByTime(DOWNLOAD_URL_LIFETIME_MS);
        expect(revokeObjectURL.mock.calls.map(call => call[0])).toEqual(['blob:first', 'blob:second']);
    });
});
