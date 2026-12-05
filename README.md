# Duely

Duely creates recurring appointments, filters national holidays and exports iCalendar (`.ics`)
files for calendar applications. The web application uses Angular 22 standalone components and
Angular Material 3 design tokens. The Electron desktop build serves its bundle from the privileged
`app://duely` origin and was launched and exercised on Linux arm64, development and packaged, in the
Testing Guide §4 runs (B12, E1); desktop storage stays inactive by design, while saving goes
through one bridge that is detected at call time ([ADR-0005](docs/adr/0005-one-save-boundary.md)).
macOS and Windows are outside the verified platform scope ([ADR-0003](docs/adr/0003-browser-and-platform-scope.md)).

## Getting started

Install Git and Docker with Docker Compose. All dependency installation, builds, linting, type-checks
and tests run inside Docker, never on the development host. All three manifests require Node `^26.0.0`
and npm `^11.20.0`; the `Dockerfile`'s build and development stages start from `node:26-slim` and the
production runtime from `node:26-alpine`. Those tags are the bases, with no digest pinned in the tree, so
a build takes each one as the registry resolves it at that moment; `docker compose build --pull` forces
the check. The
container measured for the final audit ran Node 26.13.0 with npm 11.20.0. Python 2 and
`windows-build-tools` are not prerequisites.

From the repository root:

```bash
docker compose build duely-dev
docker compose run --rm --service-ports duely-dev \
  npm run serve -- --host 0.0.0.0
```

Open `http://localhost:4200`. Stop the foreground server with Ctrl+C. If Docker is unavailable,
stop rather than falling back to host execution. See [Installation](INSTALL.md) for production
containers and build outputs, and [Testing Guide](docs/TESTING_GUIDE.md) for verification commands.
There is no verified browser/desktop OS support matrix: Chromium is the only verified engine and the
platform scope is [ADR-0003](docs/adr/0003-browser-and-platform-scope.md).

## Commands overview

Run npm scripts as `docker compose run --rm duely-dev npm run <script>`.

| Script | Action |
|---|---|
| `build` | Development server bundle/client plus Electron main-process bundle; skips Electron static files/manifests |
| `build:prod` | Production server and Electron bundles, clients and manifests |
| `build:watch` | Initial development build, then watch the two Node-side bundles; does not watch the Angular client |
| `build:server` / `build:server:prod` | Server bundle, Angular client and server manifest in the selected mode |
| `build:electron` / `build:electron:prod` | Electron main bundle, Angular client and desktop manifests in the selected mode |
| `serve` | Angular client hot reload on port 4200, served from memory rather than `dist/` |
| `clean` | `npm prune` followed by removal of generated `dist/`; not a routine rebuild prerequisite |
| `lint` | ESLint source/template checks |
| `test` / `test:watch` / `test:coverage` | Vitest once, in watch mode, or with coverage through `@angular/build:unit-test` |
| `test:e2e` | Playwright against both the dev server and built Express server |
| `start:server` | Start the previously built Express application |
| `start:electron` | Launch the previously built Electron application; verified on Linux arm64 only (Testing Guide §4) |

The build orchestrator is `scripts/build.mjs`: esbuild's Node API produces CJS server/Electron
bundles, and `@angular/build:application` produces the Angular client. `build:watch` watches
`server/app.ts` and `electron/main.ts`; use `serve` for client hot reload. Generated static output
is cleaned during a build and `browser/index.html` is asserted, so do not put hand-maintained files
in `dist/`. Diagnostic Angular builds should use a temporary output path (Testing Guide §4).

### Dependency graph

`docs/dep-graph.mmd` is generated, never hand-edited: `scripts/dep-graph.mjs` reads the root,
`electron/` and `server/` manifests and emits a Mermaid `graph TD` linking each manifest to its
runtime and dev dependencies, with a separate section for packages that appear in more than one
manifest. Regenerate it in the dev container after changing any of those manifests; the `duely-dev`
service bind-mounts the repository, so the file is written into the working tree on the host:

```bash
docker compose run --rm duely-dev node scripts/dep-graph.mjs --output docs/dep-graph.mmd
```

Drop `--output docs/dep-graph.mmd` to print the graph to stdout instead, which is the way to review
a change before overwriting the committed file. The script uses only Node built-ins, so it needs no
installed dependencies and no prior build; it reads the manifests alone, so the edge labels show
declared ranges, not the resolved versions in `package-lock.json`.

