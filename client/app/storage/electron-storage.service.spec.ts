import { TestBed } from '@angular/core/testing';

import { stubBrowserDownload, type DownloadProbe } from './browser-download.testing';
import { ElectronStorageService } from './electron-storage.service';

/**
 * Same seam as the web spec: KL31 replaced `file-saver` with
 * `./browser-download`, so the save is observed through the browser primitives
 * that boundary uses. The renderer and the web build save through the same
 * function; what differs is only which service the factory selects.
 */

/** jsdom's File has no `Blob.text()`, so content is read through FileReader. */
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

describe('ElectronStorageService', () => {
    let service: ElectronStorageService;
    let downloads: DownloadProbe;

    beforeEach(() => {
        downloads = stubBrowserDownload();
        TestBed.configureTestingModule({
            providers: [ElectronStorageService]
        });
        service = TestBed.inject(ElectronStorageService);
    });

    afterEach(() => downloads.restore());

    it('should ...', () => {
        expect(service).toBeTruthy();
    });

    it('should save a file correctly', () => verifySavedFile(service, downloads));

    it('should fall back to the default duely.ics name', async () => {
        await service.saveText('no name given');
        expect(downloads.files).toHaveLength(1);

        const [file] = downloads.files;
        expect(file.name).toBe('duely.ics');
        expect(file.type).toBe('text/calendar');
    });
});

/**
 * Same shape as the web spec (KL31): a module-level function declaration that
 * takes the probe explicitly, so each case reads as one line.
 */
async function verifySavedFile(target: ElectronStorageService, downloads: DownloadProbe): Promise<void> {
    await target.saveText('electron test', 'test.txt');
    expect(downloads.files).toHaveLength(1);

    const [file] = downloads.files;
    expect(file).toBeInstanceOf(File);
    expect(file.name).toBe('test.txt');
    expect(file.type).toBe('text/calendar');
    await expect(readText(file)).resolves.toBe('electron test');
}
