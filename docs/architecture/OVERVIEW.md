# Duely — architecture overview

Duely turns a form into an iCalendar file. A user describes one appointment or a recurrence with
holiday exclusions; the export produces an `.ics` file that a calendar application imports. There is
no server-side account and no database — what the user enters lives in browser or desktop storage and
leaves only as a downloaded file.

## Three deliverables, one client bundle

| Shape | Entry point | Notes |
|---|---|---|
| Browser SPA | `server/app.ts` (Express 5) | serves `dist/server/static/browser`; navigation fallback vs real 404 is a decision, see ADR-0003 |
| Desktop app | `electron/main.ts` (Electron 45) | privileged `app://duely` scheme, one preload function, sandbox on |
| Images | `Dockerfile` | `duely-dev` / `duely-prod` / `duely-build`, Node bases by tag, see ADR-0004 |

The same client code runs in all three: `environment.isElectron` is `false` **by design**, because it
also selects the router strategy and the base href that make `app://duely` work. The renderer detects
the desktop at call time, not at build time (`storage/save-file.ts`).

## Boot

`client/main.ts` → `bootstrapApplication(AppComponent, appConfig)`. `client/app/app.config.ts` is the
single provider list:

- `provideZoneChangeDetection()` — explicit. Angular 21+ defaults to zoneless; this app is written
  against zone.js semantics, and promise callbacks (for example the creator's initial seeding) are
  only painted on the next zone-driven pass without it.
- `provideRouter(routes)` with `client/app/app.routes.ts`: lazy `about`/`legal`/`settings`, eager root
  creator and `404`, `holidayCatalogueGuard` on the two routes that build holiday dropdowns, and a
  `titleKey` per route.
- `provideTranslateService` + `provideTranslateHttpLoader` reading `./assets/i18n/<lang>.json`.
- `StorageService` bound to `WebStorageService`, `provideDuelyIcons()`, and `AutoRedirectGuard`.

## Module map

| Path | Responsibility |
|---|---|
| `client/app/creator/` | the root route: the appointment list, `creator.component.*`, the `appointment-form/` tree (advanced, alarm and recurring settings), `appointments.service.ts` (generation + collision wiring), `export-plan.ts` (pure validation/normalisation at the export boundary), `zone-table.ts` (the finite VTIMEZONE of one TZID) |
| `client/app/DatesAndCollisions/` | `occurrence-plan.ts` (the recurrence/collision plan), `CollisionDetector.ts` (holiday and user-date collisions), `HolidayCatalogService.ts` (the only owner of `date-holidays` instances), `holiday-catalogue.ts` (shared types), `Recurrence/` (pattern intervals), `holiday-catalogue.guard.ts` (awaits the lazy catalogue chunk) |
| `client/app/shared/` | `wall-clock.ts` (the only wall-clock ⇄ instant converter), `date-boundary.ts` (typed date/instant/zone model), `time-zone-names.ts`, `document-title.service.ts`, `icons/`, `ui5-date-picker/` (the Angular value-accessor boundary over UI5) |
| `client/app/storage/` | `storage.service.ts` (abstract seam), `web-storage.service.ts` (its only implementation), `save-file.ts` (the one save boundary), `browser-download.ts` |
| `client/app/settings/`, `about/`, `legal/`, `notFound/` | secondary routes, all lazy except `notFound` |
| `client/app/theme/` | `theme.service.ts`, the light/dark and accent switch |
| `client/app/validation/` | `custom-validators.ts`, consumed by the appointment form |
| `server/app.ts` | static host, navigation fallback, real 404s, readiness |
| `electron/` | `main.ts` (window, protocol, IPC), `preload.ts` (the only privileged surface), `save-ics.ts` + `save-channel.ts` (the save dialogue) |
| `scripts/build.mjs` | the build orchestrator: esbuild for the Node/Electron bundles, `ng build` for both Angular bundles |

## The path an export takes

1. The form writes the model: `Appointment.start`/`end` are native `Date`s whose **UTC fields** carry
   the picked wall clock. Nothing in the UI holds an instant.
2. `appointments.service.ts` assembles the calendar, resolves exclusions and collisions through
   `DatesAndCollisions/`, and calls `export-plan.ts`, which validates and normalises the KL08
   contracts and refuses what cannot be published faithfully.
3. `ical-generator` writes the calendar; `zone-table.ts` supplies the VTIMEZONE text the generator
   does not emit by itself.
4. `storage/save-file.ts` hands the bytes either to the browser download or, in the desktop build, to
   the single preload function `window.duely.saveIcs`.

The rules that constrain steps 1–3 are in [DATE-TIME-EXPORT](DATE-TIME-EXPORT.md); they are not
restated here.

## Build and configuration facts

- `scripts/build.mjs` is the only build entry; `npm run build` (development) and `npm run build:prod`
  both go through it. `ng build` is delegated, not called directly by the scripts.
- The Node-side TypeScript projects (`server/tsconfig.json`, `electron/tsconfig.json`) use
  `module`/`moduleResolution: node16`; TypeScript 6 removed `node10`. The e2e specs, `playwright.config.ts`
  and `vitest.setup.ts` are a fifth project, `e2e/tsconfig.e2e.json`; the root config is a base with an
  empty `files`, so a bare `tsc --noEmit` stops with TS18002 instead of sweeping the tree. Do not
  reintroduce `baseUrl`, `ignoreDeprecations` or `@ts-ignore`.
- The browser target lives in `package.json` (`browserslist`), deliberately not in `.browserslistrc`;
  Chromium is the only verified engine (ADR-0003).
- Lint presets come from the `angular-eslint` umbrella package; the four packages move in lockstep and
  a partial bump fails at config load (see LIMITATIONS L-CONFIG-01).
- Vitest runs through the Angular builder; `vi.mock`/`vi.hoisted` must be top-level (L-TEST-02).
- The framework upgrade path is **closed**: Angular 22 / TypeScript 6 are the target, the Webpack
  builder is retired, and restoring either to make a new tooling idea work is not an option.
- The production container copies all of `dist/server`. The generated third-party notices live in
  `static/3rdpartylicenses.txt`, one level above the served root, so a package that copied only
  `static/browser/` would drop them; the server deliberately does not serve the file (KL40), which
  makes `/3rdpartylicenses.txt` a 404 rather than the application page.

## Documentation map

| Question | Document |
|---|---|
| how to work here | [AGENTS.md](../AGENTS.md) |
| what must survive a change to dates or export | [DATE-TIME-EXPORT](DATE-TIME-EXPORT.md) |
| forms, i18n, theme, storage, save | [UI-I18N-STORAGE](UI-I18N-STORAGE.md) |
| why something is the way it is | [`docs/adr/`](adr/) |
| what is accepted but unfixed | [LIMITATIONS](LIMITATIONS.md) |
| open work | [AI_TASKBOARD](AI_TASKBOARD.md) |
| gates and commands | [TESTING_GUIDE](TESTING_GUIDE.md) |