## UI development

### Layout

`client/styles/_layout.scss` defines seven shared structural classes, composed as
`class="page stack"` or `class="card stack"`. Screen-specific styling stays in component SCSS.

| Class | Purpose |
|---|---|
| `.page` | Centred container, `width: min(100% - 2rem, 960px)` |
| `.card` | Padded content surface on `--mat-sys-surface-container-lowest` |
| `.field-row` | Label/control row, stacked below the 599.98px breakpoint |
| `.field-cluster` | Wrapping sibling controls |
| `.pattern-grid` | Intrinsic grid, `repeat(auto-fill, minmax(8rem, 1fr))` |
| `.actions` | Right-aligned wrapping button bar |
| `.stack` | Vertical layout with consistent gaps |

Do not restore Bootstrap's grid/utility vocabulary or extra wrappers for structures these classes
already cover. The navbar is in document flow; routed pages do not need fixed-navbar clearances.

### Theme and icons

- `client/_palette.scss` maps accent names to published Material tonal palettes, and is the only
  place an accent is defined. Keys match `settings.color` exactly: `red`, `green`, `blue`, `orange`,
  `violet`, `pink`, `darkgreen`, `darkblue`. `$text-tone` picks tone 40 for accent text on light
  surfaces and tone 80 on dark, so every accent has the same measured contrast instead of a per-accent
  hex. The file emits the `.label-{accent}` rules; do not add raw hexes or swatch helpers beside them.
- `client/styles/_theme.scss` establishes light/dark M3 tokens with `mat.theme()` and applies brand
  colours with `mat.theme-overrides()`. `primary` in `mat.theme()` must be a palette map; raw hex
  belongs in overrides. Configuration keys are `theme-type`, `plain-family` and `brand-family`.
  Use inline typography configuration rather than the deprecated typography/density helpers. The base
  palette's surfaces are chroma-free, and each accent stamps its whole role — `on-primary`,
  `primary-container`, `primary-fixed*`, `inverse-primary`, `surface-tint` and `tertiary*` — because
  Material mirrors `tertiary` from `primary` and would otherwise leave one accent bleeding into
  another. `:root` emits `color-scheme: light` and `[data-theme='dark']` emits `dark`.
- `ThemeService.apply()` copies persisted `settings.color` / `settings.themeMode` to `<html>`
  `data-color` / `data-theme`. The inline head script in `client/index.html` sets the same attributes
  before bundle parsing to avoid a wrong-theme flash. Component SCSS should consume `--mat-sys-*`
  tokens; KL27 repaired the pre-existing hardcoded-colour and contrast defects.
- Styles use Sass `@use`, not `@import`. Material components supply their structural CSS; the theme
  does not call `all-component-themes()`. Fonts use the system stack, with no external font download.
  Do not run `ng add @angular/material` over this setup: its schematic can rewrite the custom theme,
  entry HTML and build configuration.
- `client/app/shared/icons/duely-icons.ts` contains eight bundled SVG literals. `provideDuelyIcons()`
  registers them through `addSvgIconLiteralInNamespace`, used as `svgIcon="duely:add"`. Literal
  registration avoids HTTP/font fetches under offline conditions and on the privileged `app://duely`
  origin the desktop build serves from. The sanitizer trust applies only to first-party build-time
  literals, never user-supplied SVG.

To add an accent, pick a published Material palette whose hue matches the name, add it to `$accents`
in `_palette.scss`, add the option in `settings.component.html`, and add the label in **both** locale
JSON files. `_theme.scss` then emits both theme selectors automatically, and the tone pair keeps AA
without per-accent tuning. Do not add a raw hex or a swatch class: verify the generated CSS, the
`color-scheme` and the rendered appearance in Docker. EN/DE key sets must remain identical.

### Standalone components and model invariants

All eleven components are standalone. Import Material modules from their subpath entry points (for
example `@angular/material/button`), and list the directives/pipes/modules used by the template in
its component `imports`. Router symbols come from `@angular/router`, forms from `@angular/forms`,
and translation from `@ngx-translate/core`. Shared application providers belong in `app.config.ts`;
TestBed conventions are in Testing Guide §3. Template-visible members must be public or protected.
Use `@if`, `@for` with a stable `track`, and `@switch` for control flow.

