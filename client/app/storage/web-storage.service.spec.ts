import { TestBed } from '@angular/core/testing';

import { stubBrowserDownload, type DownloadProbe } from './browser-download.testing';
import { WebStorageService } from './web-storage.service';

/**
 * KL31 replaced `file-saver` with `./browser-download`, so the save is observed
 * through the browser primitives that boundary uses instead of through a
 * module mock. Angular's unit-test builder rejects `vi.mock` on relative
 * imports, so a module mock of the replacement was not an option either;
 * stubbing the browser keeps the production boundary - and the exact File it
 * is handed - inside the test.
 */

/**
 * jsdom's File exposes `FileReader` but not the newer `Blob.text()` promise
 * API, so content is read through the reader the browser path uses.
 */
function readText(file: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const result = reader.result;
            if (typeof result !== 'string') {
                reject(new Error('FileReader returned a non-text result'));
                return;
            }
            resolve(result);
        };
        reader.onerror = () => reject(reader.error ?? new Error('FileReader failed'));
        reader.readAsText(file);
    });
}

describe('WebStorageService', () => {
    let service: WebStorageService;
    let downloads: DownloadProbe;

    beforeEach(() => {
        downloads = stubBrowserDownload();
        TestBed.configureTestingModule({
            providers: [WebStorageService]
        });
        service = TestBed.inject(WebStorageService);
    });

    afterEach(() => downloads.restore());

    it('should download files', async () => {
        // KL33: the save is awaited, because a desktop write is a promise that
        // can refuse; the browser path resolves as soon as the file is handed over.
        await service.saveText('Test');
        await service.saveText('Another test', 'myfile.txt');
        expect(downloads.files).toHaveLength(2);

        // KL31: the name travels on the File, so there is no second argument.
        const [defaultFile, namedFile] = downloads.files;
        expect(defaultFile).toBeInstanceOf(File);
        expect(defaultFile.name).toBe('duely.ics');
        expect(defaultFile.type).toBe('text/calendar');

        expect(namedFile.name).toBe('myfile.txt');
        expect(namedFile.type).toBe('text/calendar');
    });

    it('should save a file correctly', () => verifySavedFile(service, downloads));
});

/**
 * KL31: the awaited assertions stay in a module-level function declaration so
 * the spec body reads as one line per case, and so the probe is passed in
 * explicitly rather than read from the describe scope.
 */
async function verifySavedFile(target: WebStorageService, downloads: DownloadProbe): Promise<void> {
    const ics = 'BEGIN:VCALENDAR\r\nEND:VCALENDAR\r\n';
    await target.saveText(ics, 'calendar.ics');
    expect(downloads.files).toHaveLength(1);

    const [file] = downloads.files;
    expect(file.name).toBe('calendar.ics');
    expect(file.type).toBe('text/calendar');
    await expect(readText(file)).resolves.toBe(ics);
}
