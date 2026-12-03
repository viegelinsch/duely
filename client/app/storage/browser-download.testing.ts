/**
 * This file provides the download-boundary probe for unit tests (KL31).
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { vi } from 'vitest';

import { DOWNLOAD_URL_LIFETIME_MS } from './browser-download';

/**
 * What a test can observe about a save.
 *
 * `files` holds every File handed to the browser, `clicks` the anchor that was
 * clicked for it. Recording the real File is stronger than mocking the
 * boundary function: the assertions below cannot pass unless the production
 * code really reached `URL.createObjectURL` with that exact File.
 */
export interface DownloadProbe {
  readonly files: File[];
  readonly clicks: HTMLAnchorElement[];
  /** Forgets what has been observed so far, keeping the stubs installed. */
  reset(): void;
  /** Restores the browser primitives this probe replaced. */
  restore(): void;
}

/**
 * Replaces the three browser primitives the download boundary uses (KL31).
 *
 * jsdom has neither half of the object-URL API, and its anchor click starts a
 * navigation it cannot perform. Stubbing those three keeps the production
 * boundary - including the anchor it builds and the File it is handed - in the
 * test, which is why the specs no longer need a module mock at all. (Angular's
 * unit-test builder rejects `vi.mock` on relative imports, so a module mock of
 * this boundary would not have been possible either.)
 */
export function stubBrowserDownload(): DownloadProbe {
  const files: File[] = [];
  const clicks: HTMLAnchorElement[] = [];
  const scheduled: Array<() => void> = [];

  function define(name: string, value: unknown): void {
    Object.defineProperty(URL, name, {configurable: true, writable: true, value});
  }

  define('createObjectURL', (file: Blob): string => {
    files.push(file as File);
    return 'blob:duely-' + files.length;
  });
  define('revokeObjectURL', (): void => undefined);
  const click = vi.spyOn(HTMLAnchorElement.prototype, 'click')
    .mockImplementation(function (this: HTMLAnchorElement): void {
      clicks.push(this);
    });

  // The boundary releases the URL on a 40 s macrotask. A pending timer keeps
  // the Angular zone unstable, so `fixture.whenStable()` would wait the full
  // 40 s and every save-backed spec would time out. The timer is therefore
  // captured instead of scheduled: the boundary's own decisions are still
  // executed, and when the delay is released is asserted separately in
  // `browser-download.spec.ts` with fake timers.
  const realSetTimeout = window.setTimeout.bind(window);
  const capture = ((handler: TimerHandler, delay?: number, ...args: unknown[]): number => {
    if (delay === DOWNLOAD_URL_LIFETIME_MS && typeof handler === 'function') {
      scheduled.push(() => (handler as (...rest: unknown[]) => void)(...args));
      return 0;
    }
    return realSetTimeout(handler, delay, ...args);
  }) as typeof window.setTimeout;
  window.setTimeout = capture;

  return {
    files,
    clicks,
    reset(): void {
      files.length = 0;
      clicks.length = 0;
      scheduled.length = 0;
    },
    restore(): void {
      window.setTimeout = realSetTimeout;
      click.mockRestore();
      define('createObjectURL', undefined);
      define('revokeObjectURL', undefined);
    }
  };
}