Preserve strict compiler, template and injection checks. Do not suppress diagnostics with `as any`,
`@ts-ignore`, `NO_ERRORS_SCHEMA` or `CUSTOM_ELEMENTS_SCHEMA`, replace required-value assertions with
optional chaining, or widen fields merely to dodge initialization errors. Holiday `getStates()` /
`getRegions()` results legitimately allow `undefined`; preserve that distinction.

The creator forms project one way, control to model: a form subscribes to `valueChanges` and writes
the model, and hydrates its controls when it loads or a card is rebuilt, because the model is all
that survives a collapse. KL12 removed the `[(ngModel)]` mirrors and `FormsModule`, so the form is not
a second writable copy and reinstating one restores the defect it fixed
([UI contract](docs/architecture/UI-I18N-STORAGE.md)). Keep `rebuildControls()` hydrating rows and
scalars behind its `hydrating` flag, or the first emission writes defaults back over saved settings;
keep the date and time controls' own listeners, or the projection skips the wall-clock conversion;
and leave `untilDate` and exclusion dates unprojected, since the model holds `YYYY-MM-DD` there and
the control a picker day.
Keep explicit recurrence-view notifications after parent-driven `updateRepeatsBy()` calls, not
inside that method: `ngAfterViewChecked()` also calls it, so an unconditional mark there would
repeatedly dirty the view during change detection.
`AlarmSettingsComponent` deliberately aliases `this.alarms` to `this.appointment.alarms`; a copy or
fallback array can lose model updates from `addAlarm()`.

The migration's date/timezone repairs corrected live `UNTIL`/`DTEND` values; migration completion
is not a claim of byte-identical exported ICS before and after those repairs.

### Adding a Settings field

1. Add a default to `StorageService.settings` and, for a string-valued field, an entry to
   `loadSettings()`'s `stringKeys`. The loader uses `Object.prototype.hasOwnProperty.call` and
   `normalizeString`; missing or wrongly typed values leave the current value/default intact.
   Read normalized settings, not the parsed storage object directly.
2. Add the control in `SettingsComponent.createForm()` and convert between persisted/control
   representations explicitly. For example `themeMode` persists `'light'` / `'dark'` but its
   slide-toggle control is boolean. Persisted `timeZone` maps to the control named `timezone`.
3. Add labelled markup, layout classes and any required Material subpath imports. Use
   `<select matNativeControl>` for long location/timezone lists, `<mat-select>` for short fixed
   lists, `matInput` for text, `mat-slide-toggle` for booleans and `mat-datepicker` for dates.
4. Include the key in the **complete** object written by `save()`, converting back as needed.
   `saveSettings()` replaces the whole persisted blob; an omitted key is lost from storage.
   Cancel must only navigate home, without writing an empty settings object.
5. Keep appearance/language side effects beside the existing `theme.apply()` /
   `translate.use(settings.language)`, before navigation, and add label keys to both locales.
6. Verify type-checks, the deferred unit-test partition and locale parity in Docker (Testing Guide
   §§4–7), then exercise save/reload/cancel and rendering in both locales in a browser.

## Deployment

See [Installation](INSTALL.md) for the production container.

`build:electron:prod` emits `dist/electron/` — the runnable Electron bundle with its runtime
`package.json`, `manifest.json` and `LICENSE` — not an installer. Installers are produced by
electron-builder 26.18.1 from the build configuration in `electron/package.json`. Only the Linux arm64
path is verified; package it in the development container on an arm64 host:

```bash
docker compose run --rm duely-dev npm run build:electron:prod
docker compose run --rm duely-dev npx electron-builder --projectDir dist/electron \
  --linux deb --arm64 --publish never
```

The staged `dist/electron/package.json` carries `build.electronVersion` from the root `electron` pin, and
staging drops any dependency residue (`node_modules`, lockfiles) from that directory. Both exist because
`electron-builder` resolves the runtime from a nested `node_modules/electron` before it reads a manifest:
without the guard, whatever install happened to sit in the ignored `dist/electron` decided what the deb
shipped. The application has no runtime dependencies, so nothing there was ever needed.

The artifacts land in `dist/`, because the manifest's `directories.output` is `../`. The `deb` is the
package to ship; AppImage is not a project requirement. The `deb` target needs `xz-utils` and
`binutils`, which the development stage installs. The packaged application starts on `app://duely`
with the Chromium sandbox enabled, reads both locales from the bundled dictionaries and runs offline;
the acceptance procedure and its measured results are in Testing Guide §4 (B12). Desktop storage is
still inactive: `isElectron` is `false` in every build, so saving crosses the preload bridge
([ADR-0005](docs/adr/0005-one-save-boundary.md)).

