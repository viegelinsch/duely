/**
 * Standalone application configuration (Phase 5.2).
 *
 * Replaces the root NgModule's providers array. Every provider that lived in
 * app.module.ts is carried over verbatim; the module-level DI wiring that used
 * to come from `imports` (AppRoutingModule → RouterModule.forRoot,
 * HttpClientModule, ngx-translate's root module) is expressed with the
 * standalone `provide*` helpers. `provideDuelyIcons()` is ADDED
 * here: Phase 1.6 authored the initializer but could not wire it into the
 * NgModule bootstrap, so the bundled `duely:*` icons were never registered
 * until now.
 *
 * ngx-translate v18 removed the NgModule entry point (TranslateModule), so the
 * translation wiring now uses provideTranslateService + the DI-driven
 * provideTranslateHttpLoader. The resource prefix/suffix are unchanged, so the
 * runtime contract (./assets/i18n/<lang>.json) stays identical.
 *
 * Angular 21 changed the bootstrap default from zone.js change detection to
 * zoneless change detection (internalCreateApplication injects
 * provideZonelessChangeDetectionInternal() ahead of the app providers).
 * `provideZoneChangeDetection()` is therefore an explicit, intentional provider
 * here: it overrides that default so the zone.js runtime this app still ships
 * (angular.json polyfills, zone.js is scheduled for D4) keeps driving change
 * detection exactly as it did on Angular 20. Without it, state written from
 * plain promise callbacks (for example CreatorComponent's
 * AppointmentsService.getAppointments() callback that seeds the first
 * appointment form) is only painted on the next event-driven CD pass.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { APP_BASE_HREF, HashLocationStrategy, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { ApplicationConfig, inject, provideAppInitializer, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';

import { routes } from './app.routes';
import { environment } from '../environments/environment';
import { StorageService } from './storage/storage.service';
import { fetchPinnedSettings } from './storage/pinned-settings';
import { WebStorageService } from './storage/web-storage.service';
import { AutoRedirectGuard } from './auto-redirect.guard';
import { provideDuelyIcons } from './shared/icons/icon.provider';

export const appConfig: ApplicationConfig = {
  providers: [
    // Angular 21 defaults to zoneless change detection; keep the Angular 20
    // zone.js semantics this application was written against (see header).
    provideZoneChangeDetection(),
    provideRouter(routes),
    provideHttpClient(withXhr()),
    // Registers the bundled duely:* SVG icon literals with MatIconRegistry.
    provideDuelyIcons(),
    provideTranslateService({
      loader: provideTranslateHttpLoader({prefix: './assets/i18n/', suffix: '.json'})
    }),
    // KL33 moved the desktop choice into `save-file.ts`, at call time, so one
    // implementation is left and the factory that picked between two is gone.
    { provide: StorageService, useClass: WebStorageService },
    // T16: the deployment's pinned map is read before the first component, so
    // the settings page and the export never see an unpinned value. A failed
    // fetch is an empty map and delays the start by at most the timeout.
    provideAppInitializer(async () => {
      inject(StorageService).pinSettings(await fetchPinnedSettings());
    }),
    // `isElectron` is `false` by design and cannot be flipped: the same flag
    // selects the strategy and the base href that make `app://duely` work
    // (ADR-0005). These two branches never execute in a shipped build; they are
    // kept because this is the only place in code that states the contract, and
    // a flip would need a new protocol decision first.
    {
      provide: LocationStrategy,
      useClass: environment.isElectron ? HashLocationStrategy : PathLocationStrategy
    },
    {
      provide: APP_BASE_HREF,
      useValue: environment.isElectron ? '' : '/'
    },
    AutoRedirectGuard
  ]
};