macOS packaging is unverified and cannot be produced in the Linux container; it is a separate,
user-started task (L-PLATFORM-01 in [the limitations](docs/LIMITATIONS.md)). Windows is unverified
as well.

Keep the complete third-party licence artefacts when distributing builds. The measured `deb`
installs the repository `LICENSE` inside `resources/app`, the Angular build's generated
`resources/app/static/3rdpartylicenses.txt`, and the runtime notices `LICENSE.electron.txt` and
`LICENSES.chromium.html` at the package root. A package that copied only `static/browser/` would
drop the generated notices, which sit one level above the served root (see the build facts in
[the overview](docs/architecture/OVERVIEW.md));
the production container copies all of `dist/server` and keeps them. It does not serve them: since
KL40 `/3rdpartylicenses.txt` is a 404 like any other missing asset, not the application page.

## Contributing

This repository has no contribution guide. The working rules are the [Testing Guide](docs/TESTING_GUIDE.md)
(§2 keeps every install, build, lint, type-check and test command in Docker; §3 the test layout) and
the standing constraints in [the AI task board](docs/AI_TASKBOARD.md), which is also the ledger for
future tasks. Git history and tags preserve completed migration records; open or accepted items live
in [LIMITATIONS](docs/LIMITATIONS.md), not a separate migration plan/reference. The
dependency-upgrade cycle closed on 2026-11-11; its gate results are preserved in the Testing Guide §4
and what it deliberately left held is in `docs/LIMITATIONS.md` and `git log`.

All prose in this repository follows ASD-STE100 Simplified Technical English. This covers the
human-facing documents, the commit messages and the source comments
([ADR-0008](docs/adr/0008-simplified-technical-english.md)). Write one instruction per sentence, use
20 words at most in a procedure and 25 in a description, and use one term for one concept.

## Versioning

`package.json` and `package-lock.json` are authoritative for declared and resolved versions; this
document repeats no version table. Most direct dependencies are pinned to exact versions. `esbuild`
is one of them and must stay exact: `scripts/build.mjs` uses its `context()` / `watch()` /
`rebuild()` API, whose watch behaviour differs between releases, so review that script when changing
the pin. Only `rxjs`, `zone.js`, `ts-node` and the `@types/*` packages use `^` or `~` ranges, and the root
`overrides` hold `glob`, `cross-spawn`, `minimatch`, `tar` and `@electron/universal` at one resolved
version each.

## Authors

- Till Affeldt
- Marlen Bernier
- Mike Kenneth Braun
- Frederik Kammer
- Lars Richard
- Hendrik Eggers

## Notice about standard conformity

The timezone export follows RFC 5545 §3.2.19 (Time Zone Identifier) and §3.6.5 (Time Zone Component).
Every named `DATE-TIME` carries `TZID`, that parameter equals the `TZID` property of a `VTIMEZONE` in
the same file, each distinct zone is defined once, and `DATE` values and UTC (`…Z`) values never carry
the parameter. `client/app/creator/zone-table.ts` measures the zone's observances from the runtime's own
rules and writes one `STANDARD` or `DAYLIGHT` block per change, with `TZOFFSETFROM` set to the offset
before the change.

Two limits are stated rather than implied. The table is measured, not rule-based: it contains no
`RRULE`, `RDATE` or `TZNAME`, so it is valid for exactly the interval it covers — which is why a series
with no end is published through 2080-12-31, with an `UNTIL` and a visible notice, instead of as an
unbounded rule whose table would stop at the first daylight-saving change. And Duely still adds the
`X-WR-TIMEZONE` extension property as a calendar-level hint; RFC 5545 permits such properties but does
not define them, and nothing in the file depends on it. `ical-generator` itself carries no timezone
database — it emits the `VTIMEZONE` only through the generator Duely supplies, and without one the same
library would add a `TIMEZONE-ID` property and leave `TZID` unresolvable.

Verified against `ical-generator` 11.1.3; the measured output and the coverage probe are recorded in
[Testing Guide §4](docs/TESTING_GUIDE.md#kl44-verification), and the delivery is `f25af07`.

## License

[Mozilla Public License 2.0](https://www.mozilla.org/en-US/MPL/2.0/)
