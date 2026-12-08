# Duely — Testing Guide

**Stack:** Vitest through Angular's `@angular/build:unit-test` builder · Playwright for visual/E2E
checks · Electron 45.5.0 on the `app://duely` protocol · Angular 22 · TypeScript 6 · Docker
`node:26-slim` for the build and development stages and `node:26-alpine` for the production runtime
(Node 26 updates retained; B0/A1/A4/A2/I3/D2/B12/I4/E1/E1a/E2 verified).
`package.json` / `package-lock.json` are authoritative for declared / resolved versions.
**Documentation consolidated:** 2026-11-09, against source at `f527f26` and existing migration records.
**Initial factual reconciliation baseline:** KL01, 2026-11-11, at `d47b59e2ac059d0c96250d07d491ba519677703d`;
see [the KL01 evidence record](#kl01-baseline). Its 2F/131P unit, 1F/23P focused, 22/0 E2E
and 0E/7W lint results superseded earlier migration tables at that checkpoint. All retain their
historical counts and diagnoses; they do not prescribe the current acceptance target.
**Latest scoped verification:** [KL44](#kl44-verification), decided and accepted 2026-12-04, committed as
`f25af07` with documentation `aab515a`. A
series with no end is published through `2080-12-31`, so the finite `VTIMEZONE` the export writes
describes every instance its rule can generate (RFC 5545 §3.6.5): **466/466** units on `TZ=UTC` and
`TZ=Europe/Berlin` (up from 460), **109 passed / 7 skipped** browser cases, lint at 0 problems, four
type-checks and both production builds, and 0 of 214 sampled starts disagreeing with ICU where 31 of 60
disagreed before. Before it, [KL41](#kl41-verification) committed `23cb868` and
[its predecessor's follow-up](#kl35-forms-verification) `045cb8f`: `/legal` reads one
file from the deployed assets, so an operator publishes a notice without a rebuild — **460/460** units
on three hosts, **52/52** production browser cases (up from 443 and 51), lint at 0 errors and 0
warnings, three type-checks, both production builds and three rendered negative controls, with the
fragment kept inside Angular's sanitizer. The follow-up removed a dead `FormsModule` declaration from
Settings and 239 B raw / 10 B gzip of shipped JS with it. Before it, [KL35](#kl35-verification)
re-scored all 18 modernization/rejected-alternative rows against a measured production build
(**208,228 B gzip** initial JS) and changed no source, committed as `995f6a5`. [KL43](#kl43-verification)
leaves one caption per date row, the picker's own "From/To: Select date and time" line above the
field, at 1.3x its old size — 18.2 px instead of 14 px — while a picker outside those rows keeps
14 px. The task before it was [KL34](#kl34-verification), committed as `39c9f5d`: a 16-capture layout
measurement and four negative controls. The push hold that opened with KL31's instruction ran to KL35,
so it discharged with KL35's acceptance on 2026-12-04; no push was performed.

The former Karma/Jasmine stack and `client/test.ts` are gone. This guide preserves the historical
migration-closure snapshot, **P0 baseline run**, **isolated P1 candidate results**, the approved
**I1 integrated regression baseline**, **B0 clean-install/runtime verification**, **A1 reviewed
bounded security refresh**, the **A5/D1/D4 batch plus I3 integration**, the **D2 date-library
migration**, the **B12 desktop protocol/launch/packaging acceptance**, the **I4 combined-snapshot
rebuild**, the **E1 risk-focused review and runtime verification**, the **E2 clean reproduction and
final audit** and the **R1 documentation refresh with R2 post-cycle assurance** (§4). The separate
Material migration reference has been retired; completed history remains in Git.

---

## 1. What the unit-test stack actually is

Duely's unit tests run on **Vitest 5.1.0** with **jsdom 31.0.0**, declared and resolved at those
versions, driven by `@angular/build:unit-test` **22.2.6**. KL01 rechecked this configuration against
source and the retained Docker image. The earlier declaration `"vitest": "^3.1.0"` / resolution
3.2.4 describes the migration-era stack, not the current runner. The `test` target in `angular.json` is:

```jsonc
"test": {
  "builder": "@angular/build:unit-test",
  "options": {
    "buildTarget": "duely:build:development",
    "tsConfig": "client/tsconfig.spec.json",
    "runner": "vitest",
    "setupFiles": ["vitest.setup.ts"]
  }
}
```

`runner: vitest` is what selects Vitest; `buildTarget` compiles the specs against the **development**
build configuration.

> **A2 note (2026-11-10).** The working tree now runs **Vitest 5.1.0** with **jsdom 31.0.0** (declared
> `"vitest": "5.1.0"`, `"jsdom": "31.0.0"`), still through `@angular/build:unit-test` 22.2.6 and still
> with `setupFiles: ["vitest.setup.ts"]` and **no explicit `environment`** — the builder resolves
> happy-dom when installed and jsdom otherwise. Since Vitest 5 lists `localStorage`/`sessionStorage` in
> its jsdom allowlist, jsdom's working storage is installed before setup files run and `vitest.setup.ts`
> takes its already-installed branch; it is retained as a capability guard and proved non-load-bearing
> (see §9). Vitest 5 rejects `vi.mock`/`vi.hoisted` files that contain an async arrow under this builder;
> put awaited assertions in an `async function` — see L-TEST-02 in [LIMITATIONS](LIMITATIONS.md).

### Karma, `karma.conf.js` and `client/test.ts` are GONE — do not go looking for them

There is **no Karma, no Jasmine, no `karma.conf.js` and no `client/test.ts`** anywhere in this repo:

- `karma.conf.js` — deleted. `ls karma.conf.js` → *No such file or directory*.
- `client/test.ts` — deleted in migration Phase 5 (it was the old Karma webpack entry whose only
  functional line was `import './app/app.module';`).
- `package.json` contains **zero** `karma` or `jasmine` references (`grep -niE 'karma|jasmine'
  package.json` → nothing). Karma 6.4.4 and Jasmine were removed in the April 2026 Angular 20 step
  and replaced by Vitest.

If a doc, a blog post or an old memory tells you to edit `karma.conf.js` or add a launcher to it,
that guidance is stale. The runner is configured entirely through `angular.json`'s `test` target and
`client/tsconfig.spec.json`.

### Globals — no imports needed

`client/tsconfig.spec.json` lines 8–10 set:

```jsonc
"types": [
  "vitest/globals"
]
```

so `describe`, `it`, `expect`, `beforeEach`, `afterEach`, `vi` and the rest are **globals** in every
`*.spec.ts`. You do **not** import them from `vitest`. (`vi` — the Vitest mock/spy object — is a
global too; you will see `vi.spyOn(...)`, `vi.fn()` used bare.)

---

## 2. The Docker-only rule (mandatory)

**Every** npm/Node/Angular/TypeScript/lint/test/build diagnostic runs inside Docker. If the daemon
is unavailable, **STOP**; there is no host fallback. Host source editing and Git inspection are allowed.
The build and development stages use `node:26-slim`; the production stage uses `node:26-alpine` since
KL46. B0 measured Node 26.13.0 / npm 11.20.0 on Linux arm64.

For upgrade acceptance, use a task-specific, rebuilt image with the approved source/lock and private
image-layer dependencies, cache and output. Serialize provisioning and builds/E2E; keep Playwright
and both servers in one container. Do not mount the host dependency tree or reuse anonymous volumes.
A read-only baseline check of the retained B0 or A1 image can run as:

```bash
docker run --rm --pull never --name duely-b0-unit-check duely-b0-development:20261109-v2 npm test
docker run --rm --pull never --name duely-a1-unit-check duely-a1-development:20261110 npm test
```

These run the frozen B0/A1 image sources, not later main-tree edits. After source/lock changes, provision a
new approved candidate/tag and record its identity; the old image cannot accept those changes.
Retain logs and artifacts in a unique evidence mount for a full gate run (§4).

The Compose commands below remain normal development conveniences, **not clean-install acceptance**:
`docker compose run --rm duely-dev <cmd>`. Compose bind-mounts `.:/app` and overlays an anonymous
`/app/node_modules` volume; rebuilding an image alone does not prove that volume is current. It also
writes distributions/cache/reports into the main tree. Use isolated copies for upgrade gates to
preserve existing artifacts. One-shot Compose runs do not publish service ports by default.

Five TypeScript projects carry the type gates (§4): `client/tsconfig.app.json`, `client/tsconfig.spec.json`,
`server/tsconfig.json`, `electron/tsconfig.json` and `e2e/tsconfig.e2e.json`. Their union covers every
tracked `.ts` file; the root `tsconfig.json` is a base and is not one of them.

- Re-check `docker ps` at session end. Stop only containers created for your verification; never use
  blanket Compose shutdown or pruning. No staging, commit or push is implied by verification.
- `.git/` evidence is invisible to Git status and is not committed/portable. Keep each dated capture;
  never overwrite historical failing-name files or protected screenshots/reports.

The npm scripts (from `package.json`) and their Docker form:

| Script | Underlying command | Docker invocation |
|---|---|---|
| `npm test` | `ng test --watch=false` | `docker compose run --rm duely-dev npm test` |
| `npm run test:watch` | `ng test` (watch) | `docker compose run --rm duely-dev npm run test:watch` |
| `npm run test:coverage` | `ng test --coverage --watch=false` | `docker compose run --rm duely-dev npm run test:coverage` |
| `npm run test:e2e` | `playwright test` | `docker compose run --rm duely-dev npx playwright test` — browsers pre-installed, see §8 |

### Coverage baseline (2026-12-05, `dac83e0`)

`npm run test:coverage` runs the same suite under v8 coverage and exits non-zero when a total falls below
the `coverageThresholds` in `angular.json` (statements 87, branches 84, functions 89, lines 88).
Measured: 463 tests in 30 files, client only.

| Scope | Stmts | Branch | Funcs | Lines |
|---|---|---|---|---|
| `client/`, all instrumented files | 87.30 | 84.76 | 89.74 | 88.43 |
| `DatesAndCollisions/Recurrence` | 46.59 | 44.09 | 62.50 | 45.58 |
| `shared/ui5-date-picker` | 77.11 | 87.89 | 66.17 | 79.89 |
| `creator` | 95.15 | 87.60 | 98.96 | 95.23 |
| the remaining app folders | 96–100 | 90–100 | 92–100 | 97–100 |

`server/`, `electron/` and `scripts/` are not instrumented: the e2e suite and the packaging gates
exercise them. The thinnest code is the `Recurrence/*Pattern.ts` family (one file at 4.68 %) and
`ui5-runtime.ts` at 0 % — reached only through a dynamic import, so the unit suite never executes it.
The visual gap this section once carried is closed by KL36's 63-cell matrix and KL39's battery; no
browser-side coverage tool is claimed. The pull-request report is `.github/workflows/coverage.yml`
(`davelosert/vitest-coverage-report-action`), which comments the per-file delta and nothing else.

### Dead code (2026-12-05)

A compiler-backed scan (knip 5, entries restricted to the three entry points, `scripts/`, the e2e specs
and the unit specs) finds **no orphan file** and **no export consumed nowhere**: the single file it reports
as unused, `electron/preload.ts`, is loaded by path at `electron/main.ts:239`, which no import graph
shows. Fourteen symbols are exported without a consumer outside their own file — `subtractAlarmOffset`,
`DEFAULT_TITLE_KEY`, `withWallTime`, `parseWallTime`, `clampWallHour`, `clampWallMinute` and
`DEFAULT_CALENDAR_URL` in `client/`, and `MAX_SAVE_BYTES`, `MAX_NAME_LENGTH`, `MAX_TITLE_LENGTH`,
`DEFAULT_SAVE_NAME`, `DEFAULT_SAVE_TITLE`, `normalizeSaveName` and `parseSaveRequest` in
`electron/save-ics.ts`. Dropping each `export` keyword is the whole change; it is listed rather than
executed, because deleting anything is its own approval. The one genuinely unreachable module,
`ElectronStorageService`, was deleted in `dac83e0` rather than listed.

---

## 3. Test layout

- **Location:** `client/app/**/*.spec.ts` (**18** spec files in KL01's source scan; 17 after Phase 12
  added `i18n-parity.spec.ts`, and 16 at `ced1dc8`).
- **Included by:** `client/tsconfig.spec.json` (`"include": ["**/*.spec.ts", "**/*.d.ts"]`).
- **Runner:** Vitest, via the builder above. Vitest reports file/suite/test in the form
  `FAIL  |duely| <compiled-spec-file> > <suite> > <test>`.

### Writing a spec (standalone-component conventions)

All 10 components are `standalone: true`; there is no NgModule left in `client/`. This shapes the
TestBed setup:

- A standalone component goes into TestBed **`imports`**, never `declarations`. When you flip a
  component to standalone, grep **every** `*.spec.ts` for its name — other specs may declare it too.
- Add `provideNativeDateAdapter()` to `providers` for any spec that renders a `mat-datepicker`.
- With `@ngx-translate/core` **18.1.0**, use `provideTranslateService()` in spec providers and the
  component's standalone translation imports. `TranslateModule.forRoot()` was historical guidance;
  v18 removed that NgModule entry point. Match the actual component injector scope when spying.
- Animations are not needed in specs: Material templates render under `fixture.detectChanges()`
  without `provideAnimations()`.
- `provideDuelyIcons()` is deliberately **not** added to spec TestBeds; the resulting
  `Error retrieving icon duely:*` stderr output is cosmetic (see §5) — every affected spec still runs.

### `vi.spyOn` usage

`vi.spyOn` occurs in **7 of 18** client spec files in KL01's Docker source scan
(`source-facts.json`). The earlier 8-of-16 inventory described the migration-era specs:

```
client/app/app.component.spec.ts
client/app/creator/appointment-form/alarm-settings/alarm-settings.component.spec.ts
client/app/creator/appointment-form/appointment-form.component.spec.ts
client/app/creator/appointment-form/recurring-settings/recurring-settings.component.spec.ts
client/app/creator/appointments.service.spec.ts
client/app/creator/creator.component.spec.ts
client/app/storage/web-storage.service.spec.ts
```

The historical `saveAs` failures (§6) came from spying on a non-configurable CJS namespace.
A3 repaired the three storage specs with hoisted module mocks and content assertions, without a
production seam; they are no longer deferred failures. The separate positive CreatorComponent
`saveText` test remains red and belongs to KL06, not a namespace-spy repair.

### The i18n key-parity spec (Phase 12, task #37)

`client/app/i18n-parity.spec.ts` is a **data-contract test**, not a component test: it asserts that
`client/assets/i18n/en.json` and `client/assets/i18n/de.json` define the **identical set of
translation keys** (extracted recursively as dot-separated paths, so future nesting is handled; both
files are flat with **127 keys** today). On failure the assertion message lists the full **symmetric
difference** — every key present in only one locale — so drift is diagnosed directly from the test
output. It exists because a key missing from one locale silently renders as its raw key text at
runtime, and no build, lint or other spec gate catches that (backlog §2(g)-7, closed by this spec).
Two authoring notes:

- It **imports the JSON files directly** (`resolveJsonModule`) instead of using `node:fs`: the
  `@angular/build:unit-test` builder bundles specs through esbuild with the **browser** platform,
  where `node:fs` fails to resolve ("Could not resolve \"node:fs\"").
- Its second `it()` block pins both key sets to be **non-empty**, so an accidentally truncated or
  emptied locale file cannot pass the parity assertion trivially at 0/0.

The spec adds **2 passing tests** (suite `I18nKeyParity`) and moves the baseline total from
71 → **73**; the 24-failure partition is untouched (verified: failing-name md5 unchanged). A parity
test deliberately cannot detect orphaned keys, wording problems or missing runtime translation
rendering — those are symmetric across locales (backlog §3).

---

## 4. The gate set

Run every execution gate in Docker. Source/spec and server/Electron type-checks are separate:
Node-side bundling does not substitute for TypeScript checking. `server/tsconfig.json` and
`electron/tsconfig.json` explicitly pair CommonJS emit with `moduleResolution: "node16"`; inheriting
the root's `bundler` resolution causes TS5095 and a nonzero exit (recorded exit 2), not a silent
green. **Since A4 (TypeScript 6) the `node10` resolver no longer exists (`TS5107`), so do not restore
it.** After changing these configs, verify G1b/G1c with a deliberate type error in an isolated
temporary copy of the source/configuration tree inside Docker, preserving relative paths. Confirm
diagnostics plus a nonzero exit before trusting the positive run.

The e2e and test-harness files are a **fifth** TypeScript project, `e2e/tsconfig.e2e.json`: it extends
the base, names exactly the four files no other config compiles — `e2e/app.e2e.spec.ts`,
`e2e/visual-matrix.spec.ts`, `playwright.config.ts`, `vitest.setup.ts` — and sets `types: ["node"]`.
Measured 2026-12-05 (T8): `git ls-files '*.ts'` lists 92 files, the four older configs cover 88 of them
through `--listFiles`, and the difference is exactly those four. Keep the `include` explicit: a newly
added untyped file must appear as a difference before it is named.

The root `tsconfig.json` is a base, not a project. Its `files` is empty, so a bare `npx tsc --noEmit`
stops at once with TS18002 ("The 'files' list in config file … is empty", exit 2) instead of sweeping the
tree with options that lack `vitest/globals` and reporting `Cannot find name 'expect'` on every spec.
Name one of the five configs. `files` and `include` are not inherited, so the client configs keep their
own.

The historical rows below still show the E2E gate in its file-list form — `--module commonjs
--moduleResolution node`, then the TS 6 form with `--ignoreConfig` that TS5112 required. T8 retired that
command; the project above replaced it.

The `KLxx` delivery records cited below are commits, not a file: `git log --grep=KLxx` returns the
record, its gates and its hash. What is still true of them is in [LIMITATIONS](LIMITATIONS.md).

| Gate | Command | Historical migration/P0 baseline (latest B0 results below) |
|---|---|---|
| **G1** — app type-check | `docker compose run --rm duely-dev npx tsc --noEmit -p client/tsconfig.app.json` | **0 errors**, exit 0 |
| **G1b** — server type-check | `docker compose run --rm duely-dev npx tsc --noEmit -p server/tsconfig.json` | **0 errors**, exit 0 |
| **G1c** — Electron type-check | `docker compose run --rm duely-dev npx tsc --noEmit -p electron/tsconfig.json` | **0 errors**, exit 0 |
| **G1d** — e2e and test-harness type-check | `docker compose run --rm duely-dev npx tsc --noEmit -p e2e/tsconfig.e2e.json` | **0 errors**, exit 0 |
| **G2** — spec type-check | `docker compose run --rm duely-dev npx tsc --noEmit -p client/tsconfig.spec.json` | **0 errors**, exit 0 |
| **G3** — strict-null invariant | count `error (TS2322\|TS2531)` matches in G1/G2 output | literally **0** on both |
| Dev probe build | `docker compose run --rm duely-dev npx ng build --configuration development --output-path /tmp/probe-dist-dev` | exit 0 |
| **G4** — unit tests | `docker compose run --rm duely-dev npm test` | **24 failed / 49 passed (73)**, **5 failed / 12 passed files**, **44** icon messages, **0** NG8xxx/NG0xxx; failing-name diff (§7) empty |
| **G5** — production probe | `docker compose run --rm duely-dev npx ng build --configuration production --output-path /tmp/probe-dist` | exit 0, **0** budget warnings |
| Lint | `docker compose run --rm duely-dev npm run lint` | exit 0, **0 errors / 8 warnings** |
| E2E | `docker compose run --rm duely-dev npx playwright test` | **16 passed / 0 failed**, with coverage gaps below |

Probe builds must override `outputPath` to `/tmp/probe-dist` or `/tmp/probe-dist-dev` so they do not
touch real `dist/`. A deliberate distribution build uses
`docker compose run --rm duely-dev npm run build:prod`; it writes both output trees (INSTALL.md).
Inspect `git status --porcelain` and `docker ps` afterward, preserving existing user work and
stopping only containers created for the verification. No commit is implied by running gates.

### The 16-command battery and its acceptance rules

Every upgrade batch ran the same battery inside its own image and recorded each child-process exit,
not the pipeline's. The sixteen gates are, in this order: `dependency-tree` (`npm ls --all`,
0 problems), the five `tsc` projects (G1 app, G1b server, G1c Electron, G1d e2e and test harness, G2
spec), a deliberate negative control (exit 2), lint, units under `TZ=UTC`, the focused `Europe/Berlin` run,
the development and production probe builds, the two distribution builds (`dist/server` and
`dist/electron`), the E2E run and a repeat control E2E run. A task records the subset it actually ran,
with exit codes, and explains every gate it skipped.

The acceptance rules below survived the cycle and bind any later task:

- Capture full logs and process exits before extracting names. A successful pipeline or parser must
  not hide a failed compiler, test or audit process, and an empty capture is not success.
- Identity is part of the baseline: stable failing names **plus** source/lock/image identity and
  causes. A changed reporter may require a reviewed extractor.
- Preserve `.git/duely-failing-names-baseline.txt` and write a new task-specific capture instead of
  overwriting it. The historical hash `172d78996b50c84e38211b529d76ab0b` predates the 2032 title
  change.
- Allowed changes require evidence: an actually repaired scenario, an approved semantic expectation,
  new coverage exposing existing debt, or an attributable runner/rendering change. Never drop or skip
  red tests, retune budgets, silence warnings or widen assertions merely to match output. The
  `saveText` option C stays separately gated.
- Required repair regressions must be green, while separately deferred failures stay explicitly named
  and red. Every unexplained difference stops acceptance, even if totals happen to match.
- Compare harness noise by dependency specifier, not by unstable counts: icon messages are
  harness-only, and CommonJS bailouts are identified by package.
- Browser testing is mandatory for a touched UI, provider or form path. Start the server **inside
  Docker** and exercise golden paths and edge cases with in-container Playwright or a browser
  connection on an explicitly published unique port. If that cannot be done, say so instead of calling
  UI changes verified. Reference baselines and screenshots must not be overwritten.

### Latest recorded closure snapshot (2026-11-09)

Transferred from the completed Material migration reference's Phase 13 closure record (task #38;
closure commit `9ba8d62`). **These are existing results, not rerun during this consolidation.**
App/server/Electron/spec type-checks and the dev/production builds exited 0. Lint reported 0 errors /
8 warnings, Playwright reported 16 passed, and locale keys were identical at **127 EN / 127 DE**.
Units remained **24 failed / 49 passed**, not fully green; 24 failing names matched the baseline,
md5 `172d78996b50c84e38211b529d76ab0b`. Strict-null TS2322/TS2531 and NG8xxx/NG0xxx counts were 0.

The production distribution build recorded these initial assets:

| Asset | Raw bytes |
|---|---|
| `chunk-JZJ2L7GC.js` | 1,619,140 |
| `main-UADZYEJY.js` | 279,047 |
| `chunk-QBUSXI3J.js` | 190,283 |
| `chunk-MY5TLO44.js` | 157,016 |
| `polyfills-5CFQRCPP.js` | 34,585 |
| `styles-DRBU42VC.css` | 20,951 |
| `chunk-Z7MHJMDT.js` | 11,150 |
| **Initial total** | **2,312,172 (2.31 MB), 371.55 kB estimated transfer** |

`index.html` was 10,840 B. Budgets were **2.55mb warning / 5mb error** for initial raw size and
**6kb / 10kb** for component styles, with 0 budget warnings. Compare new measurements against this
snapshot, not superseded Webpack figures. Three secondary routes are lazy, but the holiday catalogue
remains in the eager graph; a smaller app-entry file is not a comparable
reduction of the whole initial payload. CommonJS warnings are identified by dependency, not a
stable count.

The user-approved reduced final visual pass captured **10 full-page PNGs** (five routes × two themes
at **1440×900**) under `.git/duely-p13-shots/`. Every route had 0 console/page errors; Creator had
one dual-binding deprecation warning. Body background remained `rgb(221, 221, 221)` in both themes,
confirming the accepted hardcoded-shell defect — which KL27 repaired on 2026-12-01, so those PNGs are
the Phase 13 record of that state, not a description of today's shell. This was not a full 72-state
interaction check or an Electron launch. Coverage gaps were audited by T5 in `37837df`, and the
desktop storage seam this paragraph once deferred was deleted by T4 in `dac83e0`.

### Pre-upgrade baseline — P0, 2026-11-09

P0 was authorized by the user's request to start the first upgrade-board task. All diagnostics ran
inside the **existing, unchanged Docker image**, against an isolated copy of the current source.
No test/application/dependency/lockfile changes, image rebuilds, installs, commits or pushes occurred.
The historical migration snapshot above and `.git/duely-failing-names-baseline.txt` remain intact.

**Attribution and isolation:**

- Branch/HEAD: `dev-v2` / `1546c4ff41056de41c4dd2b8c9c3b23899cc26d8`. Input included existing user
  edits to `docs/TODO_UPGRADES.md` and the limitations register; unrelated `.DS_Store` was preserved.
  `TODO-notes-he.md` was excluded without reading/copying/editing it.
- Source snapshot: 130 copied files; SHA-256
  `efef55fafca1eef116866c1bdb579c7d6c1f53c494bedada14d80d034051ba98` (sorted path/size/mode/content-hash
  inventory). Input diff SHA-256: `1f183fd6543d457708e362b48b086fd6e30b82df368fdb3f5a545e3b1be8835b`.
- Image ID/repository digest:
  `sha256:51a1db850fe8590388e60d8702ceb140f35f5d8e7d741846787c4824eb02aed0`;
  original `duely-duely-dev:latest`, task alias `duely-p0:20261109-1748`, created 2026-11-01.
  Docker Desktop server 29.9.2 was available. Node **26.13.0**, npm **11.20.0**, Linux arm64;
  registry `https://registry.npmjs.org/`. No manual Node storage flags were used.
- Root lockfile and image lockfile SHA-256 both
  `eb1eb198ea70c5906a885f45d3f9ca396b6e315a007ae6e2dc2a0d5076f94253`.
  All **44 unique direct installed/locked versions** matched across root/server/Electron declarations;
  `npm ls --depth=0 --json` exited 0. Secondary manifests were recorded, not independently installed.
- Unique one-shot `docker run --rm --pull never` containers mounted the workspace at `/workspace:ro`
  and task evidence at `/evidence`. Gates ran from `/evidence/source`, using the unchanged image's
  `/app/node_modules` through a snapshot-local symlink; each container had its own dependency layer
  and npm cache. No shared dependency volume or published ports. Builds/E2E were serialized, and
  both Playwright servers ran with the runner in the same container.
- Source/lock/version identities were checked before gates. 11,145 protected files had identical
  before/after hashes, including existing `dist/`, `.angular/`, screenshot/report/result artifacts,
  the historical failing-name list, `.DS_Store` and the limitations register. Documentation recording is the
  only tracked change made by P0, in this guide and the existing upgrade board.

**Fresh gate results (actual child-process exits retained, not parser/pipeline exits):**

| Gate | Actual isolated-container command | Result |
|---|---|---|
| G1 app | local `tsc --noEmit -p client/tsconfig.app.json` | exit 0, no diagnostics |
| G1b server | local `tsc --noEmit -p server/tsconfig.json` | exit 0, no diagnostics |
| G1c Electron types | local `tsc --noEmit -p electron/tsconfig.json` | exit 0, no diagnostics; not a runtime launch |
| G2 specs | local `tsc --noEmit -p client/tsconfig.spec.json` | exit 0, no diagnostics |
| G3 | unchanged strict/template/injection configs; G1/G2 logs | no TS2322/TS2531; no suppressions introduced |
| Lint | `npm run lint` | exit 0, **0 errors / 8 warnings** |
| G4 units | `npm test` | exit 1, **24 failed / 49 passed**, 5 failed / 12 passed files |
| G5 dev/prod probes | local `ng build --configuration development\|production --output-path /tmp/duely-p0-<configuration>` | both exit 0 |
| G5 distribution | `npm run build`, then `npm run build:prod` | both exit 0; isolated distribution only |
| G6 | `npm run test:e2e -- --trace on --reporter list,json,html --output /evidence/e2e-results` | exit 0, **16 passed**, no failed/skipped/flaky tests, both projects |
| Full audit | `npm audit --json` | exit 1; 6 critical / 35 high / 39 moderate / 5 low = **85** |
| Production audit | `npm audit --omit=dev --json` | exit 1; 1 critical / 7 high / 5 moderate / 3 low = **16** |
| Desktop version probe | local `electron --version` | exit 1; no extracted Electron binary in image |

Unit stderr retained **44** missing-icon messages, **17** experimental Node storage warnings,
and no NG0xxx/NG8xxx diagnostics. The storage warnings are worker-dependent, not a new fixed gate.
Lint advisories were all `@typescript-eslint/no-deprecated`: `RouterTestingModule` in About, App,
NotFound and Settings specs; `ApplicationConfig` and `provideAnimationsAsync` in `app.config.ts`;
legacy `saveAs` argument usage in the two storage implementations. Exact locations/messages remain
in the raw lint log. Production CommonJS specifiers were `deepmerge`, `file-saver`, `jalaali-js`,
`moment`, `moment-timezone` and `uuid-random`; no budget warnings occurred.

**Failure accounting:** current sorted 24-name md5 is **`fa0bdd93490bc4cbdf2103d7a63878fe`**.
The only delta from historical `172d78996b50c84e38211b529d76ab0b` is the authorized holiday-test
**2017 → 2032 title rename**. No other failing names changed. Full names and per-failure diagnostics
are retained in `failing-names.txt` / `unit-failures.json`; the current causes are:

| Suite / test or scenario | Cause |
|---|---|
| CollisionDetector: holidays of Lower Saxony/Augsburg in 2032 | Received `2031-12-31T00:00:00.000Z`, expected `2031-12-31T23:00:00.000Z`; existing collision time-policy/oracle mismatch, index-0 loop unchanged |
| AppointmentsService: valid iCal string | Missing expected `Z` in `DTSTART:20170713T060000Z` |
| AppointmentsService: simple event | Event timezone `null`, expected `Europe/Berlin` |
| AppointmentsService: daily, never ending | ISO start string versus Date |
| AppointmentsService: daily, 2 events | ISO start string versus Date |
| AppointmentsService: daily, until | ISO start string versus Date |
| AppointmentsService: weekly-thursday, interval 2, never-ending | ISO start string versus Date |
| AppointmentsService: monthly, every 2. wednesday, interval 2, 2 events | Rejected ordinal byDay; API accepts SU/MO/TU/WE/TH/FR/SA |
| AppointmentsService: monthly, every last, interval 2, 2 events | ISO start string versus Date |
| AppointmentsService: monthly, every 3. last wednesday, interval 2, never-ending | Rejected ordinal byDay |
| AppointmentsService: monthly, every 3. last wednesday, interval 2, 2 events | Rejected ordinal byDay |
| AppointmentsService: yearly, every first friday of january, interval 2, never-ending | Rejected ordinal byDay |
| AppointmentsService: yearly, every first wednesday of january, interval 2, 2 events | Rejected ordinal byDay |
| AppointmentsService: yearly, every second last friday, interval 2, never-ending | Rejected ordinal byDay |
| AppointmentsService: yearly, every last friday, interval 2, 2 events | Rejected ordinal byDay |
| AppointmentsService: yearly, last day of december, interval 2, 2 events | ISO start string versus Date |
| AppointmentsService: yearly, 2. last workday, interval 2, 2 events | ISO start string versus Date |
| AppointmentsService: yearly, 2. workday, interval 2, 2 events | ISO start string versus Date |
| AppointmentsService: monthly, 2. workday, interval 2, 2 events | ISO start string versus Date |
| AppointmentsService: monthly, 2. weekend day, interval 2, 2 events | ISO start string versus Date |
| CreatorComponent: saveText/getICalString with valid input | `saveText` spy not called; separately deferred option C |
| ElectronStorageService: save file | Cannot redefine `saveAs` |
| WebStorageService: download files | Cannot redefine `saveAs` |
| WebStorageService: save file | Cannot redefine `saveAs` |

This is a **known-red baseline**, not a passing unit suite. No failing test was repaired, skipped,
removed or loosened. Existing public recurring/export defects and policy ambiguities still require
P1E/D1/D2 coverage and approved contracts; the first observed assertion does not prove later fields.

**Payload/browser/security evidence and limits:**

- The seven initial assets total **2,312,172 raw B**, with index **10,840 B**; each asset size equals
  the historical snapshot. Hashed filenames differ in isolation, including lazy imports; comparison
  with the preserved distribution found all seven initial contents identical after normalizing chunk
  import names. Angular reported 371.81 kB estimated transfer here versus historical 371.55 kB;
  changed hash strings affect compression. This is an estimate, not measured network/gzip savings.
- All **16 Playwright traces**, JSON/HTML reports and browser console/network events were preserved.
  No captured console errors, page errors or failed/error-status network responses. Four dev-browser
  dual-binding warnings remain; Vite connection and Angular development-mode logs were informational.
- A **364-B** final copy of `/tmp/duely.ics` was retained, showing `ICS Download Test`, one event,
  `09:00`–`10:00` floating DTSTART/DTEND without `Z`/TZID. Both tests use the same temporary filename;
  this last-write copy is not separate evidence for each project. The suite still does not assert ICS
  contents, persisted timezone, collision results or exported recurrence; EN/DE datepicker/metadata/
  exclusion semantics remain P1W work. No full visual matrix or new semantic guards were claimed.
- Registry queries for all 44 locked direct versions exited 0, retaining peers/optional-peer metadata,
  engines, dist-tags and deprecation fields. Current deprecated direct versions are
  `@angular/animations@20.3.18` and `eslint@9.39.4`. `@eslint/js@9.39.5` has no deprecation flag in
  this refreshed response, correcting that claim in the preparation evidence; no target was installed.
- Complete audits have the same totals as the earlier dated research. They include propagated
  findings and are **not security clearance**. Root production audit does not represent an independently
  installed deployed server or an image scan. Override declarations/resolved glob/tar/yauzl/extract-zip
  paths were retained for later review, not altered. No clean install was attempted.
- Electron 34.5.8 is the installed **package** version only. `/app/node_modules/electron/dist/electron`
  is absent; the CLI throws `Electron failed to install correctly`. Embedded Node/browser versions,
  GUI, custom protocol, offline routes and packaging are **blocked/unverified**, not passed by G1c or
  bundle success. Earlier installer/GTK evidence remains historical; no extraction/install repair ran.

**Durable local evidence:** `.git/duely-p0-20261109-1748/` contains the copied source/manifests,
`identity.json`, `docker-environment.json`, `input.diff`, `commands.json` with command exits/timestamps,
raw stdout/stderr logs, complete audit/registry JSON, current and preserved historical failing-name
lists, per-failure details, payload/override/config comparisons, all traces/reports, browser events and
the download. These local artifacts are not committed or portable; this dated result is maintained
here and in the upgrade board. P0 is complete and execution is paused for explicit next-task approval.

---

### Regression-guard batch — P1 candidates, 2026-11-09

The user explicitly approved P1C/P1F/P1E/P1W. All four **test-only candidates are complete** in
`.git/duely-p1-20261109-batch/{c,f,e,w}/source`, with classified red guards. **At P1 completion** they
were not integrated and no combined full-suite baseline existed. The subsequently approved I1 record
below establishes that baseline. No production repair, dependency change/install, commit or push
occurred in either task. P0 and the historical baseline above remain intact.

**Identity and isolation:** HEAD `1546c4ff41056de41c4dd2b8c9c3b23899cc26d8`; four identical current
130-file inputs included approved uncommitted documentation. Input source-inventory SHA-256
`beeea981f919c61768823e12e4d99a0b1796f546ec6d8fbda8554e330b49f0e2`; input diff SHA-256
`54ca0ac29720d6d8b8bb528aa44b3130617cd2586c2d920218890bff82fc0900`. P0's image ID/lock hash and
44 direct installed versions were unchanged. Unique `duely-p1c/p1f/p1e/p1w:20261109` image aliases
point to that same image. All diagnostics ran in isolated one-shot Docker containers, with private
image-layer dependencies, per-candidate source links/caches/outputs and no shared dependency volume.
Builds/E2E remained serial within each candidate. No manual Node storage flags were used.

**Final commands and actual child-process exits:**

| Candidate / final logs | Commands in that candidate | Result |
|---|---|---|
| Every candidate | local `tsc --noEmit -p client/tsconfig.spec.json`; local ESLint on leased test paths | all exit 0; no lint errors/warnings |
| C v1 | `npm test -- --include client/app/DatesAndCollisions/CollisionDetector.spec.ts`, UTC and Berlin | each exit 1, **1F/4P (5)** |
| F v3 | `npm test -- --include client/app/creator/appointment-form/appointment-form.component.spec.ts --include client/app/creator/appointment-form/recurring-settings/recurring-settings.component.spec.ts`, UTC and Berlin | each exit 1, **2F/17P (19)** |
| E v4 | `npm test -- --include client/app/creator/appointments.service.spec.ts`, UTC | exit 1, **48F/17P (65)** |
| W v2 | local `tsc --noEmit --strict --skipLibCheck --target ES2022 --module commonjs --moduleResolution node e2e/app.e2e.spec.ts` | exit 0 |
| W v2 | `npm run test:e2e -- --trace on --reporter list,json,html --output /evidence/w/e2e-results-v2` | exit 1, **8F/14P (22)**, 0 skipped/flaky; **4F/7P per project** |

C/F set `TZ=UTC` / `TZ=Europe/Berlin`; E uses UTC. W's runner and both servers live in the same
container. Final raw logs, environment/commands/process exits and earlier attempts are retained per
candidate. Focused stderr contains C/E 0 icon messages and one storage warning; F 51 icon messages
and two storage warnings in each zone. These are harness messages, not reasons to weaken assertions
or predict a combined-suite count.

**New coverage and failure attribution:**

- C repairs both repeated-index-0 loops with cardinality and every date/reason, verifies the preserved
  raw 15-holiday 2032 union, and separately characterizes host-local collision time under UTC/Berlin.
  Bounded translated explicit exclusions check both dates and exclude a date outside UNTIL. The old
  holiday failed name remains (0 added/removed), but now all 15 dates expose the raw-midnight versus
  host-time mismatch; 14 were previously unchecked. Raw fixtures and current policy were not retuned.
- F uses real date/time/title input/change/blur events and input lifecycle, observes model validity,
  native adapter Dates, duration, exported form values, child alarm-array identity and rendered
  imperative OnPush recurrence summary. The assertion-free validation test now checks COUNT/UNTIL.
  Two newly failing names in both zones: backward end-date retains intended 22:00 start but receives
  23:00; saved UNTIL first reveal/reopening expects April 3, 2032 but receives empty input/null.
  Picker-selected UNTIL/model/public export passes. None of the old failed names disappear.
- E adds 43 independent `addAppointment()` → `getICalString()` → `getCollisions()` guards, preserving
  the old 19 failures and exposing 29 new failures. Semantic ICS assertions ignore generated UID/stamp
  volatility. The exact new failure families/fixtures/causes are recorded in the upgrade board's P1
  record and `attribution.json`; their complete partition is:

| E added failed family | Count | Cause |
|---|---:|---|
| MONTHLY/YEARLY forward/inverse weekdays on February 7, 14, 28 (2031/2032 fixtures) | 16 | Rejected ordinal byDay encoding; subsequent position checks remain masked until D1 repair |
| MONTHLY/YEARLY inverse workdays on February 20, 2031/2032 | 4 | Wrong month argument; BYSETPOS -1 instead of -7/-6 |
| DAILY/WEEKLY/MONTHLY/YEARLY COUNT exports without exclusions | 4 | Malformed empty `EXDATE:` |
| Literal floating sentinel | 1 | `TZID=floating`, not floating output |
| Repeated alarm content/trigger/repeat/interval | 1 | Numeric repeat rejected; package requires an object |
| Explicit UNTIL exclusions, February 8/9 | 1 | Exclusions silently missing from EXDATE/collisions |
| COUNT pre-exclusion set, in-set/out-of-set dates | 1 | `date.setHours is not a function` on serialized values |
| Bounded Augsburg holiday/name | 1 | `eventData.start.getHours is not a function` on serialized values |

Passing E guards cover simple/floating/explicit named/omitted zone/UTC, supplied exclusive all-day
boundaries, a single alarm and alias, date-only UNTIL serialization, forward workdays and last leap-
February workday. Known crashes remain real attempted export assertions, not `toThrow` acceptance.

- W now unconditionally requires the real timezone selector, saves/reloads Settings and checks named
  09:00/10:00 exports. Each execution retains its own downloaded ICS rather than a shared `/tmp` file.
  DAILY COUNT3 and real EN/DE April 6 exclusions replace panel-only/download-name/logging coverage.
  Both projects fail the same four scenarios: daily empty EXDATE; EN and DE exclusion download timeouts
  after export throws; German Material calendar day-label mismatch. Exclusion row/reason assertions
  are present but remain unreached until D1 repair. EN/DE metadata and field labels, English calendar
  labels, timezone persistence and simple downloads pass. Material locale/provider repair is proposed
  for A3's approval, not implemented or implicitly authorized by P1.

**Deliberate negative controls (not just nonzero totals):**

| Disposable mutation | Actual result | Previously passing guards killed |
|---|---|---|
| C second-date corruption; separately second-reason corruption | each exit 1, 4F/1P | indexed explicit exclusions, full host-time holiday array, bounded translated exclusions (three each) |
| F start-date listener bypass | exit 1, 3F/16P | real listener/duration |
| F clone child alarm array | exit 1, 3F/16P | blur/export alias identity |
| F remove parent recurrence markForCheck | exit 1, 3F/16P | rendered imperative recurrence summary |
| E v4 suppress public add | exit 1, 63F/2P | 14 passing public-flow guards and old add-appointment test |
| E v4 suppress alarm creation | exit 1, 49F/16P | single alarm action/trigger/description |
| W suppress Settings save | exit 1, 2F/0P | timezone persistence/named export on both projects |
| W corrupt downloaded summary | exit 1, 2F/0P | simple downloaded content on both projects |

All nine controls mutate isolated disposable copies only. `attribution.json` compares exact failed
names/causes against the canonical candidate and P0; no old failed unit name was removed. Repeated
`expect.soft` diagnostics are deduplicated by test name, not counted as separate failed tests (§7).

**Browser evidence and limits:** all 22 final traces, 12 Settings/calendar/exclusion PNGs and six
independent downloads (364-B simple, 454-B named, 407-B daily, one of each per project) are retained in
`w/e2e-results-v2/`. Four console errors occur only during real exclusions: production reports
`TypeError: n.setHours is not a function` in `dateWithoutTime` → export; dev captures generic ERROR
handles. No captured page errors or failed/error-status network responses. In the interactive browser,
dev timezone/EN/DE metadata/German calendar/COUNT3-exclusion generation were exercised; production
was checked only for accessibility/default English Settings. The automated suite covers both servers,
including the German calendar's English labels. Screenshots are functional context, not a full visual
matrix. Session-created `duely-p1w-browser` (published 14200/18000) was stopped; no containers remain.

**Downstream contracts:** the upgrade board's **P1E downstream contract inventory** separates RFC
5545 rules from observed behavior. Four product choices remain for explicit approval before affected
D1/D2 repairs: named wall components versus Date instants; omitted public timezone fallback versus
inheritance; selected UNTIL day's cutoff; inclusive versus exclusive UI all-day end. Current named
serialization is a characterization, not evidence of instant-preserving conversion or complete
VTIMEZONE interoperability. Standard COUNT counts before EXDATE subtraction (no implicit refill),
explicit floating does not inherit a calendar zone, supplied public all-day DTEND is exclusive, and
host-local holiday policy stays unchanged unless separately approved. UID/stamp byte equality is not
a contract. No unresolved policy was made green by changing Dates into strings or editing Z suffixes.

**Preservation/handoff:** all 130 frozen main input files and 11,145 protected artifacts were unchanged
before these completion records. Candidate changes are confined to five leased test files; main tests,
production source/manifests/lockfile, existing dist/cache/reports/screenshots/baseline, the limitations register
and `.DS_Store` remain untouched. `TODO-notes-he.md` was not read/copied/edited/staged. Each normalized
`candidate.patch` was inspected and `git apply --check` exited 0 without application. `identity.json`,
per-candidate `candidate.json`/`commands.json`, raw final logs, negative copies/logs, `attribution.json`,
`browser-events.json`, `ical-probe.json`, `quality.json` (hashes/exits/artifact inventory) and `finish.json`
retain local evidence. Only this guide and the existing upgrade board receive P1 main-tree edits.
P1 paused for separate I1 approval, which was subsequently received and executed below; local
candidate artifacts remain uncommitted and non-portable.

### Integrated regression baseline — I1 DONE, 2026-11-09

The user explicitly approved integration of P1C/P1F/P1E/P1W. Exactly the five leased test files were
integrated into the checked-out **`dev-v2` working branch**, without switching branches or committing.
Every file matches its approved candidate **byte-for-byte**; candidate patches, leases, hashes and
all nine effective negative controls were checked against retained P1 evidence before integration.
Controls were not rerun or production-mutated during I1. Its baseline, reproduced by B0 below, is **known red**.

**Input and execution identity:** unchanged HEAD `1546c4ff41056de41c4dd2b8c9c3b23899cc26d8`;
130-file input SHA-256 `8fc1f2b2fedf11c54ed1e5bcd2c169b973c351467566eca7375de64f81b4e1e1`;
input diff SHA-256 `6695217edcecf51706ba391973d7c25cb6570cbf9442976bfeebee8ae3396fe4`.
Measured integrated source SHA-256 `113b0054021998e0c6e2ea4a4bc6370f8c466e4677453b397aa2d15dd33bc9f0`
uses sorted path/content-hash/mode entries; it includes the completed P1 documentation but precedes
this I1 record. P0's image ID and lockfile hash remain unchanged; all 44 direct installed versions
match the lock across the three manifests. Node 26.13.0 / npm 11.20.0 / Linux arm64; no manual storage
flags. Gates used the unchanged `duely-p1e:20261109` image; `duely-i1:20261109` is the same image's
I1 handoff alias. No image rebuild/pull, dependency install or refresh occurred.

All execution ran **serially inside Docker**, from `.git/duely-i1-20261109-integration/source`, using
snapshot-local `/app/node_modules`, private image-layer dependencies and npm cache. The main
workspace and P1 evidence were read-only mounts. Probe outputs were task-specific `/tmp` paths;
distribution/cache/E2E outputs stayed in the isolated source/evidence tree. The Playwright runner and
both servers shared one container; no published ports or shared dependency volumes were required.

| Gate / retained log | Actual command inside the container | Result |
|---|---|---|
| G1/G1b/G1c/G2 | local `tsc --noEmit -p` app/server/Electron/spec configs | all exit 0, no diagnostics |
| E2E types | local `tsc --noEmit --strict --skipLibCheck --target ES2022 --module commonjs --moduleResolution node e2e/app.e2e.spec.ts` | exit 0 |
| G3 | unchanged strict compiler/template/injection configs; app/spec logs | 0 TS2322/TS2531, no suppressions |
| Lint | `npm run lint` | exit 0, **0 errors / 8 existing warnings** |
| G4 `units-UTC.log` | `TZ=UTC npm test` | exit 1, **55 failed / 70 passed (125)**; **7 failed / 10 passed files (17)** |
| C/F timezone check | `TZ=Europe/Berlin npm test -- --include` the three C/F test paths | exit 1, **3 failed / 21 passed (24)**; same three candidate failed names |
| G5 dev/prod probes | local `ng build --configuration development\|production --output-path /tmp/duely-i1-<mode>` | both exit 0, 0 budget warnings |
| G5 isolated distributions | `npm run build`, then `npm run build:prod` | both exit 0 |
| G6 `e2e.log` | `npm run test:e2e -- --trace on --reporter list,json,html --output /evidence/e2e-results` | exit 1, **8 failed / 14 passed (22)**, 0 skipped/flaky; both projects |

The unit suite adds **52 executing cases** over P0's 73 (C +2, F +7, E +43). All 24 P0 failed names
remain, with the two F and 29 E additions already classified by P1; the complete 55-name set equals
that union and every associated error matches the retained P0/P1 cause. **0 removed, 0 unexplained
names/causes.** C now diagnoses all 15 holiday-date mismatches rather than only index 0. The 31 added
failure families are the two form defects and the E partition above, not new integration defects.
Full output has 73 missing-icon messages (additional real form renders), 17 experimental Node storage
warnings, and no NG0xxx/NG8xxx diagnostics. No browser icon-registration failure is inferred from
these TestBed messages. The eight existing lint advisories and six production CommonJS specifiers
are unchanged from P0; no warning or budget was suppressed.

The new **deduplicated, whitespace-normalized** 55-name file is
`.git/duely-i1-20261109-integration/failing-names.txt`: md5 **`21fcb83db9ddf496dd1afddc24a40300`**,
SHA-256 `aa4a992f3774861b15ce58cebb01b91a8bd2dc41ab7111f1a3d731cb98dd5a00`.
It is a separate approved baseline, not a replacement of P0 or the migration capture. Extraction
strips ANSI/NUL, trims/collapses whitespace and sorts unique FAIL detail names; count must equal the
actual 55 failed tests. `attribution.json` retains every failed name/error and the P0 delta.

**Browser evidence:** project/test statuses exactly match P1W: per project one daily empty-EXDATE
failure, two EN/DE exclusion download timeouts and one German calendar-label failure. Later exclusion
row/date/reason assertions remain unreached. All 22 traces, 12 PNGs and six independent downloaded
calendars are retained. Four exclusion console errors match P1; production shows `setHours is not a
function`, dev captures generic ERROR handles. No captured page/network errors. This is a repeated
functional E2E run over both servers, not a passing suite, new interactive visual matrix or desktop acceptance.

**Contracts and limits:** I1 approval does not resolve the four recorded named-time/omitted-zone/
UNTIL/UI-all-day policy choices; they still require decisions before affected D1/D2 repairs. Explicit
floating, exclusive supplied public DTEND, pre-EXDATE COUNT and current host-local holiday behavior
remain as recorded by P1. No production behavior was repaired or expectation loosened. Security
audits/registry metadata and Electron extraction/launch/packaging were not rerun; P0's limitations
remain, with clean-install/runtime bootstrap reserved for separately approved B0.

**Preservation and handoff:** only these five tests and this guide/upgrade-board completion record
changed during I1. All 11,145 protected artifacts, unrelated documentation/`.DS_Store`, production
source, manifests/lockfile and historical/P0/P1 evidence are preserved. `TODO-notes-he.md` was excluded
without reading/copying/editing/staging it. `identity.json`, `input/`, `input.diff`, `integrated.json`,
`source/`, actual-exit `commands.json`, raw gate logs, `attribution.json`, `quality.json`, browser
artifacts/events and `completion.json` retain local evidence. `approved-source/` exports the same
measured application/test input plus these final documentation records, with its inventory/hash in
`completion.json`; it has no dependency tree and is not a commit. All session containers exited with
`--rm`. **I1 DONE; paused for explicit B0 approval.** No successor, commit or push occurred.

---

### Clean-install/runtime bootstrap — B0 DONE, 2026-11-09

The user explicitly approved B0. Exactly six bootstrap files changed: `Dockerfile`, `.dockerignore`,
root manifest/lockfile and Electron/server manifests; all match the verified isolated candidate
**byte-for-byte**. Application/test behavior, strict configs, build scripts and existing overrides
are unchanged. No desktop GUI/protocol/offline/packaging acceptance or production repair is implied.

**Identity:** unchanged `dev-v2` / HEAD `1546c4ff41056de41c4dd2b8c9c3b23899cc26d8`.
The 130-file approved I1 input inventory SHA-256 is
`919cd00ee749c32ca5d2fa9e8acc1a81f05a5b2720af96eca767a8fbb388202e`; input diff SHA-256
`996017f3cb971b52d9fa0506b997a5503e51cb575cf4da48ac51fc404595ad46`.
Measured/integrated source before B0 documentation:
`7e8fa415e5b81626ebe9f6ec68f433f7ae6e26db50c08fc2f246fd08d27b1e98`.
New generated lock SHA-256:
`9e29f5932170b9bc8cc0f00ff191129bbae26fabbe7d79e3781b644c1ce7de34`.
Only Electron **34.5.8 → 45.2.3** and electron-builder **26.8.1 → 26.18.1** changed among 44 direct
installed versions. Root Node typings remain unchanged; D4 still owns their tooling alignment.

**Provisioning:** `node:26-slim` availability/package engines were verified before building; selected
base digest `sha256:5adad64f9a1fca2d51972caa65983634c8a774eb300d72b20f7f2a0f60368072`,
Node **26.13.0**, npm **11.20.0**, Debian trixie/Linux arm64. All three engines now declare Node
`^26.0.0` / npm `^11.20.0`. Coordinator lock-only resolution used
`npm install --package-lock-only --no-audit --no-fund --engine-strict` (exit 0), with no force/peer
bypass or handmade lock nodes. Reviewed all 289 changed lock entries: 179 version/add/remove and
110 metadata-only. Desktop dependency/peer resolution and 14 shared node-gyp-hoist removals explain
the delta; 0 unexplained changes and 0 locked Node engine incompatibilities.

Clean development/builder installs use `npm ci`; production uses `npm ci --omit=dev`. Global CLI,
peer-bypassed fallback and ignored-script install were removed. Playwright **1.64.1** and its
provisioning/version assertion remain (Chromium/headless shell 1248, FFmpeg 1013). No host/shared
node_modules or dependency volumes were reused. `.dockerignore` excludes private `.git` evidence,
prohibited notes, Angular cache, historical screenshots and test/report outputs.

An earlier production build unexpectedly ran builder/runtime installs concurrently after a cache
assumption failed. Final runtime manifests copy from the completed builder **before** runtime `npm ci`,
enforcing stage sequencing. Earlier attempts/logs/images are retained, not presented as fully serial.
Accepted final rebuilt images:

| Image tag | Verified image ID |
|---|---|
| `duely-b0-development:20261109-v2` | `sha256:7d78d275ae998ae439f52b3e4cbb77b4ae434b62e8edd417a1e4d5a0e90456bf` |
| `duely-b0-production:20261109-v2` | `sha256:f30667814bb9d68e48380ade4e4a2b9642c78b821d49eb49cc72532c05275dd8` |

**Electron prerequisite verification:** Electron 45 lazily downloads on its first require. Initial
path-capture checks failed because download status text polluted the shell variable; explicit
`node -e "require('electron')"` provisioning before `node -p "require('electron')"` fixes that harness
issue without manual unzip, skipped scripts or yauzl override. Extracted executable
`/app/node_modules/electron/dist/electron` is executable, SHA-256
`b7052902b810a4d13b46a0abcedd73a3dc3c876ce96ae6674673299591a10297`.
`ELECTRON_RUN_AS_NODE=1` exits 0 and reports **Electron 45.2.3 / embedded Node 24.22.2 / Chrome
156.0.8078.80**, independently of container Node. `ldd` exits 0 with no missing libraries.
GTK3 3.24.49-3 (`libgtk-3-0t64`), Xvfb 21.1.16-1.3+deb13u4 and xauth 1.1.2-1.1 are installed.
This is actual extraction/library evidence, **not a BrowserWindow launch or B12 acceptance**.

**Final gate results:** all diagnostics ran in one-shot Docker containers; builds/E2E serially,
no published ports or manual Node storage flags. `commands.json` records all 15 actual exits.

| Gate | Actual container command | Result |
|---|---|---|
| Full tree / Playwright | `npm ls --all --json`; local `playwright --version` | both exit 0; Playwright 1.64.1 |
| G1/G1b/G1c/G2 / strict E2E types | same local TypeScript commands as I1 above | all exit 0; 0 strict-null diagnostics |
| Lint | `npm run lint` | exit 0; **0 errors / 8 existing warnings** |
| G4 UTC units | `TZ=UTC npm test` | exit 1; **55F/70P (125), 7F/10P files (17)** |
| C/F Berlin | `TZ=Europe/Berlin npm test -- --include` three C/F paths | exit 1; **3F/21P (24)** |
| Dev/prod probes | local `ng build --configuration <mode> --output-path /tmp/duely-b0-<mode>` | both exit 0; no budget warnings |
| Dev/prod distributions | `npm run build`, then `npm run build:prod` | both exit 0 |
| Both-project E2E | `npm run test:e2e -- --trace on --reporter list,json,html --output /evidence/e2e-results` | exit 1; **8F/14P (22), 0 skipped/flaky** |

Every unit failed name/error and E2E project/test/status/known cause matches I1: **0 new, removed or
unexplained failed names/causes**. These remain classified red suites. Separate B0 normalized
`failing-names.txt` retains md5 **`21fcb83db9ddf496dd1afddc24a40300`**, SHA-256
`aa4a992f3774861b15ce58cebb01b91a8bd2dc41ab7111f1a3d731cb98dd5a00`.
73 TestBed icon messages, 17 Node storage warnings, no NG0xxx/NG8xxx diagnostics and the same six
production CommonJS specifiers remain; no warning suppression. All 22 traces, 12 PNGs and six
independent calendars are retained. Four known exclusion console errors, no captured page/network
errors; later exclusion assertions remain unreached. No new interactive visual matrix was run.

**Production image smoke:** uid **1000 (`node`)**, matching lock and all 20 root runtime direct
versions; `npm ls --omit=dev --all --json` exits 0. Electron/local/global development CLI are absent.
Eight 200 responses cover root, one actual JavaScript asset, `/creator`, `/settings`, `/about`,
`/legal`, EN/DE JSON. Actual `<rac-root>` markup is checked after correcting the first harness's
`<app-root>` assumption; JavaScript content type is verified and HTML fallback rejected.
`/creator` is an HTTP SPA fallback check, not an accepted Angular route. The child server was stopped
with SIGTERM. **Compose's curl healthcheck remains unchanged/unverified for C1.**

**Residual installation/security limits:** npm 11.20 `allowScripts` warnings remain, but lifecycle
logs prove watcher/electron-winstaller/lmdb/both esbuild scripts ran and exited 0. `ignore-scripts`,
`legacy-peer-deps` and `force` are false. Optional msgpackr-extract exited 1 and was omitted; both I1
and B0 lack native acceleration and pass a JavaScript round-trip. No scripts were silently skipped,
no blanket script approval or speculative native-toolchain repair was made. Install audit summaries
were full **76 (5 low/41 moderate/24 high/6 critical)** and production **16 (3/5/7/1)**; these are not
complete reviewed audit deltas, security clearance, an image scan or A1 completion.

**Preservation/handoff:** all 11,145 protected artifacts and unrelated documentation/`.DS_Store`
are unchanged; host dependencies and existing distributions/caches/screenshots/reports were not used
or mutated. Finalization rechecks 5,009 retained P0/P1/I1 evidence entries. Prohibited notes were not
read/copied/edited/staged. Only six bootstrap files and this guide/upgrade board changed during B0.
`.git/duely-b0-20261109-bootstrap/` retains frozen input/candidate, metadata/lock review, npm lifecycle
logs, build-history exports (including failed attempts), `measured-v2.json`, actual-exit `commands.json`,
`quality.json`, `attribution.json`, browser evidence/events, `production.json`, `integrated.json` and
`completion.json`. `approved-source/` exports the measured application/tests/bootstrap plus final
records, with its inventory/hash in completion; local evidence is not a commit or portable checkout.
All session containers exited with `--rm`. **B0 DONE; paused for explicit A1 approval**, without staging,
commit, push or successor work. Four calendar policy choices and B12 desktop acceptance remain pending.

### Reviewed bounded security refresh — A1 DONE, 2026-11-10

The user explicitly approved A1 only. Exactly three files changed in main: root `package.json`,
`package-lock.json` and `server/package.json` — integrated as a **pure coordinator transfer** (main was
asserted to be pristine B0 state first, then the files were copied from the verified candidate and
proven byte-identical to the measured image source). No source, test, config or Dockerfile change.

**Patch set (all registry metadata verified in Docker):** exact pins Angular framework seven +
`compiler-cli` 20.3.35, `@angular/build`/`@angular/cli` 20.3.42, `compression` 1.8.2 (root and server),
`concurrently` 9.2.5, `rimraf` 6.1.4; override `glob` `^13.0.6` → `^14.0.4`. `tar` `^7.5.22` unchanged;
Material/CDK untouched; no calendar/holiday resolution and no majors hidden in the patch label.
New generated lock SHA-256:
`aee15fa3c132635869c3b56a51a737e8d982630f9368112a5468284fa8c85f90`.

**Lock resolution honesty:** plain and explicit-spec `npm install --package-lock-only --engine-strict`
both failed ERESOLVE — npm 11 cannot incrementally move the peer-coupled Angular set out of the B0 lock
(stale placements pin each other via exact peers). The recorded workaround prunes exactly the 14 stale
top-level lock entries (13 targets + `glob`) so npm re-places them from the staged manifest while
reusing every other entry (`lock-pruning.json`). The lock is still fully npm-generated; no
`--force`, `--legacy-peer-deps` or handwritten nodes. Result: 94 changed entries (91 version, 3
metadata-only), 0 changes outside the reviewed closure, 0 engine failures.

**Audit delta (not security clearance):** full **73 (5/38/24/6) → 48 (4/28/13/3)**; production
**16 (3/5/7/1) → 8 (3/2/2/1)**. Cleared: compression, concurrently + shell-quote, rimraf, glob, the
Angular framework set, `@angular/build` and transitively **piscina (critical) + vite (high)**.
Explicitly unresolved: `@angular/cli` **moderate** remainder (advisory DB shift 2026-11-10, range
≤ 22.1.0-rc.0 via pacote/minimatch, fix only in future major 22.2.6 — the previous ≤ 20.3.39 high
advisory is cleared) → A3; tinypool/vitest critical → A3/A2; proxy-addr critical → C1; date-holidays
low → D3; electron-builder chain and typescript-eslint remain pre-existing deferred paths.

**Images (unchanged B0 Dockerfile, candidate context):**

| Image tag | Verified image ID |
|---|---|
| `duely-a1-development:20261110` | `sha256:15bc87a7e5cb7080e216471bda2bd451d23c91deffeae294c58f50e67e7ebf7b` |
| `duely-a1-production:20261110` | `sha256:c06a7398a98371ec1623fc7ceaba2235efb4cc074c773920755d8ed69a998358` |

`measure` proved only the three manifest/lock files changed, all 44 direct installed versions match
the lock, and every reviewed target is installed at its pinned version.

**Gate results:** all 15 gates ran in the A1 development image. The 12 green gates exit 0 (dependency
tree, Playwright 1.64.1, four tsc configs, strict E2E types, lint 0E/8W, four builds, no budget
warnings); the three classified red gates exit 1 as before: units **55F/70P (125)**, Berlin focus
**3F/21P (24)**, E2E **8F/14P (22), 0 skipped/flaky**. Attribution vs B0 is **exact** — identical
failed names (md5 `21fcb83db9ddf496dd1afddc24a40300`, SHA-256
`aa4a992f3774861b15ce58cebb01b91a8bd2dc41ab7111f1a3d731cb98dd5a00`) and identical causes, 73 icon
messages, 17 storage warnings, 0 NG0xxx/NG8xxx, 0 strict-null diagnostics, same six production
CommonJS specifiers, all 22 traces/12 PNGs/6 calendars retained, 4 known console errors, 0 page/network
errors. **0 unexplained regressions.**

**Production smoke:** uid **1000 (`node`)**, compression 1.8.2 installed, no Electron/CLI in
production node_modules, eight 200 responses with `<rac-root>` markup, and the root document answered
**`Content-Encoding: gzip`** — compression 1.8.2's middleware acceptance evidence. Compose's curl
healthcheck remains unchanged/unverified for C1.

**Preservation/handoff:** all 11,145 protected artifacts, historical P0/P1/I1/B0 evidence and the
prohibited notes remain untouched (finalization rechecks them). `.git/duely-a1-20261110-refresh/`
retains frozen input/candidate, registry/audit queries, lock pruning/resolution/review, measured
identity, 15 actual-exit `commands.json` plus logs, `attribution.json`, `quality.json`,
`summary.json`, browser evidence, `production.json`, `integrated.json` and `completion.json` with the
exported `approved-source/`. All session containers exited with `--rm`. **A1 DONE; paused for explicit
A3 + C1 + D3 batch approval**, without staging, commit, push or successor work.

### Lint/export/tooling batch and I3 integration — DONE, 2026-11-10

A5 (ESLint 10.14.0 / `@eslint/js` 10.0.1 / typescript-eslint 8.72.2), D1 (ical-generator 11.1.3 plus the
boundary/ordinal contract repairs) and D4 (sass 1.108.1, tslib 2.9.1, zone.js 0.16.3, `@playwright/test`
1.65.0, esbuild 0.28.2, concurrently 10.0.7, `@types/node` 26.6.6) each ran as an isolated candidate on
its own image. **I3** then integrated them in the approved order onto five paths — the three D1 source
files plus the two manifests — because A5 and D4 carry only the shared CR-1 `appointments.service.ts`
repair, which D1's copy already contains verbatim.

**The target after I3** (kept as history; the current target follows it, §5 keeps the older partitions
as history):

| Metric | I3 integrated value |
|---|---|
| Units (`npm test`, UTC) | **4 failed / 122 passed (126)** over **4 failed / 13 passed files (17)**, failing-name SHA-256 `eb0f981c49e1f5ff180cf8f3f6836ca95d29a0ceec8bc00d6c3d3bb32f90b50d` |
| Focused C/F Europe/Berlin | **3 failed / 21 passed (24)** with the same three names |
| E2E | **20 expected / 2 unexpected**, 0 skipped, 0 flaky, both projects |
| Lint | **0 errors / 7 warnings** (the same `no-deprecated` set) |
| Export contracts | 10 calendars: 2 daily without `EXDATE`, 4 exclusion with exactly one wall-clock value, 2 floating with a bare `DTSTART` |
| Production initial | **2.41 MB / 388.77 kB** gzip, no budget warning |
| Full / production audit | **24 / 4** advisories, dependencies 995 → **946** |

- **Why 48 failures disappear:** D1's repairs make the floating sentinel, empty `EXDATE`, ordinal
  `BYDAY`/`BYSETPOS`, alarm `repeat` and serialised-date expectations pass. The four residual failures
  are the accepted A2 ones outside this batch (2032 holiday oracle, CreatorComponent `saveText`,
  AppointmentForm 22:00, RecurringSettings UNTIL) and stay **red on purpose**.
- **Why E2E improves without a test edit:** the six public export guards in `e2e/app.e2e.spec.ts` flip
  because the production serializer now emits the shapes they assert; the two remaining failures are the
  baseline German Material calendar labels. The four A2 `setHours is not a function` console errors are
  **gone** (console errors 4 → 0).
- **Lock and images:** one lock re-resolved from the A2 seed (`e3ec2aea…`, 996 packages) to
  `6d867cc3…` (947 packages); 165 changed entries = 61 A5 + 2 D1 + 102 D4, 0 unexplained, re-resolve a
  byte-identical fixed point, a single `moment-timezone` 0.6.6. Image
  `duely-i3-development:20261110` = `sha256:b358ac0d17c7c5be8c01c197020fea1605b31c82381aa3d729dfa9e44f9333ae`
  runs Node v26.13.0 / npm 11.20.0 with Playwright 1.65.0 and Chromium 1254; all 646 declared
  `engines.node` ranges accept the interpreter.
- **Accounting:** 86 interaction deltas, **0 unexplained / 0 unused** (51 unit rows, 14 web rows,
  18 artifact rows, 2 build-warning rows, 1 browser row); PNG byte changes are capture noise, proved by
  a second E2E run of the same image. The holiday oracle is delta-free against A2 in UTC and
  Europe/Berlin.
- **Evidence:** `.git/duely-batch-20261110/{a5,d1,d4}/record.json` for the candidates and
  `.git/duely-batch-20261110/i3/` for the integration (`record.json`, `completion.json`,
  `merge-plan.json`, `integrated.diff`, `approved-source/`, lock/audit/oracle reports, 16 command logs,
  E2E results with the control run). Uncommitted and unstaged; **paused for D2 + B12 approval**.

### Date-library migration and D2 integration — DONE, 2026-11-10

D2 replaced Moment with **`date-fns` 4.4.0 + `@date-fns/tz` 1.5.0** — the user's decision, which
supersedes the plan text's Luxon wording after two measured feasibility probes (`ical-generator` 11.1.3
accepts a native `Date`; `@date-fns/tz`/`Intl` offsets agree at Berlin 2126/2200 and in negative,
non-hour and southern zones). It ran as one candidate on its own image and was integrated into the
working tree on 24 paths: 18 client files, both manifests and four new modules (`shared/wall-clock.ts`,
`shared/time-zone-names.ts` + spec, `creator/alarm-trigger.ts`).

**The current target for this working tree** (§5 keeps the older partitions as history):

| Metric | D2 integrated value |
|---|---|
| Units (`npm test`, UTC) | **2 failed / 130 passed (132)** over **2 failed / 16 passed files (18)** — the six new `time-zone-names` tests are added, two D2 repairs leave the red set |
| Focused C/F Europe/Berlin | **1 failed / 23 passed (24)**, only the 2032 holiday oracle |
| E2E | **22 expected / 0 unexpected**, 0 skipped, 0 flaky, both projects; a control run of the same image repeats 22/0/0/0 |
| Lint | **0 errors / 7 warnings** (the same `no-deprecated` lines) |
| Export contracts | 10 calendars line-identical after ignoring generated `UID`/`DTSTAMP`; guard families unchanged |
| Production initial | **2.46 MB / 399.41 kB** gzip, no budget warning (budget still 2.55 MB) |
| Full / production audit | **24 / 4** advisories, dependencies 946 → **948** |

- **Why two failures disappear:** the stale-start guard (`appointment-form.component.ts` re-reads the
  start after the same-month day correction) and the UNTIL hydration guard
  (`recurring-settings.component.ts` → `pickerDayFromWallValue`) are now repaired, in UTC and in
  Europe/Berlin. The residuals are the accepted ones outside the batch; `MAT_DATE_LOCALE` plays no part
  in the unit red set.
- **Why E2E reaches 22/0:** `app.config.ts` provides `MAT_DATE_LOCALE` from the saved language, so the two
  German Material calendar guards see German `aria-label`s. `e2e/app.e2e.spec.ts` is unedited.
- **Date oracle:** 25 instants × 6 zones = 150 offsets checked against `Intl.DateTimeFormat` in the
  Moment image and again in the D2 image (**0** mismatches); the 13 historical Berlin rows, both sides of
  the 2031/2035 transitions, `America/New_York`, `Asia/Kolkata`, `Australia/Lord_Howe`, `Pacific/Kiritimati`,
  `UTC` and three aliases hold; the default UNTIL is a date-only `2126-11-10`; leap projection gives
  `2025-02-28` (+1 y) and `2124-02-29` (+100 y); the four alarm offsets are identical to Moment's,
  including the calendar-day drift across the spring transition.
- **Lock and images:** one lock re-resolved from the I3 seed (`6d867cc3…`, 947 packages) to
  `4e6a0264…` (949 packages): exactly two added entries (`date-fns`, `@date-fns/tz`), none removed, one
  changed (root `dependencies`). The re-resolve is a byte-identical fixed point. The Moment closure is
  exactly `moment` 2.30.1 + `moment-timezone` 0.6.6, owned by `caldate` 2.1.0 under `date-holidays`.
  Image `duely-d2-development:20261110` =
  `sha256:ad2c92221351fc063469f1cf0ed16622668cdfbe3680165107158928671e0eec` runs Node v26.13.0 / npm 11.20.0
  with Playwright 1.65.0 and Chromium 1254; 46 direct versions match the lock and all 646 declared
  `engines.node` ranges accept the interpreter.
- **Payload, measured per file in both images:** distribution tree 15,113,578 → 15,584,276 B (+470,698,
  of which `main.js.map` +353,182 and `main.js` +114,123), ten JS chunks 934,380 → **954,618** B gzip
  (+20,238), production initial 2.41 → **2.46 MB** / 388.77 → **399.41 kB**. No gzip saving is claimed;
  the growth is date-fns' imported format/parse/addYears surface plus `TZDate`, and the production build
  still reports `moment-timezone` through `caldate/src/CalDate.js`.
- **Build/lint/audit:** production CommonJS specifiers are `deepmerge`, `file-saver`, `moment-timezone`
  (the `moment` bailout is gone); 0 lint errors and the same 7 warnings; audit 24 full / 4 production,
  unchanged in composition; no `as any`, `@ts-ignore`, `NO_ERRORS_SCHEMA`, budget or config change.
- **Accounting:** 27 interaction deltas, **0 unexplained / 0 unused** (4 unit/Berlin rows, 2 web stats,
  17 artifact rows — 10 `.ics` files differing only in `UID`/`DTSTAMP` and 7 PNGs —, 2 build-warning and
  2 payload rows), plus 10 explained new attachment copies. The one deterministic German screenshot is
  byte-identical to the control run; the other six PNGs are capture noise proved by it.
- **Evidence:** `.git/duely-batch-20261110/d2/` (`identity.json`, `candidate/`, lock review and
  resolution logs, `measured.json`, `engine-strict.json`, 16 command logs and `commands.json`,
  E2E results with the control run and both reports, the Moment and date-fns oracle dumps plus
  `date-oracle-delta.json`, `ics-semantic.json`, payload dumps with per-file listings, `quality.json`,
  `attribution.json`, `summary.json`, `integrated.diff`, `approved-source/`, `completion.json`).
  Uncommitted and unstaged, 11,145 protected artefacts unchanged; **paused for B12 approval**.

### Desktop protocol, launch and packaging acceptance (B12) — DONE, 2026-11-10

The desktop is no longer launched from `file://`. `electron/main.ts` registers the privileged
`app://duely` scheme before `ready`, installs the handler on `session.defaultSession` after `ready` and
before the window exists, and serves only `GET app://duely/…` from `dist/electron/static/browser`
through `net.fetch(pathToFileURL(…))` so Chromium assigns the media types. Request paths are decoded
once and rejected (`400`) on NUL, backslash, encoded separators or dot segments and on any lexical
escape; the resolved file must also survive `realpath` containment, so a symlink inside the root cannot
be served. A missing file **with** an extension is `404`; a path without one is the SPA route fallback
and returns the same document as `/`. `angular.json` sets `baseHref: "/"`, so the emitted document
carries `<base href="/">` before every script and link for **both** targets — this is what closes
the old `file://` hazard.

The whole acceptance is scripted and Docker-only; nothing runs on the host:

```bash
cd .git/duely-batch-20261110/b12
./run.sh build      # development + production images from candidate/Dockerfile
./run.sh init       # freezes identity against the accepted D2 record (134 files, 4 reviewed paths)
./run.sh measure    # image == candidate, 46 direct versions, Electron/Chromium/ldd facts
./run.sh gates      # 16-command battery, E2E twice, distribution snapshot
./run.sh payload    # per-file distribution listing
./run.sh web        # production image: server, deep paths, base href, assets, dictionaries
./run.sh desktop    # Xvfb + CDP: window, routes, protocol probes, console/network
./run.sh package    # arm64 AppImage + deb into an isolated output, payload and launch checks
./run.sh analyze    # attribute every delta against D2
./run.sh finalize   # copy the measured candidate into the working tree
```

**Container facts this recipe depends on.** `desktop` and `package` run with
`--security-opt seccomp=unconfined`, because Docker's default seccomp profile blocks the namespace
clone Chromium's sandbox performs; that is a container restriction, not an application setting. The app
itself is started **as uid 1000** under its own Xvfb display, never with `--no-sandbox`. Electron ships
`chrome-sandbox` as `0755`; the desktop step arms it `4755 root:root` (SUID sandbox) and proves a root
launch is still refused, while the packaging step applies the deb `postinst` policy (namespace branch
`0755` when `unshare --user true` works, SUID branch otherwise). **Do not use Playwright for the desktop
window:** its launcher appends `--no-sandbox`, which would hide the property under test; the harness
drives the renderer over the DevTools protocol instead. The deb target needs `xz-utils` + `binutils`
and the AppImage inspection needs `zlib1g-dev`, so the development stage installs them.

**Recorded results (image `duely-b12-development:20261110` / `duely-b12-production:20261110`):** 16/16
gates at the expected status — units **2F/130P** (132 in 18 files), Berlin **1F/23P**, E2E **22/0**
twice, lint **0E/7W**, production initial **2.46 MB / 399.41 kB**; desktop **44** checks (800×600,
uid 1000, `--enable-sandbox`, seven route states including the empty-storage redirect and a deep
unknown path, **19** protocol probes, **34** local `app://` requests and **0** HTTP(S) requests);
web **39** checks over the shipped Express build; packaging **24** checks — AppImage **127,595,082 B**
and deb **97,278,640 B**, 25 shipped client files (2,674,968 B) byte-identical to the build, deb control
fields and `postinst`, AppImage unpacked with its own `--appimage-extract`, unpacked tree launched as
uid 1000 (`Seccomp: 2`, `NoNewPrivs: 1`); payload 15,596,974 B (+12,698 B, fully attributed); **26**
explained deltas and **0** unexplained. macOS/Windows packages remain unverified. Evidence:
`.git/duely-batch-20261110/b12/` (`desktop.json` + `desktop-shots/`, `packaging.json` + `packaged/`,
`web.json`, `quality.json`, `artifact-review.json`, `completion.json`).

**Scope update (user, 2026-11-10).** The project does not need AppImage packaging: the `deb` is the
artifact to keep and ship, the AppImage above stays as measured evidence for this record, and a later
batch does not build one without an explicit request. macOS packaging is the deferred task **M1**,
row **L-PLATFORM-01** in [LIMITATIONS](LIMITATIONS.md); it needs a macOS host, runs interactively with
the user, and no current approval authorizes it.

### Combined-snapshot verification (I4) — DONE, 2026-11-10

I4 rebuilt the **combined** tree instead of merging the two parents: D2's 24 paths and B12's 4 had
already been integrated one after the other, so this battery froze the 134-path working tree and
rebuilt it from scratch (`duely-i4-development:20261110` / `duely-i4-production:20261110`). This is the
snapshot E1 must review; nothing ran on the host and nothing was committed.

- **Source parity:** every gated file is byte-identical to B12's measured candidate. Only four
  documents differ — `README.md`, `docs/TODO_UPGRADES.md`, `docs/TESTING_GUIDE.md` and
  `docs/dep-graph.mmd` — and no gate command reads any of them. The candidate equals the working tree
  file by file, modes included.
- **Same results on the rebuilt snapshot:** 16/16 gates at the expected status, units **2F/130P** and
  focused Europe/Berlin **1F/23P** with the same names, E2E **22/0** twice with an identical
  specification set, lint **0E/7W**, lock `4e6a0264…` and all **46** direct versions equal to B12's
  record.
- **Payload byte-identical:** 15,596,974 B over 53 files with **0** per-file deltas, production
  initial 2.46 MB / 399.41 kB, the same six CommonJS bailout lines. A byte-identical shipped tree is
  why the screenshot differences below cannot be application behaviour.
- **Desktop and web re-proved:** 44 desktop checks (800×600 as uid 1000 **without** `--no-sandbox`,
  `Seccomp: 2` / `NoNewPrivs: 1`, root launch still refused, 7 route states, 19 protocol probes,
  34 local and 0 external requests) and 39 web checks in the production image.
- **Packaging is deb-only, per the scope update above:** 17 checks. `duely_2.0.0_arm64.deb` is
  **97,278,628 B**, 12 B under B12's archive while the payload, control block and 2,855 B `postinst`
  are identical field for field (archive metadata); the unpacked tree launches
  `app://duely/settings` under Electron 45.2.3. No AppImage is built; macOS/Windows stay with M1
  (L-PLATFORM-01 and L-PLATFORM-02).
- **Attribution:** 31 deltas and **0 unexplained** — 20 calendars that differ only in generated
  `UID`/`DTSTAMP`, 7 capture-noise PNGs and the 4 documents; 0 payload, unit, web or build-warning
  deltas. Three PNGs are fresh control-run noise; the other four already differed between B12's own
  run and its control run (two oscillate between two states), so they are renderer capture, not
  behaviour — every assertion on those pages passes and the payload is byte-identical.
  `diff-crops/` keeps the differing regions.
- **Evidence:** `.git/duely-batch-20261110/i4/` (`identity.json`, `candidate/`, `measured.json`,
  16 command logs plus `commands.json`, both E2E runs with reports and `e2e-results/`,
  `dist-electron.json`, `payload-files-i4.json`, `desktop.json` + `desktop-shots/`, `web.json`,
  `packaging.json` + `packaged/` and `packaging-postinst.sh`, `quality.json`, `attribution.json`,
  `summary.json`, `diff-crops/`, `integrated.diff`, `approved-source/`, `completion.json`).
  Uncommitted and unstaged, 11,145 protected artefacts unchanged;
  **paused for E1 approval**.

### Risk-focused review and runtime verification (E1) — DONE, 2026-11-10

E1 reviewed the I4 snapshot instead of rebuilding it: `init` re-verified all 134 paths against
`i4/identity.json` and proved the image source equals the I4 candidate file by file, with the two
documents I4 wrote after its own finalize as the only drift. Nothing was committed or staged.

- **Review verdict:** one read-only reviewer covered the four risk areas in a single pass — protocol
  boundary, ICS/date semantics, long-range time zones and installer/override choices — with **0 critical
  and 0 high** findings. `review-findings.json` holds the evidence and states what was not covered: no
  historical visual matrix, no macOS/Windows artifact, and no advisory or container scan (E2).
- **One medium finding, repaired in E1a:** a new appointment inherited a stored legacy time-zone alias
  (`US/Eastern`) from Settings, but the advanced-settings select was built for `floating` on
  `ngOnChanges` and never rebuilt on `ngOnInit`, so the alias had no matching option. The value was kept
  and exported unchanged (`TZID=US/Eastern`); before D2 the select listed `moment.tz.names()`, aliases
  included. `ngOnInit` now sets the stored zone first, rebuilds the list for it and creates the form with
  that value, and a regression spec stores the alias and asserts the option, the selected value and the
  unchanged appointment model.
- **Gates unchanged:** 16/16 at the expected status — units **2F/130P**, focused Europe/Berlin
  **1F/23P**, E2E **22/0** twice, lint **0E/7W** — and no gate command changed a source file.
- **Real desktop interactions, 87 checks at 800×600:** English and German label sets from the
  dictionaries, save of `de` + `Europe/Berlin` surviving a reload, cancel discarding an unsaved
  `America/New_York`, switching to `en` + floating, filling the form, expanding recurrence from `NEVER`
  to `DAILY`/`COUNT 3`, a floating export of `DTSTART:20320405T090000` / `RRULE:FREQ=DAILY;COUNT=3;
  INTERVAL=1`, a second form added and removed, a named-zone export with
  `DTSTART;TZID=Europe/Berlin:20320405T090000` and `DTEND;TZID=Europe/Berlin:20320405T100000` and no
  floating start, and clicked `legal`/`about`/`/` lazy routes — with 34 local and **0** external
  requests. The window ran as uid 1000 without `--no-sandbox`, the helper is `4755 root:root`, the
  renderer carries `--enable-sandbox`, and a root launch is still refused (status 133).
- **Behaviour the run documented rather than changed:** `MAT_DATE_LOCALE` is resolved when the first
  date picker is created, so a language change needs one reload before typed dates parse as `en-US` (the
  export proves the parsed day); the named-zone export emits `TZID` parameters without a `VTIMEZONE`
  block, the accepted residual behaviour; and the remove button's click bubbles to the card-header
  toggle, collapsing the survivor — the same template at `HEAD`, with removal itself leaving one
  appointment and no remove button.
- **Manifest reconciliation:** all three manifests accept the measured build runtime (Node 26.13.0 / npm
  11.20.0). Electron 45.2.3 embeds Node 24.22.2 / Chromium 156.0.8078.80, which `engines` neither covers
  nor can cover — the embedded runtime is pinned by the `electron` devDependency — while the packaged
  main process requires only `electron`, `fs`, `path` and `url`, all present in that runtime, and
  targets ES2022. The root lock covers the root manifest only; `server/` and `electron/` are not
  workspaces (`manifests.json`).
- **Sandbox provenance:** the `Seccomp: 2` / `NoNewPrivs: 1` values in the I4 note come from the unpacked
  deb's renderer (`i4/packaging.json`, `rendererSandbox`), not from the development launch that
  `i4/desktop.json` records. E1's run adds the development-side proof — `4755 root:root` helper,
  `--enable-sandbox` on the renderer process, a root launch refused with status 133 — so the packaged and
  the development launch are each covered, by different runs.
- **E1a repaired both actionable findings:** the alias list/control above, and `electron/package.json`
  `build.linux.target` reduced to `["deb"]`, the only artifact every measured build ships. 8/8 gates at
  the expected status — units **2F/131P** over the same `2F/16P` files, Berlin 1F/23P, E2E **22/0**, lint
  **0E/7W** — with the three failing attempts kept beside the passing run (an `any` in the new spec, a
  wrong expected file count in the runner, a one-shot write collision).
- **Platforms and evidence:** Linux arm64 in the container images is tested; macOS (L-PLATFORM-01)
  and Windows (L-PLATFORM-02) stay unverified. Evidence in `.git/duely-batch-20261110/e1/` (`identity.json`,
  `identity-gates-image.json`, `image-rebuild.json`, `protected-before.json`, `measured.json`,
  `manifests.json`, 16 gate logs with `commands.json`/`gate-status.json`, `dist-electron.json`, both E2E
  runs with reports and `e2e-results/`, `desktop.json` + `desktop-shots/`, `review-findings.json`,
  `completion.json`) and `.git/duely-batch-20261110/e1a/` (`gate-status.json`, eight gate logs,
  `repair.json`, `completion.json`, the failing attempts). 11,145 protected artefacts unchanged;
  **E2 next**.

### Clean reproduction and final audit (E2) — DONE, 2026-11-11

E2 rebuilt everything instead of trusting the earlier images: the accepted working tree was frozen into a
`source/` directory (the same 134 paths, 1,377,560 B, HEAD `1546c4ff`, 61 modified paths, nothing staged),
and both images were built from it with `docker build --no-cache`. The image build is therefore the fresh
peer-respecting install, and `identity` proves it file by file: every one of the 134 source files matches
the image, `RUN npm ci` appears in the builder and development stages with no `.npmrc`, no
`--legacy-peer-deps` and no `--force`, `npm config get legacy-peer-deps` reads `false`, and only the two
known install deprecations (`boolean@3.2.0`, `rimraf@2.6.3`) are reported. The development stage installed
800 packages in 46 s and Playwright 1.65.0 with Chromium 158 in 104 s; the production stage installed 117
packages.

- **Gates 16/16 at the expected status:** units **2F/131P (133)** over **2F/16P (18)** with exactly the
  two accepted failing names, Europe/Berlin **1F/23P (24)**, E2E **22/0** twice, lint **0E/7W**, negative
  control 2, and no gate mutated a measured file.
- **Distribution:** 31 files / 2,766,079 B against I4's 2,766,019 B. The drift allowlist holds: only
  `package.json` (−21 B, the E1a `["deb"]` target) and `static/browser/*` (main +81 B, two renamed lazy
  chunks) moved; `index.js`, `index.js.map` and the Node-side bundles are byte-identical.
- **Payload listing (`payload`):** the same 53-file development listing I4 measured, 15,597,528 B
  (+554 B), reproduced in a container whose `dist/` started empty. The only moved files are
  `server/static/browser/main.js` and `main.js.map` — the component E1a changed; every other file keeps
  both its byte count and its gzip size, which is what pins them to the accepted content.
- **Packaging (`manifests`):** `electron/package.json` declares the deb only, `electron-builder` produces
  exactly `duely_2.0.0_arm64.deb` (97,278,672 B) plus its own artefacts and no AppImage, the control
  fields are duely/2.0.0/arm64/MPL-2.0 with the accepted `Depends`, the shipped client tree and bundle
  are the ones this container built, and the `postinst` is byte-identical to I4's. The step also asserts
  one node per declared dependency for all three manifests and that `docs/dep-graph.mmd` matches.
- **Audits:** full tree `0C/4H/17M/3L = 24`, identical to the accepted I3 set, the four highs being
  transitive tool findings; `--omit=dev` `0C/0H/1M/3L = 4`; the audit inside the production image also
  `0 critical / 0 high`. Both overrides remain effective (single hoisted `glob@14.0.4`, `tar@7.5.22`).
- **Container scan:** trivy on the production image reports **0 critical** and 54 high — 48 Debian
  base-package rows and 6 in `undici@6.28.0`/`brace-expansion@5.0.9` under
  `/usr/local/lib/node_modules/npm`, i.e. inside the base image's npm, not in the shipped dependencies.
  `docker scout` needs a Docker ID login here and its refusal is recorded next to the trivy output.
- **Server smoke:** the production image answers HTTP 200, recorded with its image ID.
- **Evidence:** `.git/duely-batch-20261110/e2/` — `snapshot.json` + `source/`, `identity.json`,
  `build-development.log`, `build-production.log`, `gate-status.json` + 16 gate logs + `commands.json`,
  `dist-electron.json`, `manifests.json` + `packaging-builder.log` + `packaged/`, `payload-files-e2.json`,
  `audits.json` + both audit JSONs, `audit-deployed-server.json`, `scan-production.json`/`.log`,
  `scan-scout-probe.log`, `server-smoke.json`/`.log`, `completion.json`, and the attempt directories that
  keep each harness mistake beside its passing run. The finalize records 62 modified paths — the 61 it
  froze plus `INSTALL.md`, which E2 itself corrected — with nothing staged. **R1 next.**

### Documentation refresh and post-cycle assurance (R1, R2) — DONE, 2026-11-11

R1 refreshed the README and deliberately added no version table; the regenerated dependency graph was
byte-identical to the committed `docs/dep-graph.mmd` (`bfd0cf99…`), so the manifests had not moved.

R2 followed on the user's request to re-check actuality, compatibility and security. It stayed
read-only until the verdict was accepted, then applied as a **lockfile-only** change —
`npm audit fix --package-lock-only` with `package.json` byte-identical and exactly ten transitive patch
bumps (`baseline-browser-mapping`, `browserslist`, `caniuse-lite`, `electron-to-chromium`, `fast-uri`,
`immutable`, `js-yaml`, `moment`, `node-releases`, `update-browserslist-db`), no additions, removals or
tree pruning.

- **Audits:** full tree **24 → 18** (0C/4H/17M/3L → 0C/**0**H/15M/3L); production `--omit=dev`
  **4 → 3** (0C/0H/1M/3L → 0C/0H/**0**M/3L); the deployed server image likewise **4 → 3**. The
  remaining moderates are the dev-only ESLint/typescript-eslint/electron-builder chain, all offering
  only a downgrade; the three lows are the `date-holidays` chain (L-DEPS-01, L-ADVISORY-01).
- **Gates 16/16 at E2's exact status:** units **2F/131P (133)**, Europe/Berlin **1F/23P (24)**, E2E
  **22/0** twice, lint **0E/7W**, every type, build and dependency gate 0, negative control 2.
- **No CSS risk taken:** the production stylesheet is byte-identical (`styles-TLKQQXXL.css`,
  `0c637f9d…`), and the only semantic bundle change is `moment` 2.31.0 inside the ICS chunk
  (61,305 → 61,211 B plus one licence line); the rest is esbuild symbol-suffix reallocation. A
  consecutive rebuild is byte-identical, and `dist/electron`/`dist/server` each grew 2,164 B.
- **Packaging and runtime:** `duely_2.0.0_arm64.deb` **97,279,596 B**, payload read back and verified;
  the rebuilt production container answered **HTTP 200**; production layers 1–5 are byte-identical to
  E2's image, so no container re-scan was due (L-ADVISORY-01).
- **Left deliberately:** `electron` 45.3.0, `sass` 1.108.2, TypeScript 6.0.3 and the downgrade-only
  advisories — the surviving holds are L-DEPS-03 and L-ADVISORY-01.
- **Evidence:** `.git/duely-batch-20261110/dependency-refresh/` (`manifests-before.sha256`,
  `manifests-after-fix.sha256`, `lock.diff`, `gates.sh` with `gate-codes.txt` and the 16 gate logs,
  `css-before.txt`, the `dist-*` listings, `audit-fix.json`, the three `audit-after-*.json` files,
  `outdated-after.json` and `deb.json`).

<a id="kl01-baseline"></a>
### KL01 factual reconciliation and Docker baseline — DONE, accepted 2026-11-11

After individually authorizing KL01, the user accepted its execution and recorded baseline:
"I approve KL01." This is a **fresh factual baseline**, not a remediation, all-green claim or new
security risk waiver. No application, dependency, manifest or build/test configuration changed.
The user subsequently stated, "Please commit the current status." This documentation checkpoint
includes this guide and the limitations register, closing KL01's separately approved Git step. Local `.git`
evidence remains preserved outside the commit. No push or successor is approved; work remains paused.
KL01's baseline commit holds the classifications and accepted outcome; the revision below is the
measured one.

**Identity and isolation.** Source revision `d47b59e2ac059d0c96250d07d491ba519677703d`, Docker 29.9.3,
Linux arm64, Node 26.13.0 / npm 11.20.0. The development image is
`sha256:49ff3eb6511d27a8d7cfdcdab6754dbdd6c0ba584641714897dfcbf0224b9f8d`; the production image is
`sha256:8097c30bb0c7395c08ea91825298887d528eb023fb358e3367b61db59ff17bf4`.
Workspace and both image locks match SHA-256
`b1ba02913604cca0838e4def31ce27e4223cb1b3b86eca0cc6611a1d38fd9c68`.
The retained installation matches all declared/locked direct dependencies. No install or image
rebuild was needed. One-shot containers mounted the workspace read-only and ran from an isolated
`/tmp/duely-kl01-source` copy with image-layer modules. Outputs, traces and logs stayed private.

| Gate | Actual exit/result |
|---|---|
| Dependency tree (`/app`, real installation) | 0; zero problems, 46 root entries |
| App/server/Electron/spec types and E2E file-list types | 0 for each |
| Deliberate isolated server type-error control | 2; TS2322 present |
| Lint | 0; 0 errors / 7 warnings |
| UTC units | 1; 2 failed / 131 passed (133), 2 failed / 16 passed files (18) |
| Focused collision/form/recurrence, Europe/Berlin | 1; 1 failed / 23 passed (24) |
| Development/production probe and distribution builds | 0 for all four; zero budget warnings |
| Chromium E2E, dev/server, and repeat control | 0 each; 22 passed each, no failed/skipped/flaky |
| Full npm audit | 1; 0C/0H/15M/3L = 18 |
| Production-scope and production-image npm audits | 1 each; 0C/0H/0M/3L = 3 |

All sixteen gates reproduced R2's expected status. Audits are additional checks, not green exits.
The exact two failing names are:

```
client/app/DatesAndCollisions/CollisionDetector.spec.ts > CollisionDetector > should return all holidays of Lower Saxony and the city of Augsburg in Bavaria of the year 2032
client/app/creator/creator.component.spec.ts > CreatorComponent > should call saveText and getICalString if input is valid
```

Their sorted newline-terminated capture has SHA-256
`18a9e5f4b3a02bc697f265cc14e2629f289c7abf79debe832d41ae2b73427b30`.
The raw 2032 holiday catalogue oracle passes; collision timestamps still reflect the retained
host-local event-time policy. The Creator test changes the model summary without settling and
validating the rendered form, and its TestBed service spy does not target the component's separate
AppointmentsService instance. Neither failure was repaired, skipped or rebaselined.

**Warnings and builds.** UTC units emit 74 missing-icon messages, exactly as R2, zero experimental
storage warnings and zero NG0xxx/NG8xxx diagnostics. The seven lint identities/locations are in
KL01's register. Production bailouts are `deepmerge`, `file-saver`, `moment-timezone`; development
logs contain none. Development initial size is 5.54 MB; production is **2,460,981 B** (displayed
2.46 MB). The isolated build estimates 399.78 kB transfer; a current-source `/app` control gives
R2's 399.85 kB and exactly reproduces its initial assets and index. This is build-context/generated
identifier variation, not a source or budget regression. CSS remains `styles-TLKQQXXL.css`, SHA-256
`0c637f9dd39bc30784b8c5ad15e0c60e1121d2d6a1e8bd36e2c8680ac58340da`.
Isolated distribution totals are server 2,739,779 B / 29 files and Electron 2,768,243 B / 31 files;
Node bundles are 1,212 B and 2,874 B respectively. These are build outputs, not new package sizes.

**Retained attempts and limits.** Initial captures stopped for npm's symlink-layout extraneous
classification and then reporter extraction (ANSI colors, repeated soft assertions, project
prefixes). Controls explained each; raw attempts remain. The successful continuation reused completed
gates only after matching their non-documentation input hashes. A strict image-input control also
found an old wall-clock comment and pre-Apple `.gitignore`; transpilation and same-current-source
`/app` builds proved these do not change executable output. The frozen and current `/app` asset/index
controls match exactly. No unexplained baseline delta remains.

The default production user is uid/gid 1000; separate readiness controls return 1 without a server
and 0 with HTTP 200. Writable-evidence route/audit inspection ran as root and is not that non-root
proof. Missing assets and `/3rdpartylicenses.txt` still return index.html/200; the actual parent-root
license artifact is 56,795 B, not an exposed HTTP license response. (KL40 later changed the server's
answer to `404`; this paragraph records the 2026-11-11 measurement.) Electron's Node-mode version
probe is not a GUI launch. Existing B12/E1/E2/R2 Linux launch/deb records remain historical; no fresh
desktop package, macOS/Windows execution, full visual matrix or container scanner run occurred.
Production base layers 1–5 match E2, but changing advisory databases still requires fresh assessment
under KL03/KL04; old scanner rows are not newly measured or newly accepted risk.

**Evidence root:** `.git/duely-batch-20261111/kl01/` (local, uncommitted, not portable). It retains
`identity.json`, `direct-versions.json`, original input inventory/diff, all stopped attempts,
`final-run/summary.json`, `gate-codes.jsonl`, every gate log, `failing-names.txt`, `audit-facts.json`,
distribution inventory and both E2E trace trees; `source-facts.json`, `asset-facts.json`, production
route/audit and default-user controls; build-input discrepancy and both `/app` controls;
`final-verification.json` for source/publication preservation, staged state and browser/advisory
identities; `final-document-verification.json` adds document hashes, anchor/fence checks and failure
hash verification. Final document edits do not alter executable gate inputs. Those verification
reports retain the document hashes/status at their capture time, before the subsequent audit-plan
amendment, acceptance and Git checkpoint updates. KL01's recorded baseline is accepted and its
separately authorized Git step is included in this documentation checkpoint. No executable input
changed; no gate rerun or subsequent task starts automatically.

---

<a id="kl20-verification"></a>
### KL20 legacy animation removal — verified and accepted 2026-12-01

The approved removal and interaction contract are KL20's record. The source starts at `137d86f`; final
image
`duely-kl20:final` is `sha256:822fc8217fda3580cf3c806c6c835e424ed0681f6d41662a63a059cd29b32f82`.
It derives from the retained UI5 image with approved source/manifests and one-package offline prune,
not a fresh `npm ci`. All execution is isolated in Docker with `--network none`, private dependencies
and output, no host dependency reuse. The dependency graph is regenerated by its existing script.

| Command / check | Actual result |
| --- | --- |
| `tsc --noEmit` app/server/Electron/spec projects + TS 6 E2E file-list check (§4) | five exits 0; strict-null errors 0 |
| `npm ls --all` | exit 0; no dependency problems, animations absent |
| `npm run lint` | exit 0; 0 errors / 6 warnings, only `provideAnimationsAsync` warning removed |
| `npm test` in UTC, Europe/Berlin, America/New_York | each exit 0; 26 files, **393 passed / 0 failed** (392 + new provider guard) |
| `npm run build:electron:prod`, `npm run build:server:prod`, production `ng build --stats-json` probe | three exits 0 |
| Development `ng build` probe, `/tmp/kl20-development` | exit 0 |
| Production Chromium Playwright full suite / KL20 `--repeat-each=2` | exits 0 / 0; **37/37 + 16/16**, retries 0 |
| Development Chromium Playwright full suite | exit 0; **37/37**, retries 0 |
| Original-provider negative control | expected exit 1; new guard observes `BrowserAnimations` |
| Image/source parity + continuation artifact preservation | 145 source/config hashes match; 11,935 protected files unchanged |

The emitted JS/CSS sum falls **3,751,183 → 3,677,722 B** (−73,461 B), **34 → 32** outputs,
with **4 → 0** legacy animation/provider build inputs. This is uncompressed build output, not transfer
size. Unit stderr retains 114 jsdom icon-retrieval messages per host. The remaining lint identities
are four `RouterTestingModule` and two `saveAs`; build CommonJS notices are `file-saver`, `deepmerge`,
`moment-timezone`. No rule, budget or old baseline is weakened. Intermediate fixture/collector failures
are retained and explained in the delivery record; only final successful runs enter these totals.

**Evidence:** `.git/duely-batch-20261201/kl20/` contains `final-gates.json` and 13 gate logs,
`final-browser-gates.json` with production logs/result trees, negative-control and baseline/final
stats records; `continuation-preflight.json`, `continuation-gates.json`, development build/browser
logs/results and runner/config scripts. These local Git-excluded records are not portable.
No fresh online install/audit, desktop GUI/deb packaging, non-Chromium/real-phone support, accessibility
or full KL36 visual claim is made. The unchanged-config compiler-negative rerun is skipped; the actual
provider regression has its own negative control. Existing UI5 preview/evidence are preserved, and no
KL20 verification container remains. At this verification checkpoint the work was uncommitted and
awaiting acceptance. The user subsequently accepted KL20 on 2026-12-01 and approved KL21/KL22
assessment; this changes no executable gate inputs and grants no staging, commit or push authority.

<a id="kl21-verification"></a>
### KL21 real-provider/router harness — verified and accepted 2026-12-01

KL21's delivery record distinguishes the accepted KL20 checkpoint
from this test-only result, now accepted and committed in combined checkpoint `76be4a6`.
Docker image `duely-kl21:implementation`
(`sha256:e29f6e7a3728c3f988ea5ec26d27153a32c528470fa462f13168d6ece604f7a0`) retains KL20's installed
dependencies; no install, lockfile, product source or runner change occurs for KL21.

| Gate | Actual result |
| --- | --- |
| Focused real icon-provider/shell/nested-form tests | exit 0, **68/68**, six files |
| App/spec type-checks | exits 0 / 0 |
| Lint | exit 0, **0 errors / 2 unchanged storage `saveAs` warnings** |
| Full units, UTC / Europe/Berlin / America/New_York | each exit 0, **27 files / 401 passed / 0 failed** |
| Icon registration/rendering | all eight real catalog paths checked; shell/nested SVG assertions; **0** positive retrieval errors |
| Disabled-registration control | expected exit 1, **2F/2P**, source restored |
| Preservation | **12,034** protected earlier artifact hashes unchanged |

Four legacy fixtures replace `RouterTestingModule` with `provideRouter([])` and retain the accepted
routed/rendered guards. Actual icon initialization replaces missing registration in affected fixtures;
no registry doubles, HTTP providers or console suppression are used. Eight new tests account for the
401 total. A first **65P/3F** focused attempt is preserved; its new OnPush/recurrence fixture setup was
corrected through rendered buttons and an active recurrence, without product or old oracle changes.

The actual Angular builder still rejects correctly top-level mocks with an async arrow; the equivalent
function declaration passes. Existing storage async helpers and dependency pins remain unchanged.
Local Git-excluded evidence is under `.git/duely-batch-20261201/kl21/`, with final logs and preflight/gates
in `run-2/`; earlier failures/probes remain separate. Acceptance and Git authority were granted only
after this verified checkpoint, together with KL22.

<a id="kl22-verification"></a>
### KL22 build lifecycle — verified and accepted 2026-12-01

KL22's delivery record specifies the selected graceful-then-force
exit contract. Run the portable regression source inside Docker:
`node --test scripts/build.spec.mjs`. It runs actual build-orchestrator subprocesses with test-only
backend injection, real OS signals and real Angular-fixture child PIDs; no VM-only proof is counted.

The combined offline image is `duely-kl2122:final`,
`sha256:1da21811ea84116e46492bf6994139af1019360b01cd75518cbcd27c5e1753d2`. It retains the accepted KL20
installed dependencies and adds only KL21 client tests and KL22 lifecycle/tests. Shared gates run
serially with private output and `--network none`; final real-build gates use Docker `--init`.

| Gate | Actual result |
| --- | --- |
| Native process regressions | exit 0, **39/39**, none skipped/cancelled |
| Original lifecycle negative | expected exit 1, **3F/0P**, original source restored afterward |
| Real esbuild/Angular watch SIGINT / SIGTERM | both exit 0 after initial build and both watchers start |
| Baseline/candidate development all / server / Electron | six exits 0, **85 / 83 / 85** files; identical paths and SHA-256 bytes |
| Baseline/candidate production all / server / Electron | six exits 0, **94 / 46 / 48** files; identical paths and SHA-256 bytes |
| Combined units (UTC) | exit 0, **27 files / 401 passed / 0 failed**, no icon errors |
| Four project type-checks / dependency tree / lint | all exits 0; lint **0 errors / 2 unchanged `saveAs` warnings** |
| Production server build / full Chromium suite | both exit 0, **37/37**, retries 0 |
| Source/config parity / artifact preservation | **147** hashes match; **12,055** protected earlier files unchanged |

Established-watch cleanup succeeds with 0; initial SIGINT/SIGTERM cancellation returns 130/143;
genuine build/cleanup/independent child failure returns 1. All context disposals are attempted once,
including late creation; rejection/synchronous throws are diagnosed. A second signal forces its own
130/143 and kills/reaps the live child without waiting for pending disposal. Cancellation cannot
print successful completion even if the child exits zero. The first **34P/2F** injected run exposed
orphan/zombie children after immediate forced parent exit; the reaping fix passes both cases without
Docker init, and three added guards bring the total to 39. Earlier failures remain separate evidence.

Local evidence under `.git/duely-batch-20261201/kl22/` includes `final-{preflight,gates,output-parity}.json`,
all regression/negative/build/watch/compiler/lint/unit/browser logs and browser results. No fresh
install/audit, desktop GUI/packaging, non-Chromium/real-device, accessibility or full visual claim is
made. The unchanged E2E compiler file-list/development browser gates are not rerun; KL20 evidence
remains historical. Existing preview/artifacts are preserved. KL21 and KL22 are accepted and committed
with KL20 as `76be4a6`; the user's request also authorizes the push, with no successor task.

<a id="kl23-verification"></a>
### KL23 calendar metadata — verified and accepted 2026-12-02

KL23's delivery record gives the four approved decisions:
neutral defaults, required Name/Product ID with a matching export guard, no migration of stored
values, and an optional blank URL. The guards are ordinary product code, so they are exercised by the
normal gate set; only the negative control is KL23-specific. Image `duely-kl23:implementation`
(`sha256:fd9aa9e5859e424c265ede1b2489683b76b54633ea2d3f59fb1ad4b9fa5360d2`) derives `FROM
duely-kl2122:final` with `COPY client` and `COPY e2e`; no install, lockfile or runner change occurs.
Builds use legacy `DOCKER_BUILDKIT=0` in this sandbox, where buildx cannot write its activity file.

| Gate | Actual result |
| --- | --- |
| Focused Settings + `AppointmentsService` units | exit 0, **96/96** |
| App/spec type-checks | exits 0 / 0 |
| Lint | exit 0, **0 errors / 2 unchanged `file-saver` storage warnings** |
| Full units, UTC / Europe/Berlin / America/New_York | each exit 0, **27 files / 408 passed / 0 failed** |
| Negative control, export fallback removed | expected exit 1, **2 failed / 82 passed** — blank and whitespace Product ID only |
| Production server build | exit 0; stylesheet **27.32 kB**, initial total **812.89 kB** |
| Production Chromium suite, `--project=server` | exit 0, **37/37**, retries 0 |
| Source parity / preservation | **128** `client`+`e2e` hashes match the image; **12,191** protected earlier artifacts unchanged |

The negative control replaces `calendarProdId.trim() || DEFAULT_CALENDAR_PROD_ID` with the bare trim
and fails on the missing `PRODID:-//Duely//EN` assertion, not on a compile error, so the guard is
what the test observes. Run 1 produced identical exit codes before the runner's ANSI-tolerant count
parsing was fixed; both runs are retained.

To reproduce the metadata behaviour without the full harness, run `npm test` in Docker and read the
`KL23 exported calendar metadata` block in `client/app/creator/appointments.service.spec.ts` (blank,
whitespace and trimmed `PRODID`/`NAME`/`URL`, plus the absence of `sebbo.net`) and the three Settings
cases in `client/app/settings/settings.component.spec.ts`. The downloaded-file assertions live in
`e2e/app.e2e.spec.ts` and run with `npx playwright test --project=server`.

Local evidence under `.git/duely-batch-20261201/kl23/` includes `Dockerfile.implementation`,
`implementation-gates.cjs`, `playwright.config.cjs`, the run-1 logs and the final `run-2/` preflight,
gate JSON, every log and browser results. No dependency, route, storage key or export format moved;
no stored value is migrated; no deployment/hoster configuration is introduced and no claim is made
that the default `example.org` URL resolves. KL23 is accepted and committed as `4158ed2`; no push is
made before KL32 finishes, and no successor task starts without its own approval.

<a id="kl24-verification"></a>
### KL24 approved copy — verified and accepted 2026-12-02

KL24's delivery record gives the four approved answers: keep
the six Settings labels, name the shipped locale files and the key in the legal hint, propose a
separate operator override, and keep the About strings. Only two locale values and one spec change, so
the ordinary gates carry the result; image `duely-kl24:implementation`
(`sha256:9e9131f6ce7d269c7f9d7ee597c4e20ceae4b4ca8c589904f68f48dd7938821c`) derives `FROM
duely-kl23:implementation` with `COPY client`.

| Gate | Actual result |
| --- | --- |
| Focused `i18n-parity` + `legal.component` specs | exit 0, **11/11** |
| App/spec type-checks | exits 0 / 0 |
| Lint | exit 0, **0 errors / 2 unchanged `file-saver` storage warnings** |
| Full units, UTC / Europe/Berlin / America/New_York | each exit 0, **27 files / 411 passed / 0 failed** |
| Negative control, retired path restored in the EN hint | expected exit 1, **1 failed / 4 passed** |
| Production server build | exit 0; stylesheet **27.32 kB**, initial total **812.89 kB** — unchanged, copy only |
| Production Chromium suite, `--project=server` | exit 0, **37/37**, retries 0 |
| Real-browser `/legal`, EN and DE cold loads | exit 0, **2/2**; `legal-en.png`, `legal-de.png` |
| Source parity / preservation | **128** `client`+`e2e` hashes match the image; **12,406** protected artifacts unchanged |

The guard is `KL24 approved copy` in `client/app/i18n-parity.spec.ts`. It pins the six label values,
requires each hint to name `client/assets/i18n/en.json`, `client/assets/i18n/de.json` and the
`LEGAL DEFAULT MESSAGE` key, rejects `main.bundle`/`static/` returning, and requires the German hint to
differ from the English one. The negative control fails exactly that block by writing the retired path
back into the English locale, then restores the file.

To reproduce the browser half without the full harness, mount this task's evidence directory at
`/evidence` in a container built from the image and run `npm run build:server:prod` followed by
`npx playwright test --config=/evidence/legal-copy.config.cjs`; the spec seeds
`localStorage['settings'] = {"language": "en"|"de"}` through `addInitScript`, so `loadSettings()` keeps
the shipped defaults for every key the blob omits. Run 1 (a hint that named one full path and one
relative one) and run 2 (a browser check that assumed a seeded settings blob) are retained beside the
final `run-3/`.

Local evidence under `.git/duely-batch-20261202/kl24/` includes the Dockerfile, gates runner, both
Playwright configs, the browser spec, run-1/run-2 logs and the final `run-3/` preflight, gate JSON,
every log, both browser result trees and the screenshots. No locale key, route, storage key, dependency
or export format changed; no Settings label was reworded; no operator override exists yet — that is
the proposed KL41, implemented on 2026-12-04. KL24 is accepted and committed as `e8485b5`; no
push happens before KL32.

<a id="kl25-verification"></a>
### KL25 runtime route titles — verified and accepted 2026-12-02

KL25's delivery record gives the four approved answers: runtime
translation instead of static English, an en dash in both locales, per-route titles included, and
brand-first copy that keeps the approved page nouns. The feature touches the shell, the route table,
both locale files and the browser suite, so the ordinary gates plus a title-specific cold-load check
carry the result; image `duely-kl25:implementation`
(`sha256:10fe3568fe9fc6814b06c651542cd34e50d6d5e5966c3382fca9afd962716578`) derives `FROM
duely-kl24:implementation` with `COPY client` and `COPY e2e`.

| Gate | Actual result |
| --- | --- |
| Focused `i18n-parity` + `document-title.service` + `app.component` specs | exit 0, **24/24** |
| App/spec type-checks | exits 0 / 0 |
| Lint | exit 0, **0 errors / 2 unchanged `file-saver` storage warnings** |
| Full units, UTC / Europe/Berlin / America/New_York | each exit 0, **28 files / 418 passed / 0 failed** |
| Negative control, ASCII hyphen in the DE Settings title | expected exit 1, **2 failed / 5 passed** |
| Production server build | exit 0; stylesheet **27.32 kB**, initial total **813.91 kB** (+1.02 kB for the service) |
| Built fallback title | `dist/server/static/browser/index.html` carries `<title>Duely – iCal generator</title>` |
| Production Chromium suite, `--project=server` | exit 0, **40/40**, retries 0 |
| Route titles, EN and DE cold loads | exit 0, **2/2**; per-route JSON plus `settings-en.png`, `settings-de.png` |
| Source parity / preservation | **130** `client`+`e2e` hashes match the image; **12,642** protected artifacts unchanged |

The guard sits in two places. `KL25 document titles` in `client/app/i18n-parity.spec.ts` pins every
approved string and rejects an ASCII hyphen separator; the negative control rewrites the German
Settings title to `Duely - Einstellungen` and expects that block to fail before restoring the file. The
browser cases in `e2e/app.e2e.spec.ts` visit all five routes in each language and switch the language in
Settings without a reload. The unit spec covers the boundary that matters most: while a locale table is
missing, the service keeps the static fallback instead of writing a raw key or an empty title.

To reproduce the browser half without the full harness, mount this task's evidence directory at
`/evidence`, build with `npm run build:server:prod`, and run
`npx playwright test --config=/evidence/titles.config.cjs`; the spec seeds only
`{"language": "en"|"de", "timeZone": "floating"}` through `addInitScript` and writes the observed
titles per route to `titles/titles-<lang>.json`. Attempts 1–4 are retained beside the final `run-5/`:
run-1 and run-2 are the two lint `any` repairs (`titleKey`, then `instant()`), run-3 is the
browser-half failure from touching localStorage before an app origin existed, and run-4 is the strict-mode
`Deutsch`/`Deutschland` ambiguity.

Local evidence under `.git/duely-batch-20261202/kl25/` includes the Dockerfile, gates runner, both
Playwright configs, the titles spec, all four attempt logs and the final `run-5/` preflight, gate JSON,
every log, both browser result trees and the title evidence. No route path, guard, storage key,
dependency or export byte changed; U1–U4 stay untranslated; the title is text only, with no `<html
lang>` change and no native window-title API. KL25 is accepted and committed as `4275813`; no push
happens before KL32.

<a id="kl26-verification"></a>
### KL26 language-switch draft reset — verified and accepted 2026-12-02

KL26's delivery record gives the three approved answers: reset
from the model, reach proven at component level plus a Settings round trip, and no discard notice. The
change lives in one component, so the ordinary gates plus a draft-specific negative control carry the
result; image `duely-kl26:implementation`
(`sha256:b047324486ef1569eb362bb61798ed95f0dedf68719f884ff04cc7591d80a203`) derives `FROM
duely-kl25:implementation` with `COPY client` and `COPY e2e`.

| Gate | Actual result |
| --- | --- |
| Focused picker-boundary + runtime + parity specs | exit 0, **41/41** in 3 files |
| App/spec type-checks | exits 0 / 0 |
| Lint | exit 0, **0 errors / 2 unchanged `file-saver` storage warnings** |
| Full units, UTC / Europe/Berlin / America/New_York | each exit 0, **28 files / 421 passed / 0 failed** |
| Negative control, draft reset removed | expected exit 1, **1 failed / 31 passed** — exactly the new draft spec |
| Production server build | exit 0; stylesheet **27.32 kB**, initial total **814.06 kB** (+0.15 kB) |
| Production Chromium suite, `--project=server` | exit 0, **41/41**, retries 0 |
| Focused locale round trip (`--grep`) | exit 0, **1/1** |
| Source parity / preservation | **130** `client`+`e2e` hashes match the image; **13,008** protected artifacts unchanged |

The guard sits in two places. The picker spec drives the real component with a stubbed UI5 element:
typing `02/31/2032` invalidates the control, a switch to German must leave the form valid, the model
unchanged, `valueState` at `None`, the German text in place and no alert in the DOM; a second spec walks
EN→DE→EN and a third proves a theme toggle does *not* clear the error. The negative control deletes
`if (languageChanged) this.clearDraftError();` and expects that single spec to fail before restoring the
file. The browser case in `e2e/app.e2e.spec.ts` goes through Settings, proves no reload with a `window`
marker, checks the German `valueFormat`, and compares the exported `DTSTART`/`DTEND`/`SUMMARY` lines
across EN, DE and EN.

To reproduce the browser half without the full harness, mount this task's evidence directory at
`/evidence`, build with `npm run build:server:prod`, and run
`npx playwright test --grep "KL26 language switch" --config=/evidence/playwright.config.cjs`. Attempts
1–3 are retained beside the final `run-4/`: run-1 is the missing change-detection call in the new spec,
run-2 is the localStorage-on-`about:blank` failure from a describe without an app origin, and run-3 is
the finding that a component-scoped `AppointmentsService` cannot carry an unsaved appointment through
the Settings navigation.

Local evidence under `.git/duely-batch-20261202/kl26/` includes the Dockerfile, gates runner, the
Playwright config, all four attempt logs and the final `run-4/` preflight, gate JSON, every log and both
browser result trees. No route, storage key, locale key, dependency or export format changed. The
mounted-switch guarantee is unit-level because no product route offers a language control beside a
picker; that boundary is recorded rather than papered over. KL26 is accepted and committed as
`e874497`; no push happens before KL32.

---

<a id="kl28-verification"></a>
### KL28 template accessibility — verified and accepted 2026-12-02

KL28's delivery record gives the four approved answers: all
11 preset rules, the chevron owning each section toggle, translated names, and evidence from the
computed accessibility tree plus keyboard operation (no screen reader driven). Image
`duely-kl28:implementation`
(`sha256:2e27f68b44e385693feea4fce37bfd489de4ca23743b5d296d4b6334a1ae8859`) derives `FROM
duely-kl26:implementation` with `COPY eslint.config.js`, `COPY client` and `COPY e2e`.

| Gate | Actual result |
| --- | --- |
| Focused specs (shell, About, title service, parity, Creator, three section components) | exit 0, **84/84** in 8 files |
| App/spec type-checks | exits 0 / 0 |
| Lint | exit 0, **0 errors / 2 unchanged `file-saver` storage warnings** |
| Effective template rules, `eslint --print-config` | **15 at `error`**, of which **11** are the accessibility tier |
| Full units, UTC / Europe/Berlin / America/New_York | each exit 0, **28 files / 426 passed / 0 failed** |
| Negative control 1, `applyLanguage()` removed | expected exit 1, **2 failed / 6 passed** — exactly the two language specs |
| Negative control 2, one caption back in a bare `<label>` | expected lint exit 1 on **`label-has-associated-control`** |
| Negative control 3, chevron handler removed and rebuilt | expected exit 1 — the keyboard case sees `aria-expanded` stay `true` |
| Production server build | exit 0; stylesheet **27.36 kB**, initial total **814.92 kB** (+0.86 kB) |
| Built document | `dist/server/static/browser/index.html` carries `<html lang="en"` |
| Production Chromium suite, `--project=server` | exit 0, **43/43**, retries 0 |
| Focused KL28 cases (`--grep`) | exit 0, **2/2** |
| Source parity / preservation | **130** `client`+`e2e` hashes match the image; **13,358** protected artifacts unchanged |

Four layers carry the result. The lint tier is the scope guard: `mergePresetRules` spreads
`configs.templateAccessibility` above the four syntax rules, and `eslint --print-config` is read back as
evidence, so "enabled" is a measured 15/11 split rather than a claim. The unit layer owns the page
language: three specs drive `DocumentTitleService` through start, a language switch and the
no-language case, with a `TranslateService` mock that mirrors the library's real `getCurrentLang()`
shape. The browser layer owns the affordances: `getByRole` addresses each icon-only control by the name
a screen reader would announce, `Enter` on a focused chevron must flip `aria-expanded` and mount the
panel, and `ariaSnapshot()` is attached as `kl28-aria-tree.yml` so the tree itself is reviewable. The
parity layer pins all seven names in both locales and rejects a German value that only repeats the
English one.

To reproduce the browser half without the full harness, mount this task's evidence directory at
`/evidence`, build with `npm run build:server:prod`, and run
`npx playwright test --grep "KL28 accessible names" --config=/evidence/playwright.config.cjs`. Attempts
1–6 are retained beside the final `run-7/`. They are worth reading in order: run-1 is the harness's own
ESLint severity assumption, run-2 a non-unique negative-control needle, run-3 the critical-CSS attribute
on `<html>`, run-4 a real defect (ngx-translate 18 exposes `currentLang` as a ReadonlySignal, so the
page language never moved and only the browser case could see it), run-5 a negative control that ran
against a stale bundle, and run-6 an off-by-tier rule count.

Local evidence under `.git/duely-batch-20261202/kl28/` includes the Dockerfile, gates runner, the
Playwright config, `implementation-template-rules.json`, all seven attempt directories and the final
`run-7/` preflight, gate JSON, every log and all three browser result trees. No route, storage key,
dependency or export format changed; seven locale keys were added and one scoped stylesheet rule moved
to the shared layout file. Zero lint findings are not offered as a measure of overall accessibility, and
no screen-reader result is claimed. KL28 is accepted and committed as `5534a82`; no push happens before
KL32.

---

<a id="kl29-verification"></a>
### KL29 removal of one appointment — verified and accepted 2026-12-03

KL29's delivery record gives the single approved answer: every
survivor keeps its own expansion and its own model, and focus moves to the chevron of the card that took
the freed position, or to the previous card when the last one was removed. Image
`duely-kl29:implementation`
(`sha256:10d9b3d26dc041b44673d66f5dfe546dab5b78bc5c7b8756c7c85219577b59eb`) derives `FROM
duely-kl28:implementation` with `COPY client` and `COPY e2e`.

| Gate | Actual result |
| --- | --- |
| Focused specs (Creator, advanced/recurring/alarm) | exit 0, **53/53** in 4 files |
| App/spec type-checks | exits 0 / 0 |
| Lint | exit 0, **0 errors / 2 unchanged `file-saver` warnings** |
| Full units, UTC / Europe/Berlin / America/New_York | each exit 0, **429/429 passed / 0 failed** |
| Negative control 1, focus hand-off removed | expected exit 1, **2 failed / 16 passed** in the Creator spec |
| Negative control 2, positional cut removed | expected exit 1, **2 failed / 16 passed** in the Creator spec |
| Negative control 3, clickable row restored and rebuilt | expected exit 1, **1 failed / 1 passed** in the KL29 cases |
| Production server build | exit 0; built document still carries `<html lang="en"` |
| Production Chromium suite, `--project=server` | exit 0, **45/45**, retries 0 (43 accepted + 2 KL29) |
| Focused KL29 cases (`--grep`) | exit 0, **2/2** |
| Source parity / preservation | **130** `client`+`e2e` hashes match the image; **13,877** protected artifacts unchanged |

Three layers carry the result. The unit layer owns the list mechanics: the Creator spec renders three
cards, removes the middle one through its own button, and asserts that both survivors stay open, keep
their rendered text and keep the appointment object they were handed; it then collapses one card and
removes the other to prove the visibility array is cut at the removed position rather than shifted; and
it exports to show only the survivor leaves the app. The browser layer owns what a user sees: three
filled cards, a real click on the middle remove button, `aria-expanded` on both survivors, the rendered
summaries, `toBeFocused()` on the chevron that took the freed position, and the downloaded
`kl29-survivors.ics` carrying exactly two `VEVENT`s and the two surviving summaries. The keyboard case
removes the last card with `Enter` and checks that focus walks back one card.

To reproduce the browser half without the full harness, mount this task's evidence directory at
`/evidence`, build with `npm run build:server:prod`, and run
`npx playwright test --grep "KL29 removal" --config=/evidence/playwright.config.cjs`.

The third negative control is the recorded finding itself: `(click)="visible[index] = !visible[index]"`
is put back on `.field-row`, the bundle is rebuilt, and the survivor case fails because the remove click
bubbles into the row and collapses the card behind it — `rac-appointment-form` count 1 instead of 2.

The first attempt passed every gate, so there is a single `run-1/`; it holds the preflight hashes, the
gate JSON, every log, the three browser result trees, the negative-control results and the attached
calendar. No route, storage key, dependency, locale key or export format changed. Focus is asserted
through `document.activeElement` and `toBeFocused`, not through a screen reader. KL29 is accepted and
committed as `c5c7a0d`; no push happens before KL32.

<a id="kl30-verification"></a>
### KL30 retained time picker — verified and accepted 2026-12-03

KL30's delivery record gives the single approved answer:
retain the approved UI5 control, correct the stale (i.10) citation and prove the retained control. No
product file and no dependency moved; the change is one spec plus documentation corrections. Image
`duely-kl30:implementation`
(`sha256:6267a34418d8f35db8621be8f818d925c4b0ce65ce602b5a110b85efb3525009`) derives `FROM
duely-kl29:implementation` with `COPY client` and `COPY e2e`.

| Gate | Actual result |
| --- | --- |
| Focused specs (Creator, picker and runtime, recurrence, alarms) | exit 0, **82/82** in 5 files |
| App/spec type-checks | exits 0 / 0 |
| Lint | exit 0, **0 errors / 2 unchanged `file-saver` warnings** |
| Full units, UTC / Europe/Berlin / America/New_York | each exit 0, **430/430 passed / 0 failed** |
| Negative control, native time input added | expected exit 1, **1 failed / 18 passed** in the Creator spec |
| Production server build | exit 0; built document still carries `<html lang="en"` |
| Production Chromium suite, `--project=server` | exit 0, **45/45**, retries 0 |
| Retained-control subset (`--grep "complete UI5\|UI5 wall clocks"`) | exit 0, **14/14** |
| Dependency surface | `package.json`, both lockfiles, `angular.json` and the configs byte-identical to KL29 |
| Source parity / preservation | **130** `client`+`e2e` hashes match the image; **14,004** protected artifacts unchanged |

The unit layer owns the decision rather than the presentation: the new Creator spec renders the form
and asserts which element each timed boundary mounts, that no native `type="time"` or
`type="datetime-local"` input exists anywhere in the rendered creator, and that the all-day switch
swaps the date-time element for the date-only element and back. A native input cannot be reintroduced
without failing that spec.

The browser layer owns what the exit criteria point at, and it was re-run for this record rather than
inherited on trust: the 8-case `complete UI5` matrix (EN/DE x light/dark x 1440/375 phone) exercises
the real picker - F4/`Open Picker`, spinbutton entry, `OK` - and checks the typed wall clock survives
into the form value, the rendered field and the downloaded `DTSTART`; the 6-case `UI5 wall clocks`
group runs the same assertions on UTC, Europe/Berlin and America/New_York in both locales, including
DST gaps and date-only values.

To reproduce the retained-control half without the full harness, mount this task's evidence directory
at `/evidence`, build with `npm run build:server:prod`, and run
`npx playwright test --grep "complete UI5|UI5 wall clocks" --config=/evidence/playwright.config.cjs`.

The negative control is the retention guard itself: inserting `<input type="time">` into the
appointment form fails exactly one Creator spec and leaves the other eighteen green, so the recorded
decision cannot quietly turn back into the control it replaced. The source is restored and re-hashed
afterwards.

The first attempt passed every gate, so there is a single `run-1/`; it holds the preflight hashes, the
gate JSON, every log, both browser result trees and the negative-control result. No route, storage
key, dependency, locale key or export format changed, and nothing was packaged: with the build inputs
unchanged, the desktop artifact keeps the state the UI5 migration and KL17 left it in. The browser
evidence is Chromium-only, like the rest of the suite, and screen-reader judgement stays KL36's.
KL30 is accepted and committed as `be080e3`; no push happens before KL32.

<a id="kl32-verification"></a>
### KL32 invalid-input feedback — verified and accepted 2026-12-03

KL32's delivery record gives the single approved answer:
report a refused Save inline in the same card shape as a blocked export, move focus to the control
that has to be fixed, and keep no native alert. Image `duely-kl32:implementation`
(`sha256:8c7ec07df6bb0ce1d332ad4a6a50fb43e14fb45a994f54d6f9f6e52aabe01225`) derives `FROM
duely-kl30:implementation` with `COPY client` and `COPY e2e`.

| Gate | Actual result |
| --- | --- |
| Focused specs (Creator, picker and runtime, storage x2, locale parity) | exit 0, **50/50** in 5 files |
| App/spec type-checks | exits 0 / 0 |
| Lint | exit 0, **0 errors / 2 unchanged `file-saver` warnings** |
| Full units, UTC / Europe/Berlin / America/New_York | each exit 0, **430/430 passed / 0 failed** |
| Negative control, focus hand-off removed | expected exit 1, **2 failed / 17 passed** in the Creator spec |
| Negative control, native alert restored | expected exit 1, **2 failed / 17 passed** in the Creator spec |
| Production server build | exit 0; built document still carries `<html lang="en"` |
| Production Chromium suite, `--project=server` | exit 0, **48/48**, retries 0 |
| KL32 subset (`--grep "KL32"`) | exit 0, **3/3** |
| Source scan | `client/app/creator/creator.component.ts` contains no `alert(` call |
| Dependency surface | `package.json`, both lockfiles, `angular.json` and the configs byte-identical to KL30 |
| Source parity / preservation | **130** `client`+`e2e` hashes match the image; **14,160** protected artifacts unchanged |

The unit layer owns the refusal, not just the wording. `verifyInvalidExport()` is shared by the
empty-title and over-long-title specs, and it now asserts five things in order: `window.alert` is not
called, the card exists with `role="alert"` and the translated `INVALID INPUTS` sentence, focus sits
on the summary input, nothing is serialized or saved, and a second refused attempt leaves exactly one
card while focus stays put. It then edits the title and proves recovery: the flag clears, the card is
removed and exactly one download happens. `verifyCatalogueUnavailable()` carries the same flag
assertions, so the two blockers cannot be confused for one another.

The browser layer repeats the round trip against the built server: the button click leaves the page
in place with an alert-role card naming the problem, the summary field focused, no download after a
repeated attempt, and a real download once the title is fixed; the German run asserts `fehlerhaft`
from `de.json` rather than an English string. Two earlier dialog assertions were rewritten rather
than deleted, so the same scenarios still cover the behaviour.

To reproduce the KL32 half without the full harness, mount this task's evidence directory at
`/evidence`, build with `npm run build:server:prod`, and run
`npx playwright test --grep "KL32" --config=/evidence/playwright.config.cjs`.

The two negative controls are attributable to the decision, not to the harness. Removing
`this.focusFirstInvalid();` fails exactly the two specs that share the invalid-form helper (2 failed
/ 17 passed); replacing the flag with `alert(...)` fails the same two and no others. Both restore the
source and re-hash it afterwards, and a preflight assertion rejects the build if any `alert(` call
remains in the component, so the alert cannot return unnoticed.

The first harness run is preserved as `attempt-1/`. Every gate passed there except my own expectation:
I asserted one failing spec for the focus control, the log showed two. The two failures are correct -
both invalid-form specs depend on the hand-off - so the harness now expects 2 failed / 17 passed and
the re-run in `run-2/` is the accepted evidence. `run-2/` holds the preflight hashes, the gate JSON,
every log, both browser result trees and both negative-control results. No route, storage key,
dependency, locale key or export format changed, and nothing was packaged: with the build inputs
unchanged, the desktop artifact keeps the state the UI5 migration, KL17 and KL30 left it in. Focus is
asserted through `document.activeElement` and `toBeFocused`, not through a screen reader; the
announcement itself stays KL36's. KL32 is accepted and committed as `38a8d3e`; KL31 was the remaining
product task of the batch at that point, and no push happens before the batch ships.

<a id="kl31-verification"></a>
### KL31 download boundary — verified and accepted 2026-12-03

KL31's delivery record gives the single approved answer: replace
`file-saver` rather than repair its deprecated argument. Image `duely-kl31:implementation`
(`sha256:8535d73e6e039c7f6485945c1725b0cd61fa865e22caf1648bb0712b766bf2a9`) derives `FROM
duely-kl32:implementation`, copies the manifests, `client` and `e2e`, and deletes the two `file-saver`
trees from the installed modules so a stale copy cannot satisfy an import.

| Gate | Actual result |
| --- | --- |
| Focused specs (boundary, storage x2, Creator, appointment form, locale parity) | exit 0, **53/53** in 6 files |
| App/spec type-checks | exits 0 / 0 |
| Lint | exit 0 with no summary line, i.e. **0 errors / 0 warnings** |
| Full units, UTC / Europe/Berlin / America/New_York | each exit 0, **433/433 passed / 0 failed** |
| Negative control, download hand-off removed | expected exit 1, **2 failed / 0 passed** |
| Negative control, object-URL lifetime set to 0 | expected exit 1, **1 failed / 2 passed** |
| Production server build | exit 0; built document still carries `<html lang="en"` |
| Production Chromium suite, `--project=server` | exit 0, **49/49**, retries 0 |
| KL31 subset (`--grep "KL31 download boundary"`) | exit 0, **1/1** |
| Negative control, BOM injected before `BEGIN:VCALENDAR` | expected exit 1, **1 failed**, on the byte assertion |
| Dependency surface | no `file-saver` in `package.json`, the lock (947 entries, was 949) or `node_modules`; `npm ls --depth=0` clean |
| Source parity / preservation | **133** `client`+`e2e` hashes match the image; **14,296** protected artifacts unchanged |

The unit layer now tests the boundary itself. `browser-download.spec.ts` asserts that one detached anchor
receives the file's URL, its `download` name and `rel="noopener"`, that the object URL is still alive one
millisecond before the lifetime and revoked at it, and that two overlapping saves each get their own
revoke. The service and Creator specs observe the real `File` the app hands over instead of a mocked
`saveAs` argument, which is a stronger assertion than the one it replaced: name, MIME and text are read
from the blob the browser would have downloaded.

The browser layer holds the bytes. Every calendar the end-to-end suite saves — through the shared
`downloadICS()` helper and through the KL29 inline save — is now checked for a leading `efbbbf`; the KL31
case adds the default filename `duely.ics`, `BEGIN:VCALENDAR` as the first fifteen bytes and the exported
summary. The BOM check is the one byte-level property a download boundary can plausibly change, so it is
now a failing assertion rather than a hope.

A detail worth keeping: the new probe captures, rather than schedules, any timer whose delay equals
`DOWNLOAD_URL_LIFETIME_MS`. Scheduling it for real keeps Angular's zone unstable, and `whenStable()` then
waits the full forty seconds; eight Creator specs timed out before that was understood. The delay itself
is still pinned by the boundary spec's fake timers.

To reproduce the KL31 half without the full harness, mount this task's evidence directory at `/evidence`,
mount `playwright.config.cjs` at `/evidence/playwright.config.cjs`, build with `npm run build:server:prod`,
and run `npx playwright test --grep "KL31 download boundary" --config=/evidence/playwright.config.cjs`.

The three negative controls are attributable to the decision. Removing the hand-off fails exactly the two
web-service specs; setting the lifetime to 0 fails the lifetime spec alone; injecting a BOM fails the KL31
case at `not.toBe('efbbbf')`. Each restores the source and re-hashes it, and a preflight assertion rejects
the image if any `.ts` or `.html` file still imports `file-saver`.

`run-4/` is the accepted evidence. `run-1/` through `run-3/` are kept because each stopped on a defect in
my harness, not in the product: ESLint prints no `N problems` line at zero problems; Vitest omits a zero
segment, so an all-failed run reads `Tests  2 failed (2)`; and the Playwright config was mounted beside
the evidence instead of at the path the argument named. The browser gate also caught a real mistake in the
new case — `localStorage` was seeded before any navigation, so it ran on `about:blank` — which is why the
image was rebuilt before the accepted run.

No route, storage key, dependency version, locale key or export format moved. Electron is not launched
here, so the native dialog, its cancel path and its write errors remain KL33's; the lifetime is asserted
with fake timers rather than by waiting; and Chromium remains the only verified engine. KL31 is accepted
and committed as `efbc5b4`, KL33 opens next, and no push happens before KL35 is accepted.

<a id="kl33-verification"></a>
### KL33 desktop saving — verified and accepted 2026-12-04

KL33's delivery record gives the two approved answers: save
through a **capability bridge** — one preload function into the main process, detected at call time
rather than through `environment.isElectron` — and report a refused write in the **inline export card**.
Two images carry the evidence. `duely-kl33:implementation`
(`sha256:69aa408f9a48eba9651715da9f75e37eac0bf5e61c69a6069efdfd18e0f4f195`) derives `FROM
duely-kl31:implementation`, copies `client`, `e2e`, `electron` and `scripts`, and installs `xdotool` plus
`x11-utils` for the dialogue harness. `duely-kl33:desktop`
(`sha256:45a600bc18009135aef95fe798483f8889a6931cf251b56a812b7b8eb63081b8`) derives from that image and
adds the GTK/Chromium runtime and the Electron binary, which it downloads at **build** time; nothing is
fetched at run time.

| Gate | Actual result |
| --- | --- |
| Focused specs (boundary, both storage services, Creator, appointment form, locale parity; 6 files) | exit 0, **60/60** |
| Lint | exit 0, no summary line, i.e. **0 errors / 0 warnings** |
| Application / spec / Electron type-checks | exits 0 / 0 / 0 |
| Full units, UTC / Europe/Berlin / America/New_York | each exit 0, **443/443 passed / 0 failed** |
| `save-ics` Node gate (no window; injected dialogue and writer) | exit 0, **8/8 checks**, esbuild 0.28.2 |
| Negative control, desktop bridge ignored | expected exit 1, **7 failed / 2 passed** |
| Negative control, BOM injected before the calendar text | expected exit 1, **1** node-gate failure |
| Negative control, cancel reported as saved | expected exit 1, **1** node-gate failure |
| Negative control, preload names the channel itself | expected assertion failure on the channel literal |
| Electron production build | exit 0; preload carries `duely:save-ics` and `exposeInMainWorld`, and none of `showSaveDialog`, `writeFile`, `MAX_SAVE_BYTES` |
| Build-script suite | exit 0 with the three Node contexts (main, preload, server) |
| Production server build | exit 0; built document still carries `<html lang="en"` |
| Production Chromium suite, `--project=server` | exit 0, **49/49**, retries 0 |
| KL31 browser subset (`--grep "KL31 download boundary"`) | exit 0, **1/1** |
| Source parity / preservation | **146** `client`+`e2e`+`electron`+`scripts` hashes match the image; **14,459** protected artifacts unchanged; lock still 947 entries; `npm ls --depth=0` clean |
| Desktop acceptance, image `45a600bc…`, `--network none` | exit 0, **14/14 checks** |

The Node layer owns the decision logic, because `electron/save-ics.ts` imports nothing from Electron:
the dialogue and the writer arrive as dependencies, so a plain Node process asserts the request rules
(a name never carries a path, `.ics` is always present, an oversized or malformed request opens no
dialogue), that accepting writes exactly `Buffer.from(text, 'utf8')`, that a cancel and a path-less
answer both resolve `{saved: false}` without touching the disk, and that a failed write propagates.

Everything else in that module is a boundary assertion rather than a behavioural one, and the harness
names the property with each one: the main process sets the preload, registers the handler before the
window exists, and both checks the sender's `webContents` and the frame origin; the preload exposes
exactly one object once, imports no `fs`, `path` or privileged module, and keeps the save module
type-only; the channel literal exists in one module; the window still carries `sandbox: true`,
`contextIsolation: true`, `nodeIntegration: false` and the `will-attach-webview` refusal. A future edit
that widens the bridge fails with a reason rather than a diff.

The **desktop gate** is where the dialogue stops being a mock. It builds the application it is about
to launch, asserts the emitted preload bundle, then starts Electron as uid 1000 under Xvfb with
`--security-opt seccomp=unconfined` on the container — Chromium's Zygote cannot start without it — and
with `chrome-sandbox` at 4755 root:root. Playwright is deliberately absent: its launcher adds
`--no-sandbox`, which would hide exactly the property under test. The renderer is driven over the
DevTools protocol, the dialogue over `xdotool`, and the two are joined by the promise the renderer
holds while the toolkit is open.

Driving a GTK save dialogue with no window manager has four traps, all now encoded in the harness.
`windowfocus --sync` works but does not route keystrokes to the name entry — the entry has to be
clicked. `Ctrl+A` moves focus to the file list, so the entry is cleared with `End` and repeated
`BackSpace`. The `.ics` suffix is pre-selected, so typing an absolute path without clearing yields
`duely.ics.ics`. And the inline path-completion popup swallows the first click on Save unless `Tab`
commits it. The dialogue's own title arrives through `WM_NAME` ("Kalender speichern" in the German
run), which is how the localized title is proven without a title bar to photograph.

The four saves are attributable. Accepting writes 144 bytes, sha256
`dae6f43df9f58f1bd5968ca720f0bd65ad02f86ab7d541dd93ace292139fb361`, equal to the request, eight CRLF
sequences, no LF-only line, no BOM. Cancelling resolves `{saved: false}` and leaves the folder as it
was. Saving over an existing destination replaces it with 133 bytes, sha256
`088c2b3aae41707915eb3fe35e645f5039a3fd4b65254ac151b3647d76078792` — this toolkit asks no second time,
which is recorded as observed. A write the file system refuses rejects over IPC with
`EACCES: permission denied, open '/tmp/kl33-save/locked.ics'` and the renderer shows the German
`SAVE_FAILED` card; the refusal case uses a read-only **file** in a writable folder because the
dialogue itself rejects an unwritable folder. The last check drives the form's own Save button and
lands 547 bytes, 26 lines and one event, then repeats it against a read-only destination to photograph
the card.

Settings persistence is proved in the same run rather than assumed: the time zone and language are
chosen through the real controls (native select for the zone, Material select for the language), the
stored object and the "Kalender speichern" label are read after a reload **and** after the process is
replaced. Nothing in this task moved settings onto disk — they stay in `localStorage`, and the
relaunch proves Chromium's profile persists them.

To reproduce the implementation half, build `Dockerfile.implementation` from this workspace, then run
`node /evidence/implementation-gates.cjs` in that image with `--network none`, the workspace mounted
read-only at `/workspace`, an empty directory at `/evidence`, and `implementation-gates.cjs`,
`save-ics-gate.mjs` and `playwright.config.cjs` mounted into `/evidence` beside it; `KL33_IMAGE_ID` is
what the preflight records. To reproduce the desktop half, build `Dockerfile.desktop` on top, then run
`node /evidence/desktop-gate.cjs` the same way with `--security-opt seccomp=unconfined` and the gate
mounted at `/evidence/desktop-gate.cjs`; it builds, launches and drives the app, writes
`desktop-gate.json` and five screenshots, and gives up after twelve minutes.

`run-4/` and `desktop-1/` are the evidence. `run-2/` stopped because the Node gate sat in `/evidence`,
where `esbuild` does not resolve; `run-3/` stopped on my own expectation for the bridge control (five
failures — the correct count is seven, and one browser case and the absent-bridge case still pass).
The six probes under `kl33/dev/` are what established the dialogue's keyboard behaviour before the
gate encoded it; they are scratch, not evidence. No dependency, route, storage key, export format,
server file or packaging manifest changed, and the `.deb` was not rebuilt or installed, so installed
form remains with KL02 and KL17. Chromium is still the only verified browser engine, the web path
still has no caller-visible write failure, and screen-reader judgement stays KL36's. KL33 is accepted
and committed as `5a20ea8`; no push happens before KL35 is accepted.

<a id="kl34-verification"></a>
### KL34 dead artifacts and source guidance — verified and accepted 2026-12-04

KL34's delivery record gives the two gate answers: **delete all four** unreachable environment
variants, and keep week numbers **as a separate task** (KL42, since declined). Deletion was approved
only after
two independent proofs on the unchanged tree — a zero-import scan over `client`, `e2e`, `electron` and
`scripts`, and both `--stats-json` build metafiles, which list **1,248** development and **1,251**
production inputs with `client/environments/environment.ts` as the only environments input. The layout
half is the same principle applied to a defect: the margin is reset and the result **measured**, never
hidden with `overflow-x: hidden`.

The gates ran in `duely-kl34:implementation` (`sha256:cc9136997c93`), built `FROM duely-kl34:base` —
`node:26-slim` (Node 26.13.1) plus `npm ci` and Playwright's Chromium. The Docker image store had been
reset between sessions, so this implementation image is **not** derived from
`duely-kl33:implementation`; every result below was measured in the new image rather than inherited
from earlier ones.

| Gate | Actual result |
| --- | --- |
| Full units, UTC / Europe/Berlin / America/New_York | each exit 0, **443/443** passed / 0 failed |
| Lint | exit 0, no summary line, i.e. **0 errors / 0 warnings** |
| Application / spec / Electron type-checks | exits 0 / 0 / 0 |
| Build-script suite | exit 0 with the three Node contexts |
| Electron production build | exit 0; the preload still carries `duely:save-ics`, and the built document still carries `<html lang="en"` |
| Production server build | exit 0 |
| Production Chromium suite, `--project=server` | exit 0, **50/50**, retries 0 (49 accepted + the KL34 case) |
| Layout measurement, 12 route/viewport combinations + 4 dark captures | 1/1; overflow **0**, `body` margin **0px** everywhere |
| Control rebuild with `margin: 8px` restored | expected exit 1, **1 failed / 0 passed** on the KL34 case only |
| Recovery after restoring the reset | 1/1 passed |
| Negative controls, source | a re-added import site is reported; a restored `date-input-polyfill` rule fails; a restored "legacy `@import`s below" sentence fails |
| Source parity / preservation | **142** `client`+`e2e`+`electron`+`scripts` hashes match the image; **14,656** protected artifacts unchanged |

**The measurement, before and after** (production bundle, Chromium, stored settings seeded so
`AutoRedirectGuard` does not divert the route under test)

| Fact | Before | After |
| --- | --- | --- |
| `scrollWidth` at a 375 px viewport | **383** (`body` 375 + the 8 px right margin) | **375** |
| Overflow, 12 route/viewport combinations | **8 px** on every one | **0 px** on every one |
| Overflow, four dark-mode captures at 1280 | **8 px** on every one | **0 px** on every one |
| Computed `body` margin | `8px 8px 8px 8px` | `0px 0px 0px 0px` |
| `date-input-polyfill` in the shipped CSS | present | gone |
| `#splashScreen` rule and its element | present | retained |

The guard belongs to the suite rather than to this run alone: `KL34 no horizontal overflow` in
`e2e/app.e2e.spec.ts` walks `/`, `/settings`, `/about` and `/legal` at 375, 800 and 1280 px and asserts
zero overflow **and** `margin: 0px`. Its discriminating power is the fourth control above — a rebuild
with the margin put back fails that case and nothing else.

**To reproduce:** build `Dockerfile.base`, `Dockerfile.before` and `Dockerfile.implementation` from
`.git/duely-batch-20261202/kl34/`, then run `node /gate/implementation-gates.cjs` with the harness
mounted read-only at `/gate`, the workspace at `/workspace` and an empty directory at `/evidence`,
`--network none`, `KL34_IMAGE_ID` set to the implementation image. It writes `implementation-gates.json`
and one log per gate; the measurement spec (`measure/measure.spec.js`) and the suite config
(`suite.config.cjs`) are mounted beside it. The before-run uses `before-gates.cjs` against
`duely-kl34:before` and writes `before-gates.json`, `before-metafiles.json`,
`before-import-sites.json` and `measurement-before.json`.

**Evidence:** `.git/duely-batch-20261202/kl34/run-5/` is the after-run (gate JSON, every log, the
50-case browser result tree and 16 after captures); `run-3/` is the before-run. Failed attempts are
kept rather than overwritten: `run-0/` measured nothing because the first visitor is redirected to
`/settings`; `run-1/` and `run-2/` stopped on my own wrong expectations (16 px instead of 8; `sap.m`
class names where UI5 web components render in shadow roots); `run-4/` stopped on the gate's reading of
ESLint's absent summary (`null !== 0`) after two stops where the harness matched itself.

No dependency, route, storage key, export format, server file, packaging manifest or design token moved,
and the type-only imports change no emitted byte. Chromium is still the only verified browser engine; the
native window was not launched, so desktop saving remains KL33's evidence. The week-number measurement
is a fact about the retained UI5 picker, not a feature: that feature was opened as KL42 on the same
day and declined, so the picker still reports no
week number for the date in the field. Screen-reader judgement stays KL36's. KL34 is accepted and
committed as `39c9f5d`; no push happens before KL35 is accepted.

---

<a id="kl43-verification"></a>
### KL43 one caption per date row — verified and accepted 2026-12-04

KL43's delivery record quotes the request verbatim: the date
rows showed two names for one field, `From` in front of the control and `From: Select date and time`
above it. The inline caption is removed and the surviving one is set 1.3x its size. The size is pinned
by measurement, not by reading the stylesheet:

| Fact | Before | After |
| --- | --- | --- |
| Captions per date row | 2 (`.field-label` + the picker's label) | **1** (the picker's label) |
| Caption place | one in front of the control | **above** the control, aligned to its left edge |
| Caption size, From/To rows | 0.875 rem = **14 px** | 1.1375 rem = **18.2 px** |
| Caption size, UNTIL picker | 14 px | **14 px** (unchanged) |

The mechanism is one CSS custom property, `--duely-picker-label-size`, read by the picker with its old
size as the fallback and set only on `.date-row`. The controls prove each half: restoring the span
fails the "no duplicate" assertion, writing `0.875rem` fails the 1.3x measurement, and moving the
property from `.date-row` to `form` fails the UNTIL measurement — which is what makes "1.3x" specific
to those two rows rather than to every picker in the app.

The gates ran in `duely-kl43:implementation` (`sha256:19dda1d0…`), built `FROM duely-kl34:base` so the
runtime and dependency layer are the accepted KL34 ones.

| Gate | Actual result |
| --- | --- |
| Full units, UTC / Europe/Berlin / America/New_York | each exit 0, **443/443** passed / 0 failed |
| Lint | exit 0, no summary line, i.e. **no problems reported** |
| Application / spec / Electron type-checks | exits 0 / 0 / 0 |
| Build-script suite | exit 0 with the three Node contexts |
| Electron production build | exit 0; the preload still carries `duely:save-ics`, the built document still carries `<html lang="en"` |
| Production server build | exit 0; it also builds the Angular client that the suite drives |
| Production Chromium suite, `--project=server` | exit 0, **51/51**, retries 0 (50 accepted + the KL43 case) |
| Control: inline caption restored | expected exit 1, **1 failed** |
| Control: caption back at 0.875rem | expected exit 1, **1 failed** |
| Control: property widened to `form` | expected exit 1, **1 failed** |
| Recovery after restoring the source | 1/1 passed |
| Source parity / preservation | **142** hashes match the image; **12,126** protected artifacts unchanged |

**To reproduce:** build `Dockerfile.implementation` from `.git/duely-batch-20261202/kl43/` and run
`sh .git/duely-batch-20261202/kl43/run.sh <run-name>`. The runner mounts the workspace read-only at
`/workspace`, the harness read-only at `/gate` and an empty directory at `/evidence`, with
`--network none`. It writes `implementation-gates.json` and one log per gate, plus the browser result
tree for each run.

**Evidence:** `.git/duely-batch-20261202/kl43/run-1/` is the green run. `run-0/` is kept rather than
overwritten: it stopped inside the gate's own source assertions, on the gate reading the CRLF
component stylesheet with plain newlines, before any unit or browser work began.

**Boundaries:** Chromium only, at the suite's default 1280 px viewport in the theme the case opens
with; the visual and density matrix stays KL36's, and no screenshot is attached. The size is a `rem`
value, so it follows a reader's root font size rather than freezing at 18.2 px. Nothing was measured
in the desktop window. KL43 is accepted and committed as `84602ff`; the push hold then ran to KL35.

---

<a id="kl35-verification"></a>
### KL35 modernization and rejected alternatives — accepted 2026-12-04

KL35's decision record, in `git log`, carries the 18-row matrix. This section
adds how the sizes were produced and how to reproduce them, because the task's own rule is that the
planning-era KB estimates are not measurements.

The harness builds the shipped production bundle inside `duely-kl43:implementation` — the image the
KL43 gates accepted — with `--network none`, and refuses to measure unless the image source set is
byte-identical to the workspace (**146** files compared by hash, before anything else runs).

| Measured fact | Value |
| --- | --- |
| Initial JS | 786,880 B raw / **208,228 B gzip** (main 552,987 / 130,847) |
| Initial CSS, all eight accents | 27,328 B raw / 3,607 B gzip |
| Lazy JS | 2,862,703 B raw / 532,948 B gzip |
| Material's share of the initial main chunk | **34.6%** (227,587 metafile bytes) |
| zone.js polyfill | 35,876 B raw / 12,822 B gzip — 6.0% of initial gzip |
| `MatTable` ceiling, with the CDK table | **19.2 KiB gzip** |
| `MatTooltip` ceiling | **618 B gzip** |

| Check | Actual result |
| --- | --- |
| Production client build inside the image | exit 0, `stats.json` emitted |
| Baseline `npm run lint` | exit 0 with **no output at all** |
| Overlay scan, `consistent-type-imports` and `prefer-inject` at `error` | 92 files; **106** type-import findings (78 application / 28 spec), **54** `prefer-inject` findings |
| Per-identifier classification | 22 wholly injection-token statements, 23 mixed, 33 wholly safe; **50** unsafe identifiers against **146** safe |
| Control: autofix `legal.component.ts`, then rebuild | exit 1 — **`NG2003: No suitable injection token for parameter 'translate'`** |
| Source parity | **146/146** hashes identical |
| Decision coverage | **18/18** rows |

The control is the load-bearing one. `consistent-type-imports` cannot tell a service that appears only
in a constructor parameter list from a data type, so its autofix converts the injection token and the
AOT compiler stops the build with `NG2003`. That is why both rules stay off and `eslint.config.js` did
not change.

**To reproduce** (each script mounts the workspace read-only at `/workspace`, the harness read-only at
`/gate` and an evidence directory at `/evidence`, with `--network none`):

```sh
sh .git/duely-batch-20261202/kl35/run.sh run-2           # build, file sizes, per-package split
sh .git/duely-batch-20261202/kl35/kl35-scan.sh run-2    # baseline lint + overlay rule scan
sh .git/duely-batch-20261202/kl35/kl35-control.sh run-2 # autofix one file, then rebuild
```

The classification step runs the script against an existing evidence directory:

```sh
docker run --rm --network none \
  -v "$PWD":/workspace:ro \
  -v "$PWD/.git/duely-batch-20261202/kl35":/gate:ro \
  -v "$PWD/.git/duely-batch-20261202/kl35/run-1":/evidence \
  -w /gate duely-kl43:implementation node /gate/classify-type-imports.mjs
```

**Evidence:** `.git/duely-batch-20261202/kl35/run-1/` holds `bundle.json`, `source-hashes.json`,
`lint-scan.json`, `lint-baseline.txt` (empty output), `type-import-classification.json` and
`control.json` (the autofix diff and the `NG2003` text). `run-0/` is kept: it stopped in my own
aggregation, which concatenated esbuild's `{bytesInOutput}` objects instead of reading the number, so
its per-package table is corrupt and its file sizes are not.

**Boundaries:** KL35 is a decision task, so no source file changed and no unit or browser suite was
re-run; KL43's 443 units and 51 cases remain the runtime evidence and this section makes no new
behavioural claim. Entry-point sizes are ceilings, not deltas — per-module tree-shaken builds were not
made. Gzip is zlib level 9 over the built artefacts and comparable only within these records. Nothing
was measured in the desktop window. KL35's acceptance on 2026-12-04 discharged the push hold opened
by KL31; the delivery commit is `995f6a5` and no push was performed.

<a id="kl35-forms-verification"></a>
### KL35 follow-up — the dead `FormsModule` declaration, accepted 2026-12-04

The only source change KL35 authorised, accepted together with KL41 and committed as `045cb8f` (1
file, no push): `client/app/settings/settings.component.ts` no longer imports or declares
`FormsModule`. The Settings template is reactive throughout — `[formGroup]` plus 11
`formControlName` bindings, no `ngModel` — and `NgForm`'s selector excludes `[formGroup]`, so the
module never attached.

| Check | Actual result |
| --- | --- |
| Changed files against the accepted tree | **1**, both lines |
| Units on UTC, Europe/Berlin, America/New_York | **443/443** on each host |
| Lint | exit 0, no problems reported |
| Three type-checks, `scripts/build.spec.mjs`, both production builds | exit 0 each |
| Production browser suite | **51/51** |
| Shipped JS, two builds differing only in those lines | 3,649,583 → **3,649,344 B raw**; 741,176 → **741,166 B gzip** |
| Initial main chunk | 552,987 → **552,730 B raw**; 130,847 → **130,843 B gzip** |

The controls are the point. Restoring the declaration makes only the source assertion fail while the
build and all 51 cases stay green — that is what makes the import "dead" rather than merely unused.
Removing `ReactiveFormsModule` instead stops the client build with `NG8002: Can't bind to
'formGroup'`, so the harness can tell a dead import from a live one.

**To reproduce:**

```sh
sh .git/duely-batch-20261202/kl35-forms/run.sh run-3     # units, lint, type-checks, builds, 51 cases, controls
docker run --rm --network none \
  -v "$PWD":/workspace:ro -v "$PWD/.git/duely-batch-20261202/kl35-forms":/gate:ro \
  -v "$PWD/.git/duely-batch-20261202/kl35-forms/measure-4":/evidence \
  duely-kl43:implementation node /gate/measure.cjs        # the two-build bundle comparison
```

**Evidence:** `.git/duely-batch-20261202/kl35-forms/run-2/` (gate logs and `gates.json`) and
`measure-3/` (`measure.json`, both builds' per-file sizes). `run-1/` is kept: it failed before any
gate ran because the assertion matched `FormsModule` inside `ReactiveFormsModule`.

**Boundaries:** no locale, storage, export or settings-contract change; no dependency; the desktop
window was not opened; nothing was pushed.

<a id="kl41-verification"></a>
### KL41 published legal notice — accepted 2026-12-04

Committed as `23cb868` (10 files, no push). `/legal` reads one file from the deployed assets —
`assets/legal-notice.json`, shaped `{"en": "<fragment>", "de": "<fragment>"}` — once per session,
and renders the shipped placeholder until a usable fragment arrives. The fragment goes through the
existing `[innerHTML]` binding, so Angular's sanitizer stays the injection boundary.

| Check | Actual result |
| --- | --- |
| Changed source files against the accepted tree | **9**, of which **3** are new (service, its spec, the example notice) |
| Units on UTC, Europe/Berlin, America/New_York | **460/460** on each host (443 + 17 new) |
| Lint | exit 0, no problems reported |
| Three type-checks, `scripts/build.spec.mjs`, both production builds | exit 0 each |
| Production browser suite | **52/52** (51 + the KL41 case) |
| Deployed assets | `legal-notice.example.json` ships; no `legal-notice.json` does |
| Protected artifacts | **12,480** unchanged |

The controls are what the case is worth. Ignoring the loaded notice fails exactly the four cases that
render it (4 failed / 456 passed); bypassing the sanitizer fails exactly the one case that states what
it strips (1 failed / 459 passed); disabling the mechanism in the browser makes the KL41 case fail with
the published text absent. The five placeholder cases stay green under the first control, which is
correct and is recorded rather than glossed: they test absence, not the feature.

The sanitizer was measured, not assumed. Angular 22 strips `id`, `data-*` and `style` attributes while
keeping `class`, removes `script`/`style` elements with their text, and drops `javascript:` URLs — so
the specs hook on classes, and one assertion pins that a `style` attribute does not survive.

**To reproduce:**

```sh
sh .git/duely-batch-20261202/kl41/run.sh run-3   # assertions, types, lint, units ×3, builds, 52 cases, 3 controls
```

The harness restores `client/app/settings/settings.component.ts` to the accepted bytes before anything
runs and proves both hashes, because the workspace still carries the unaccepted KL35 follow-up. The
result therefore describes KL41 alone and cannot be read as accepting that other change.

**Evidence:** `.git/duely-batch-20261202/kl41/run-2/` (`gates.json`, one log per gate, the 52-case
result tree, three control runs, the recovery run) plus `smoke-1…3/` and `probe-1/`, the throwaway runs
that found the null-language type error, the service-request ordering and the sanitizer allowlist.
`run-1/` is kept: it stopped on the harness naming the production build and the suite identically,
before any control ran.

**Boundaries:** the file is read once per session; nothing authenticates the publisher; rebuilding
overwrites `assets/`; the web path assumes the server's static root; the desktop path is built but no
Electron window was opened; no screenshot; no compliance claim.

<a id="kl36-verification"></a>
### KL36 capture matrix and 800×600 interaction pass — accepted 2026-12-04

Committed as `b0f8260` (5 files, no push). The git-excluded capture script is replaced by
`e2e/capture-matrix.cjs`, which photographs **63 cells** of the served production build, reads every
theme and accent label back off the document and sizes the real viewport to the content before a
plain screenshot. `docs/visual-matrix.json` is the manifest of that capture: per cell the requested
label, the measured theme/accent/width/height/overflow, the byte count and the image SHA-256.
`e2e/visual-matrix.spec.ts` drives six interactions in all four shells at exactly 800×600 and
measures density on each.

| Check | Actual result |
| --- | --- |
| Changed source files against `ef88c19` | **6**, of which **3** are new |
| Cells | **63** — three empty-storage redirect cells plus 5 routes × 2 modes × 2 accents × 3 widths |
| Determinism | three captures: identical manifest bytes, **63/63** identical images, 63 distinct hashes |
| Sideways overflow | **0 px** in every cell |
| Lint | exit 0, no problems reported (the new `.cjs` included) |
| Units (UTC) | **460/460**, 31 files; no unit added — the change set is E2E tooling |
| E2E type-check, build-script suite, production server build | exit 0 each |
| Production browser suite | **58/58** (52 + 6), retries 0 |
| Interaction outputs | **24** screenshots, **24** attachments, **4** `.ics` files |
| Preserved artifacts | **234** stored captures, `TODO-notes-he.md` and the old capture script unchanged |

The controls are what the numbers are worth. Not applying the shell fails all six interaction
cases on the document theme; blocking the save fails exactly the save/reload case; pinning every
capture seed to light/red makes the tool abort on `02-settings-0375-light-blue.png` with
`labelled light/blue, measured light/red` and write no manifest; forcing the page to 1200 px fails
the six density assertions and makes the capture abort on `01-default-0375.png` with
`the page overflows sideways by 825 px`. Restoring the tree passes **6/6** and reproduces the
committed manifest byte for byte.

The stored `after` set is **not** a pixel baseline for this one and no delta is claimed against it:
every stored image is 8 px wider than the viewport it was taken at (383/808/1448) because the old
pass photographed a page that still carried the UA body margin KL34 reset, heights differ by +8 px in
36 cells and +3 in 8, the four creator cells at 375 read 1433 against 1106, the about page moved in
all three widths (963 → 983, 1153 → 1127, 1259 → 1211), and the stored settings cells disagree with
each other (927 and 935) — the resize artefact again. Compare a new capture only with another
capture from this tool.

**To reproduce:**

```sh
sh .git/duely-batch-20261202/kl36/run.sh run-7   # attribution, lint, units, 58 cases, 3 captures, 4 controls, recovery
```

The tool itself is `npm run capture:matrix` (after `npm run build:server:prod && npm run
start:server`), and it refuses an existing output directory rather than overwriting evidence.

**Evidence:** `.git/duely-batch-20261202/kl36/run-6/` (`gates.json`, one log per gate, the 58-case
result tree, three captures, four controls, the recovery) plus `smoke-1…7/`, `probe-1…6/` and
`run-1…5/`, the throwaway runs that found the `fullPage`/autosize race, the two settings heights and
the label mismatch before a gate claimed anything.

**Boundaries:** Chromium only, one device scale, through the production server — no Electron window,
no Ozone flags, so desktop acceptance stays with KL33, M1, KL37 and KL38. No screen reader or
accessibility tree is driven. The twelve `03-creator` cells are date-bound (`capturedOn` records the
day); a recapture on another day differs in those images alone. The PNGs are not committed; only the
tool, the spec, the manifest and this guide are.

<a id="kl37-verification"></a>
### KL37 Windows packaging — deferred 2026-12-04

No gate ran: the task was **decided, not implemented**. On the gate answer *"Defer with a written
trigger"* — with *NSIS installer and portable zip, x64 only* recorded as artifact intent and
*unsigned, local only* for signing — nothing was added to `electron/package.json`, no lockfile or
dependency moved and no artifact was built.

| Measured 2026-12-04 | Value |
| --- | --- |
| Build targets | `linux.target: ["deb"]` plus a `mac.category`; there is no `win` block |
| Execution environment | gate image reports `linux arm64`, Wine absent, `--network none` |
| Windows toolchain in the tree | `electron-builder` 26.18.1, `electron-builder-squirrel-windows` 26.18.1, `electron-winstaller` 5.4.0; `@electron/windows-sign` 1.2.2 optional |
| Windows artifacts | none anywhere; nothing was built |

A Linux container can assemble an installer but cannot launch it, and an unlaunched installer is not
platform evidence in this project. The register therefore records a trigger rather than a partial
result: a Windows x64 machine or VM with native authority (then install, launch, five routes plus the
empty-storage redirect, both locales, platform saving and the sandbox read-back, all recorded
verbatim), or an explicit request for a build-only artifact (then both x64 artifacts, unsigned,
recorded as built and never launched).

**Evidence:** `.git/duely-batch-20261202/kl37/` — `README.md` plus `container.txt`, `config.txt` and
`lockfile.txt`, the verbatim measurement output behind the table.

<a id="kl38-verification"></a>
### KL38 deb-only scope — retained and re-verified 2026-12-04

The gate answer was *"Retain deb-only"*, with *"Fresh build replacing the `dist/` deb"* and *"Install,
launch, routes, locales, saving"* fixing how the decision would be measured. No target was added and no
tracked file changed; the artifact in `dist/` was replaced (that directory is git-ignored) and the
package was then treated as the user's own: installed, launched, driven and saved through.

| Measured 2026-12-04 | Value |
| --- | --- |
| Target | `linux.target: ["deb"]`; no AppImage, rpm, snap or flatpak target exists |
| What this environment can mount | neither `/dev/fuse` nor `fusermount`; an AppImage here would be extract-only |
| Rebuilt artifact | `duely_2.0.0_arm64.deb`, 97,137,736 B, `sha256 c3a4b9f5…`, `Installed-Size 289,169` |
| Install | `dpkg -i` exit 0, 164 files, `/usr/bin/duely` → `/opt/Duely/duely`; the postinst chose the namespace branch |
| Launch | uid 1000 under Xvfb with `--network none`: `Duely/2.0.0 … Electron/45.5.0`, renderer `Seccomp: 2` |
| Routes and locales | 7 states with their shipped titles, English and German from the deb's own dictionaries |
| Saving | the real GTK dialogue: accept (137 B, byte-equal, no BOM, 8 CRLF), cancel, overwrite, and a refused write that rejects with `EACCES` |
| Build-to-build drift | 132 payload files, 131 identical across three builds; `changelog.gz` differs because gzip stores the build time |

Two things to take from it. The only Linux artifact this workspace can accept in the form a user meets
it is the deb — installed and then launched — so a second format would ship with weaker acceptance than
the first. And "retained" did not mean "unchanged": the deb that had been sitting in `dist/` was from
2026-11-11, two runtimes behind the tree, which the same driver shows by refusing it on its version.

**Reproduce** (Docker only; `package` needs the network once for the Electron archive):
`sh .git/duely-batch-20261202/kl38/run.sh build`, then `… package`, then `… launch`.

**Evidence:** `.git/duely-batch-20261202/kl38/` — `packaging.json` (22 checks), `installed.json`
(48 checks), the three debs, 10 screenshots, every log, the determinism comparisons and
`control-old-deb/`, which installs the superseded artifact and records where the driver rejects it.

<a id="kl40-verification"></a>
### KL40 server fallback policy — corrected 2026-12-04, unknown routes reversed by T14

The gate fixed the policy: a navigation is GET or HEAD, an `Accept` that negotiates to `text/html`, a
last path segment without a dot and nothing below `/assets`; `server/app.ts` tests exactly that. KL40
answered an unknown extensionless route with 200 because the server kept no route list. T14 removes
that: `client/app/app-paths.json` lists the pages, a listed path answers 200, and every other
navigation answers 404 with the same application document. `404` is not listed, so it answers 404
too. Every other unmatched request stays `404 text/plain`.

The KL40 measurements follow as the record of the decision that T14 reversed for unknown routes.

| Measured 2026-12-04 | Value |
| --- | --- |
| Matrix | **39/39** cases on the production image: methods, Accept values, dotted and `/assets/` misses, nested routes, existing assets, gzip and identity |
| Before | the same matrix on the unedited tree: **23/39**, its 16 failures are exactly the former 200-index answers |
| Control | the pre-change source, bundled and driven: all 16 now-404 cases answer 200 with `index.html`, the other 23 unchanged |
| As shipped | the image's own CMD and `USER node` (uid 1000): root 200, `/settings` 200, missing asset/licence/POST 404 |
| Published notice | a written `assets/kl40-published.json` is served as JSON under either Accept; a missing one is 404 |
| Notices | image `/app/LICENSE` and `/app/dist/server/static/3rdpartylicenses.txt`; Electron app directory `LICENSE` and `static/3rdpartylicenses.txt` |
| Gates | four `tsc` projects 0 errors, lint 0, **460 units / 31 files** in UTC and Berlin, E2E **109 passed / 7 skipped** (58 `server`, 51 `dev`), both images built |

What a green root-page probe no longer hides: a missing asset, a dotted path and any non-GET request
are genuine 404s. Since T14 an unknown extensionless route is one too, and it still carries the
application document, so the client's not-found view starts and returns home after a delay. The E2E
`server` project exercises the real Express process and asserts these status codes, so its passing
cases are browser evidence for this policy, not only CLI probes.

**Reproduce** (Docker only): `sh .git/duely-batch-20261202/kl40/run.sh all`, then
`docker run --rm --ipc=host duely-kl40:dev npx playwright test` for the browser half.

**Evidence:** `.git/duely-batch-20261202/kl40/` — `http-matrix.json` (39 cases) and
`http-matrix-before.json` (23/39), `control-old.json`, `licences-server.json`,
`licences-electron.json`, `default-user.json`, `published-asset.json`, `e2e.log` with the copied
reports, every gate log and the harness.

<a id="kl44-verification"></a>
### KL44 series horizon and VTIMEZONE coverage — decided and accepted 2026-12-04

The gate answered *"Cap at 2080 and cover it"*. RFC 5545 §3.2.19's naming rules were already met —
every named value carries `TZID`, one `VTIMEZONE` per `TZID`, and never on `DATE` or UTC values. §3.6.5
was not: a series with no end was written as an unbounded `RRULE` while its `VTIMEZONE` covered a window
of about five days. Such a series now carries `UNTIL 2080-12-31`, read as the last included day in the
event's zone, and the table reaches that instant.

| Measured 2026-12-04 | Before | After |
| --- | --- | --- |
| Weekly `Europe/Berlin`, no end | 1 observance, window 29 Nov – 4 Dec 2026, **31/60** starts disagree with ICU | 109 observances, window to 3 Jan 2081, **0/214** |
| Weekly `America/Santiago`, no end | 1 observance, **22/60** | 109 observances, **0/214** |
| Weekly Berlin, `UNTIL` 2027-12-31 | 3 observances, 0/60 | 3 observances, 0/57 |
| Weekly Berlin, `COUNT` 40 | 2 observances, 0/40 | 2 observances, 0/40 |
| One-off | 1 observance, 0/1 | 1 observance, 0/1 |
| One zone's table | 8 lines / 143 B / 0.3 ms | 548 lines / 10,187 B / 35 ms |
| Control: cutoff removed | — | 1 observance, **31/60**, first 2027-03-30 |

Each start is resolved twice — through the emitted table (§3.6.5 reading) and through ICU's earliest
instant whose zoned clock equals the written digits (§3.3.5) — so "0 mismatches" means the file and the
zone agree, not that a fixture agrees with itself. The control rebuilds the old window from the same
prepared event and still finds the defect, which is what keeps a green run honest.

Gates: **466 units / 31 files** on `TZ=UTC` and `TZ=Europe/Berlin` (460 + 6), `eslint .` 0 problems,
four `tsc` projects 0 errors, `build:prod` 0, browser **109 passed / 7 skipped** (58 `server`, 51 `dev`).
The browser gate is the one that does not always finish green: of four full-suite runs on this tree
three failed one or two cases — the picker's end field receiving its value twice
(`07.11.2032, 01:45:4507.11.2032, 01:45:45`, at the repeated fall-back hour), the KL36 compact download
once not arriving within 20 s, the KL26 round trip's download twice not firing. None of them enters the
export plan (a default appointment is `frequency: 'NEVER'`), and the same rate appears on a pre-KL44
`client/` snapshot mounted identically: the picker case failed 2 of 3 runs here against 1 of 3 there,
the KL26 download 1 of 6 on each. Re-run before reading a single browser failure as a regression.

**Reproduce** (Docker only): `sh .git/duely-batch-20261204/kl44-tzid/gates.sh "$PWD" "$PWD/.git/duely-batch-20261204/kl44-tzid"`
runs every gate. The coverage probe needs a bundle of the tree first: pipe `export { prepareExport }`
from `export-plan` and `exportTables` from `zone-table` into the image's esbuild (`--bundle --format=esm`,
`--outfile=bundle.mjs`), then run `probe-capped.mjs` and `measure-size.mjs` in `node:26-slim`. The
mounting matters — the image's `/app/e2e` is an older snapshot — so `e2e/` and `playwright.config.ts`
are mounted beside `client/`. For a flake control, `git archive 4a00fa7 client | tar -x` unpacks the
pre-change client into `pre44-client/`, which is mounted in place of `client/` and run with the same
line selector.

**Evidence:** `.git/duely-batch-20261204/kl44-tzid/` — `probe-never.{mjs,log}` (before),
`probe-capped.{mjs,log}` and `measure-size.{mjs,log}` (after), `gates.sh` with one log per gate,
`e2e-run{1,2,3}.log`, `e2e-pristine.log`, `e2e-harness-fixed.log`, the isolated flake runs
(`flake-picker-{isolated,pre44}.log`, `flake-kl26-{isolated,pre44}.log`) and `pre44-client/`, the
archived `4a00fa7` client they ran against.

### The packaged runtime's source of truth (T10, 2026-12-05)

`build:electron:prod` stages `dist/electron/package.json` itself, writes `build.electronVersion` into it
from the root `electron` pin, and removes `node_modules`, `package-lock.json` and `npm-shrinkwrap.json`
from `dist/electron` before staging. The reason is the resolver, not tidiness: `app-builder-lib`'s
`getElectronVersion()` reads `<projectDir>/node_modules/electron/package.json` **before** it looks at any
manifest, so an `npm install` left in `dist/electron` on 2026-11-11 — when the pin was still 45.2.3 —
decided what the deb carried. Local builds packaged 45.2.3 while CI, which starts from a clean checkout,
packaged the declared 45.5.0: one commit, two different products.

Measured here on 2026-12-05: the staged manifest carries `electronVersion: "45.5.0"`; the arm64 deb is
97,137,640 B, `License: MPL-2.0`, the same four licence artefacts; `ELECTRON_RUN_AS_NODE=1` on the
unpacked binary reports **Electron 45.5.0 / Node 24.22.3 / Chromium 156.0.8078.109**. As a control, a
fake `dist/electron/node_modules/electron` pinned at 45.2.3 was planted after staging: the build still
packaged 45.5.0, and the next `build:electron:prod` removed it.

The dated records above (§4's B0, B12, E2 and R2 entries) measured 45.2.3 and stay as evidence of the
state before this change; they are not the runtime the current build ships.

### KL51 the picker race under a UI5 render — verified and accepted 2026-12-05

KL49 left this race to the browser suite. UI5 2.29.0's `DateTimePicker` applies a programmatic `value`
inside its own render queue (`onBeforeRendering` → `_render` → `RenderQueue.process`), and that write to
the inner `<input>` collapses the selection, so text composed against the old selection lands at the
wrong offset and the change handler rejects it. Its capture shows the adapter was not writing under the
caret: the form wrote both fields at 410.6 ms while they were blurred, UI5 rendered at 422.5 and 423.7 ms
— after the test had focused (416.8) and selected all (421.9) — the inner write at 424.8 ms collapsed
`[0,20]` to `[20,20]`, and the insert at 441.1 ms appended.

The remedy is in the adapter. `applyText()` skips a value that repeats the text the element already
holds (UI5 compares the string, so the assignment would be a no-op; the skip also clears a stale held
write; measured: reassigning the same text leaves the selection at `[0,20]`),
defers a differing value while the host is `document.activeElement` (measured: the `ui5-date-time-picker`
host, not the shadow input, is the document's active element), and otherwise assigns and settles the
render in that same task through UI5's exported `renderImmediately`, called on the host and on every
shadow-subtree element that carries `_render`. The walk is not defensive: with the same-task read of the
inner input, the host-only call leaves the old text in place (`14.03.2032, 03:30:15`) while the subtree
pass leaves the new text (`28.03.2032, 02:45:45`), and no flush at all leaves it old too. A write held
back by focus is applied by the next `blur`; an invalid draft keeps it dropped. Restoring the selection
after the write was KL49's other acceptable remedy, but the wrapper cannot observe the
assignment-to-render window reliably, and removing the window is testable.

| Probe matrix, 2026-12-05 | Before (unguarded) | After |
| --- | --- | --- |
| `fill-tab` Europe/Berlin de | **1/40** | **0/40** |
| `fill-tab` America/New_York en | **6/40** | **0/40** |
| `type-tab` Europe/Berlin de | 0/15 | 0/15 |
| `fill-no-tab` Europe/Berlin de | **1/15** | **0/15** |
| `barrier-fill` Europe/Berlin de | 0/40 | 0/40 |
| `ui5-focused-set` de | 0/2 | 0/2 |
| `synthetic-change` de | 0/2 | 0/2 |
| control `forced-race`, `observations.doubled` | **2/2** | **2/2** |

The control still doubles, by design: it assigns the element's `value` from the page, out of band from
the adapter, so it measures the probe rather than the guard and proves the matrix can still see KL49's
failure. The `fill-tab` rates are timing-dependent — KL49 recorded 2/40 de and 3/40 en; this tree
measured 1/40 and 6/40 unguarded — so the deterministic evidence is the control plus the barrier-free
suite below, not a single rate.

KL49's test-side barrier is gone: the `settlePicker` helper and its 13 call sites were deleted from
`e2e/app.e2e.spec.ts` (−41 lines). Without it, the twelve wall-clock cases ran five times on the
unguarded tree: **4 green, run 4 red** on `[server] UI5 wall clocks: Europe/Berlin en` with
`Expected: "11/07/2032, 01:45:45 AM"` and `Received: "11/07/2032, 01:45:45 AM11/07/2032, 01:45:45 AM"`,
the doubled value at the repeated fall-back hour. On the guarded tree all five runs are **12/12 green**,
and the KL26 round trip with `--repeat-each=12` is **24/24** before and after. That is the exit evidence:
the race is gone from the product, not waited out by the test.

Gates: **467 units / 30 files** in `TZ=UTC` and `TZ=Europe/Berlin` (463 + the four new adapter tests),
`eslint .` 0 problems, five type projects 0 errors, `build:prod` 0, `docs:check` 0, browser
**109 passed / 7 skipped** in one run.

**Reproduce** (Docker only, inside `duely-development`, from `/app`):
`sh .git/duely-batch-20261205/kl51/kl51-matrix.sh before|after` runs the probe matrix;
`sh .../kl51-suite.sh before|after` runs the barrier-free wall clocks five times and the KL26 repeat;
`sh .../gates.sh types|runtime` runs the battery.

**Evidence:** `.git/duely-batch-20261205/kl51/` — `feasibility.json` (active element, the control, single
and tree same-task reads, the 300 ms selection survival, the same-value reassignment), `before/` and
`after/` with one directory per mode plus `matrix.log`, `suite.log`, five wall-clock logs and `kl26.log`
per phase, `gates/` with one log per gate, and `fix-backup/` (the five adapter files and the pre-change
e2e spec).

## 5. The baseline contract (must not move without authorization)

The last full-suite migration run reported the partition below. Commit `74a271d` subsequently changed
holiday fixtures and the failing CollisionDetector test title from 2017 to 2032; its focused Docker
run stayed **1 failed / 2 passed**, and spec type-checks passed. The full suite and failing-name hash
were **not** remeasured at that fixture-refresh checkpoint. The subsequent authorized P0 full run
is recorded separately in §4. Preserve the migration counts/hash as historical evidence; the renamed
test cannot match the old failing-name list verbatim.

The explicitly approved I1 task integrated P1 and established the **current 55F/70P unit and
8F/14P E2E baseline**, reproduced exactly by B0's clean images and again unchanged by A1's patched
images in §4. Preserve that classified failure set unless separately authorized work
changes it, and account for names **and causes**, not just totals. The following migration/P0 partition
is retained **as historical evidence**, not the current main-tree gate target:

> **Superseding note (A3 → I2 → A4 → A2, 2026-11-10).** The authorized Angular 21/Vitest 4 batch moved the
> unit baseline: the working tree now runs **52 failed / 74 passed (126)** over **5 failed / 12 passed
> files (17)** with the same failure names and causes, the focused C/F Europe/Berlin selection stays
> **3F/21P (24)**, E2E stays **8 unexpected / 14 expected** with 0 skipped/flaky, lint stays
> **0 errors / 7 warnings**, and the harness emits **73** `Error retrieving icon` messages because more
> specs execute. A4 (Angular 22 / TypeScript 6) reproduced every one of those numbers exactly, and A2
> (Vitest 5.1.0 / jsdom 31.0.0) reproduced them again with a byte-identical failing-name set while
> removing the per-worker storage warnings (**13 → 0** for the full suite, **3 → 0** in the focused
> run). Treat 55F/70P as the A1-era record, not as the target for a current Docker run; re-derive
> failing names against the current tree with §7's recipe.
>
> **Superseded again by I3 (2026-11-10).** The approved lint/export/tooling batch changed the target:
> units are **4 failed / 122 passed (126)** over **4 failed / 13 passed files (17)** with names hash
> `eb0f981c…` (48 A2 failures repaired, none added), focused Europe/Berlin stays **3F/21P (24)**, and
> E2E is **20 expected / 2 unexpected** (0 skipped/flaky) because the six public export guards now pass
> without any `e2e/app.e2e.spec.ts` edit. Lint stays 0E/7W, the holiday oracle is delta-free in UTC and
> Europe/Berlin, and the worktree now runs Playwright 1.65.0/Chromium 1254 in
> `duely-i3-development:20261110`. Use the §4 I3 table as the live target.
>
> **Superseded once more by D2 (2026-11-10).** The date-library migration repaired the stale-start and
> UNTIL-hydration guards but added six `time-zone-names` tests, so units are now
> **2 failed / 130 passed (132)** over **2 failed / 16 passed files (18)**, focused Europe/Berlin is
> **1F/23P (24)**, and E2E is **22 expected / 0 unexpected** (0 skipped/flaky) with an identical control
> run. Use the §4 D2 table as the live target.

> **Final target after the cycle (E1a, reproduced by R2, 2026-11-11).** E1a added one alias-list spec,
> so the suite ends at **2 failed / 131 passed (133)** over **2 failed / 16 passed files (18)** with the
> same two names — the 2032 holiday oracle and `CreatorComponent.saveText` under option C — focused
> Europe/Berlin **1F/23P (24)**, E2E **22/0** twice, lint **0E/7W**.
> R2 reproduced every count unchanged after a lockfile-only refresh. This is the live target; the
> notes above are its history.

| Metric | Value |
|---|---|
| Tests | **24 failed / 49 passed (73 executing)** |
| Test files | **5 failed / 12 passed (17)** |
| `Error retrieving icon duely:*` messages | **44** |
| Compile-time `NG8xxx` errors | **0** |
| Runtime `NG0xxx` errors | **0** |
| G1 / G2 tsc | **0 / 0 errors** |
| G3 `TS2322\|TS2531` | **0** |
| i18n key parity | **127 EN / 127 DE** |

That closure ran the two client projects as `G1 / G2`. The gate set is now five TypeScript projects (§4);
the row above remains the record of that run.

The **44 icon messages** are cosmetic: `provideDuelyIcons()` runs from `app.config.ts`, which spec
TestBeds do not load, so each `<mat-icon svgIcon="duely:...">` logs a lookup warning per render.
Every affected spec still passes. **D19 supersedes decision 12:** this is test-harness-only, not
user-facing (L-ICON-01); browser registration uses bundled literal SVGs.

The deferred failing-name partition must **neither improve nor regress** without the user-initiated
test/date or coverage phase. Do not silently fix, drop, skip or rebaseline a deferred test. If the
partition changes unexpectedly, stop and investigate while preserving unrelated working-tree edits.

### The date-library timezone and export oracle (D2, 2026-11-11)

D2 selected **`date-fns` 4.4.0 + `@date-fns/tz` 1.5.0** (user decision, superseding the earlier Luxon
choice). Neither that choice nor ical-generator's optional peer is proof of automatic VTIMEZONE
generation or of future timezone laws. `@date-fns/tz` reads Intl/runtime timezone data: do not claim a
bundled tz payload, a fixed gzip saving, exhaustive IANA correctness, or that the rejected alternatives
must be re-evaluated before proceeding.

The oracle below survived from the retired 2026 migration record, where full Moment data and an
independent `Intl.DateTimeFormat` agreed on **Europe/Berlin +120 minutes** at every instant. Test old
and new libraries in **separate processes**: Moment builds share one zone registry, so loading two in
a single process silently overwrites one and makes both report identical offsets. Cross-check
`timeZoneName: 'shortOffset'` with the selected runtime.

| UTC instant | Expected offset (minutes) |
|---|---|
| `1980-06-15T12:00:00Z` | 120 |
| `2020-07-15T12:00:00Z` | 120 |
| `2026-07-15T12:00:00Z` | 120 |
| `2030-07-15T12:00:00Z` | 120 |
| `2031-03-30T01:30:00Z` | 120 |
| `2031-06-01T12:00:00Z` | 120 |
| `2031-07-15T12:00:00Z` | 120 |
| `2035-06-15T12:00:00Z` | 120 |
| `2035-07-15T12:00:00Z` | 120 |
| `2035-10-28T00:30:00Z` | 120 |
| `2080-07-15T12:00:00Z` | 120 |
| `2126-07-15T12:00:00Z` | 120 |
| `2200-06-15T12:00:00Z` | 120 |

Extend it with winter +60, both sides of the spring and autumn transitions, DST gaps and folds,
negative-offset zones and a non-hour-offset zone, saved user-selected zones and aliases, `UTC`,
leap/month/year boundaries, a date-only UNTIL and a 100-year projection. Test offsets at far dates
without generating enormous recurrence lists, and distinguish instant-preserving conversion from
wall-time/date-preserving arithmetic. Investigate changed runtime timezone legislation instead of
blindly updating fixtures. Agreement with `Intl` is not wholly independent of the library, because
`@date-fns/tz` wraps it — the isolated Moment comparison, known transition expectations and semantic
ICS/consumer checks remain the additional evidence.

D2 measured it in both images: 25 instants × 6 zones = **150 offsets, 0 mismatches**; both sides of the
2031/2035 transitions; `America/New_York`, `Asia/Kolkata`, `Australia/Lord_Howe` (+10:30) and `UTC`;
the aliases `Asia/Calcutta`, `US/Eastern` and `Etc/UTC` resolving to canonical offsets; the default
UNTIL emitted as the date-only `2126-11-10`; leap-day projections `2025-02-28` (+1 y) and `2124-02-29`
(+100 y); and the four alarm offsets identical between libraries. Two deliberate non-equalities are
recorded with reasons (DST-gap end, old local formatting).

The declined trimmed Moment build stays declined; adding an UNTIL cap to make
it viable would be an unauthorised behaviour change. Luxon, dayjs and Temporal remain historical
alternatives, not current standards-status claims.

**Later note (KL44, 2026-12-04).** An UNTIL cap now exists, and it was authorised: a series with no end
is published through 2080-12-31 so that its finite `VTIMEZONE` covers every instance (§3.6.5) — see
[ADR-0002](adr/0002-endless-series-horizon.md) and the section above. That is not a licence to reinstate
the trimmed Moment build, which stays declined, nor a change to this oracle: every offset in the table
above remains as measured.

---

## 6. Historical migration/P0 partition — 24 deferred failures

This table preserves the pre-P1 diagnosis, not current test/source coverage. P1/I1 added executing
guards and repaired the collision assertion loops; B0 reproduces the 55-name baseline in §4.
At that historical checkpoint all original 24 failed names remained loud, classified and deferred;
the subsequent A3/D1/D2 repairs supersede that status. Phase 6's `TranslateStore` repair unmasked the 19
appointments-service failures. Later commit `be16352` fixed the null-repeating crash, exposing
residual assertions in two of the same tests; their names and the partition stayed unchanged.
The diagnosis and disposition of these failures are in the commits that repaired them; what is still
true is in [LIMITATIONS](LIMITATIONS.md).

| Group | Count | Current failure |
|---|---|---|
| `saveAs` | 3 | `web-storage.service.spec` ×2, `electron-storage.service.spec` ×1; non-configurable CJS namespace |
| CollisionDetector | 1 | Stale holiday expectation plus index-0 assertion loop |
| `saveText`, option C | 1 | `creator.component.spec` stale valid-array expectation; removal deferred to coverage review |
| ICS-string / simple-event expectations | 2 | Missing expected UTC `Z` suffix; event timezone `null` instead of `Europe/Berlin`, **not** an unresolved null crash |
| `ical-generator toJSON()` drift | 10 | Start/end ISO strings rather than Date objects; event timezone `null`; separate production collision-boundary defect in (a.7) |
| Ordinal-weekday `byDay` | 7 | Source passes rejected `'-3WE'`-style codes; inverse calculation also passes day-of-month as month |

**Per-file totals (the 5 failed files):**

| File | Failures |
|---|---|
| `CollisionDetector.spec` | **1** |
| `appointments.service.spec` | **19** (toJSON drift 10 + ordinal-weekday 7 + residual ICS/timezone expectations 2) |
| `creator.component.spec` | **1** |
| `electron-storage.service.spec` | **1** |
| `web-storage.service.spec` | **2** |
| **Total** | **24** |

### Why they were deferred at the historical checkpoint

These failures were **deferred by user decision** to a future test-and-date phase or, for the positive
`saveText` test, a user-initiated coverage review. Most were subsequently repaired by approved work;
only the holiday collision assertion and positive Creator test remain red in KL01. Realistic positive
coverage is now the planning direction, not authorization to delete the test. Do not fix, drop or
skip the remaining failures under unrelated work.
The full diagnosis and disposition, including the production recurrence/collision defects that
test-only expectation changes would not repair, are in the commits that repaired them; what is still
true is in [LIMITATIONS](LIMITATIONS.md).

---

## 7. The reproducible failing-name capture (and the trap that broke the naive version)

The strongest form of the baseline contract is a sorted list of failing test **names**, with their
causes, compared against the applicable approved capture. KL01's current capture is
**`.git/duely-batch-20261111/kl01/final-run/failing-names.txt`**: two names with SHA-256
`18a9e5f4b3a02bc697f265cc14e2629f289c7abf79debe832d41ae2b73427b30`.
A1's **`.git/duely-a1-20261110-refresh/failing-names.txt`** has 55 normalized names, byte-identical
to B0's and the retained I1 capture; it is historical (§4). Do not compare current tests to an old
24- or 55-name file as though no intervening integration had been approved.
The historical capture remains at **`.git/duely-failing-names-baseline.txt`**. It is durable via the
`.:/app` bind mount but **not committed** or portable to another checkout. The historical md5 is
`172d78996b50c84e38211b529d76ab0b`; preserve an existing baseline instead of overwriting it.
Commit `74a271d` intentionally renamed the failing holiday test to 2032 (§5), so the old names are
not a current exact-match oracle. P0's separately authorized full-suite capture (§4) recorded only that known rename and established
`fa0bdd93490bc4cbdf2103d7a63878fe` in its task-specific file, without replacing this historical baseline.

### Current reporter normalization (KL01)

Preserve the actual child-process exit and full log first. KL01's extractor strips ANSI formatting,
uses only `FAIL` detail lines, removes either `duely` or `|duely|` project prefixes, deduplicates the
15 repeated holiday soft-assert details and sorts the resulting names. It never changes test titles,
fixtures or expectations. The unique-name count must equal the reporter's failed-test count.
The historical pipelines below are not a substitute for this current extraction or exit capture.

```js
const names = [...new Set([...log.replace(/\x1b\[[0-9;]*m/g, '')
  .matchAll(/^\s*FAIL\s+(.+)$/gm)]
  .map(match => match[1].trim().replace(/^(?:\|duely\||duely)\s+/, '')))].sort();
```

Run analysis of captured logs in Docker and write each new capture under its task evidence root.

### Historical capture recipes (preserved; select the current approved baseline first)

Bare `npm test` uses the Docker test setup without a manual environment variable.
Node 26's `localStorage` getter previously broke storage specs; **`vitest.setup.ts`**,
registered under `setupFiles` in `angular.json`, restores jsdom's storage globals before specs run
(§9). Since A2 (Vitest 5.1.0) the runner installs that storage itself and the setup file is a guard, so
this is not a guarantee for arbitrary future Node or runner majors — re-run §9's checks when either
moves. Do not pass `-e NODE_OPTIONS="--localstorage-file=…"`: it would mask a broken or missing setup
file.

After confirming that no baseline file exists, capture it once:

```bash
(
  set -C
  docker compose run --rm duely-dev npm test 2>&1 \
    | grep -aE '^[[:space:]]*FAIL[[:space:]]' \
    | sed -E 's/^[[:space:]]+//; s/[[:space:]]+$//' \
    | sort -u > .git/duely-failing-names-baseline.txt
)
```

`set -C` prevents overwriting an existing baseline. Check the full test result, the expected name
count and independently computed md5 before accepting the file; an empty/truncated capture is not
valid. The historical capture had **24 lines**; account explicitly for authorized changes (§5),
including the 2032 title, instead of requiring an obsolete hash or silently rebaselining.
`grep -a` preserves textual extraction if captured output contains NUL bytes.

### The diff command (must be empty against an established current baseline)

```bash
docker compose run --rm duely-dev npm test 2>&1 \
  | grep -aE '^[[:space:]]*FAIL[[:space:]]' \
  | sed -E 's/^[[:space:]]+//; s/[[:space:]]+$//' \
  | sort -u > .git/duely-failing-names.txt
diff .git/duely-failing-names-baseline.txt .git/duely-failing-names.txt   # MUST be empty
```

If the diff is **not** empty, stop and report the changed names. Diagnose it without resetting the
working tree or overwriting the baseline; preserve unrelated edits. Review the full unit output
as well, because a names-only pipeline does not verify successful compilation or all counts.

### Why the naive `grep -E '^\s*(×|✗|FAIL)'` pattern does NOT work

This is a genuine trap worth documenting:

- The Vitest reporter prints **every failure twice** — once as a `×` **summary** line and once as a
  stable `FAIL  |duely| <file> > <suite> > <test>` **detail** line.
- The `×` summary line carries a **volatile millisecond timing suffix** (`38ms`, `31ms`, …) that
  changes on every run.
- So the naive pattern matches **48 lines** (both the 24 `×` summary lines *and* the 24 `FAIL` detail
  lines), and because of the timings it is **non-reproducible** — two identical runs produce different
  output and the diff is never empty.

The working command matches only `^[[:space:]]*FAIL[[:space:]]`. P1's `expect.soft` guards can emit
multiple detail lines for one failed test (15 in C; four details for two failed F tests), so `sort -u`
deduplicates names. Require the unique-name count to equal the actual test reporter's failed-test
count; inspect every associated cause and preserve actual process exits. Historically, **24 unique
stable detail names** were byte-identical run to run. Reproducibility was verified: two consecutive fresh
`docker compose run --rm … npm test` captures produced byte-identical 24-line output (`diff` empty).

The historical 24 captured names are the failures partitioned in §6 — 1 CollisionDetector, 19
AppointmentsService, 1 CreatorComponent, 1 ElectronStorageService, 2 WebStorageService. I1 preserves
all of those and adds the two form and 29 public-export failed names (§4). Its normalized extractor
also collapses internal whitespace and strips ANSI/NUL; apply the same normalization before diffing
against I1. Keep every prior capture and write a new task-specific file for an authorized successor.

---

## 8. Playwright-in-Docker e2e suite and screenshot capture

This is the mechanism behind the migration's visual pass and the working path for browser-based
testing **today**. Chromium and its OS-level dependencies are **baked into the `duely-dev` image**
at build time (Phase 10); no manual install step is required.

### `playwright.config.ts` — REPAIRED in Phase 9

`playwright.config.ts` now defines **two projects** per locked decision 18:

| Project | `baseURL` | `webServer.command` | Port |
|---|---|---|---|
| `dev` | `http://localhost:4200` | `npm run serve` (= `ng serve`) | 4200 |
| `server` | `http://localhost:8000` | `npm run build:prod && npm run start:server` | 8000 |

Both servers start inside the same container as Playwright, so `localhost` resolves correctly.
The `server` project's `webServer.timeout` is **300 s** to cover the production build step.
`testMatch` is explicit (`**/*.spec.ts`) so only the Playwright-convention spec is collected.

**Historical defect (pre-Phase 9):** the old config pointed `baseURL` and `webServer.url` at
`:8000` while `npm run serve` published `:4200` — the port mismatch meant Playwright's readiness
wait never resolved, so `npm run test:e2e` hung indefinitely.

> **Express fallback (KL40, unknown routes reversed by T14).** The server answers a listed page with
> `index.html` and 200; an unknown extensionless navigation receives the same document with 404; a
> dotted path, anything below `/assets/` and every non-GET/HEAD request is a plain 404
> ([KL40 verification](#kl40-verification)). The `server` project now asserts those status codes;
> the HTTP matrix above is the direct KL40 evidence.

### How the container and ports work

- The `duely-dev` service builds Dockerfile's `development` target, now **`node:26-slim`** after B0
  (Node 26.13.0/trixie measured). The old floating `node:lts-slim` crossed Node majors historically.
  Compose bind-mounts `.:/app`, keeps `node_modules` as an anonymous volume, and declares ports
  `8000`, `4200`, `49152`; one-shot `run` needs explicit port publication. Upgrade gates use isolated
  task-specific images/outputs instead of that main-tree bind mount (§2).
- **Port 4200** = the Angular dev server (`ng serve`) — what the historical capture script shot
  (`BASE_URL = 'http://localhost:4200'`, resolved *inside* the container). KL36's matrix targets the
  production build on **8000** instead, because the acceptance claim is about the shipped bundle.
  Note: the default compose command (`npm run serve` = `ng serve`) binds to `localhost` inside the
  container, so published port 4200 is **not reachable from the Docker host** without an explicit
  `--host 0.0.0.0` override (the capture recipe below passes it). This is not a regression — at the
  parent the container ran `webpack --watch` and served nothing on 4200, so host access never worked.
  The in-container capture workflow is unaffected and in fact improved: the dev container now
  auto-serves on 4200.
- **Port 8000** = the Express static server (`server/app.ts`,
  `const port: number = Number(process.env.PORT ?? 8000)`, serving `dist/server/static/browser`) —
  the built-app path targeted by the second Playwright project.
- The retained development image ships **`@playwright/test` 1.65.0**, declared and resolved at
  that version, with Chromium and its OS-level dependencies installed by Dockerfile's `development`
  stage. KL01 exercised both Chromium projects twice. The old 1.64.1 / v1248 / Chrome for Testing
  156.0.8078.4 figures describe the earlier image, not the current browser baseline. Browser revision
  metadata in KL01's `final-verification.json` identifies revision 1254 / Chrome for Testing
  158.0.8127.18; this does not imply Firefox/Safari support.

### The recipe

**Running the full E2E suite** (22 executions across both projects since I1; B0 reproduces 8F/14P):

```bash
# Single command — browsers are pre-installed in the image, both web servers
# are started automatically by playwright.config.ts webServer entries.
docker compose run --rm duely-dev npx playwright test
```

No `-T` flag is required when invoking from a standard interactive terminal. The `-T`
(no pseudo-TTY) flag is only needed when the calling environment lacks a TTY — for example,
piping stdout, running from certain CI harnesses, or invoking through a subprocess without
`stdin` attached. If you see `the input device is not a TTY`, add `-T`.

**Historical screenshot capture workflow** (the git-excluded `capture-after-shots.cjs`, kept only to
reproduce the stored migration baselines):

```bash
# 1. Start a long-running dev server on 4200, named so it can be exec'd into.
docker compose run --rm --name duely-serve -d duely-dev \
  npx ng serve --host 0.0.0.0 --port 4200

# 2. Run the capture script inside the same container (it targets localhost:4200).
#    --output-dir is MANDATORY; omitting it aborts to protect the reference baseline.
docker exec -w /app duely-serve node e2e/capture-after-shots.cjs \
  --output-dir docs/migration-shots/phase9-after

# 3. Stop the container when done (never `docker compose down`).
docker stop duely-serve
```

> **Historical note (pre-Phase 10):** Steps 2 and 3 of the old recipe required manual
> `npx playwright install-deps chromium` and `npx playwright install chromium --only-shell`
> inside the running container. These are now **obsolete** — the Dockerfile's `development`
> stage provisions Chromium and all OS-level libraries (libnss3, libatk, libgbm, libasound2,
> libatspi2.0, …) at build time, pinned to the exact `@playwright/test` version from
> `package-lock.json`. A build-time assertion hard-fails if the driver and browser versions
> diverge.

Because `.:/app` is bind-mounted, the PNGs land directly on the host under
`docs/migration-shots/` (git-excluded), no copy step needed.

### The capture matrix — KL36 replaced the historical capture tool

The migration's visual pass used `e2e/capture-after-shots.cjs`, which is git-excluded: neither the
script nor its PNGs were ever committed coverage. KL36 replaced it with tracked artefacts:

| Artefact | Role |
|---|---|
| `e2e/capture-matrix.cjs` | captures **63 cells** from the served production build |
| `docs/visual-matrix.json` | committed manifest: per cell the requested label, the **measured** `data-theme` / `data-color` / overflow, and the image SHA-256 |
| `e2e/visual-matrix.spec.ts` | six interactions × four shells at exactly **800×600**, each asserted (`--grep=KL36`) |

```bash
# Build and serve the shipped bundle, then capture into a NEW directory.
npm run build:server:prod && npm run start:server            # port 8000
node e2e/capture-matrix.cjs --output-dir /tmp/kl36-matrix     # = npm run capture:matrix
```

`--output-dir` (or `CAPTURE_OUTPUT_DIR`) is mandatory; the directory must be new or empty, every file is
written with `O_EXCL`, and the four preserved capture directories are refused outright, so no earlier
evidence can be overwritten. The PNGs stay in the git-excluded `docs/migration-shots/` tree; only the
manifest is committed.

**The 63 cells.** The empty-storage redirect is captured once per width (3 cells, labelled `default`
because that is the state it renders). The five seeded route states are captured 2 modes × 2 accents ×
3 widths (60 cells):

| # | Route state | Notes |
|---|---|---|
| 1 | `/` with **empty** localStorage | `AutoRedirectGuard` redirects to `/settings`; one `default` cell per width, no theme/accent variant is claimed |
| 2 | `/settings` | timezone, language, location, colour scheme, calendar metadata |
| 3 | `/` with settings loaded | the creator: full appointment form |
| 4 | `/about` | licence and architecture |
| 5 | `/legal` | translated notice |
| 6 | unknown path (`/nope`) | wildcard redirect to `/404` |

- **Widths:** 375 / 800 / 1440. The context starts at height 900 and the capture grows the viewport to
  the page's own content height, so no cell is cut off; heights therefore differ per cell and are
  recorded in the manifest.
- **Themes and accents:** `light` / `dark` (`settings.themeMode`) × `red` / `blue` (`settings.color`),
  seeded into `localStorage` through a `/settings` visit before the route loads.
- **Labels are measured, not assumed.** Each cell reads `data-theme`, `data-color` and
  `scrollWidth - clientWidth` from the document and aborts the run when they disagree with the filename
  or when the page overflows sideways. The historical script's redirect branch varied theme and accent
  in the filename but never applied them — four names for one state (T5, `37837df`). The
  manifest's `measured` block is what makes that impossible to repeat.
- **Context:** a fresh `browserContext` per cell, `deviceScaleFactor: 1`, `locale: 'en-US'`,
  `timezoneId: 'Europe/Berlin'`.

**Capture parameters are part of the evidence.** Playwright's `fullPage` screenshot resizes the layout
viewport (`captureBeyondViewport`) while the frame is painted, which re-runs `cdkTextareaAutosize`: the
creator's description field settled at its 48 px autosized height in some cells and stayed at its 30 px
CSS height in others, so two otherwise identical runs differed in three creator cells. The tool sets the
real viewport to the content height (up to five 250 ms rounds) and takes a plain screenshot instead; two
independent runs then produced byte-identical manifests and 63/63 identical images. Do not reintroduce
`fullPage` here to "keep the old height".

**Readiness waits (do not skip):** before each shot the tool waits for `document.fonts.ready`, for
every `<img>` to `decode()`, an 800 ms settle, and then the viewport settle loop. **Never** use
`waitForLoadState('networkidle')` — the dev server's HMR websocket keeps the connection open and hangs
the wait indefinitely.

**Historical note.** The git-excluded `capture-after-shots.cjs` produced the stored 72-PNG `after` set
(6 route states × 2 themes × 2 accents × 3 widths, fixed height 900). Its redirect branch varied
theme/accent in the filename without applying them, and matching Electron's 800 px width never tested
its actual 800×600 window or expanded-form density (T5, `37837df`). Both gaps are what KL36
closed; the stored PNGs stay as history and keep their L-ICON-01 caveat.

**What the 800×600 interaction suite does and does not claim.** `e2e/visual-matrix.spec.ts` runs six
cases × four shells against the production build: expand every creator section and add a second
appointment; open the settings dropdowns and close them with Escape; save settings and keep them across
a reload; discard an unsaved draft on Back without writing storage; download a real `.ics`; walk the
creator with the keyboard and keep focus inside the window. Every case also measures density (no
sideways overflow, no control past the window width, no clipped text). That is browser evidence for the
smallest supported desktop window — it is **not** Electron acceptance (no window is opened, no Ozone
flags, no device scale) and it says nothing about how 375 or 1440 behave under interaction.

### Where the images land, and how they are diffed

- **After baseline:** `docs/migration-shots/after/` — **72 PNGs** (`<route>-<width>-<theme>-<accent>.png`).
- **Before baseline:** `docs/migration-shots/before/` — **18 PNGs** (6 route states × 3 widths, single
  theme/accent). The before-shots were captured with a companion `e2e/capture-before-shots.cjs`; that
  script was **git-excluded and removed after the migration session**, so only
  `e2e/capture-after-shots.cjs` survives on disk today. The before baseline PNGs remain.
- **KL36 matrix:** wherever `--output-dir` points — **63 PNGs plus `manifest.json`**; the committed
  copy of that manifest is `docs/visual-matrix.json`. The PNGs themselves stay git-excluded.
- **Diffing:** full-page PNGs are compared before-vs-after per route state × width. Expect a **large,
  legitimate** visual delta on *every* route: the navbar overlay fix (`54a4ffb`, which took the nav
  out of `position: fixed` and rendered it in flow above `main`) alone changes every page, on top of
  the whole Bootstrap→Material restyle. This delta is the point of the migration, **not** a
  regression — do not file it as one.

### ⚠️ Route `03-creator` date hazard

The creator route (`/` with settings loaded) renders **today's date** in the appointment form's
date inputs. Any visual diff against a stored baseline will therefore produce **12 permanent false
positives** (1 route × 2 themes × 2 accents × 3 widths) that change daily and cannot be resolved
by fixing code.

**Mitigation for future visual passes:** use same-session before/after isolation (capture both
within minutes of each other so the date is identical), or freeze/mock the date in the test
context (`page.clock.install()` in Playwright 1.45+), or mask the date-input region before diffing.

KL36's manifest is affected the same way: the twelve `03-creator` cells render today's date, so their
SHA-256 values are date-bound, and `capturedOn` records which day produced them. Two runs in one
session reproduce all 63 hashes; a run on another day reproduces the other 51. The capture does not
freeze the clock — the default date is part of the state being photographed — so compare creator cells
within one session and treat the other hashes as the durable record.

---

## 9. Troubleshooting

- **`npm test` on the host does nothing / fails.** Expected — host `node_modules` is empty. Use the
  Docker form (§2).
- **Failing-name diff is non-empty.** Stop and investigate/report; preserve the baseline and unrelated
  working-tree edits (§7).
- **`× … 38ms` lines appear in your capture.** You used the naive pattern; switch to the
  `^[[:space:]]*FAIL[[:space:]]` command (§7).
- **`Error retrieving icon duely:*` messages.** KL01 counted **74**, matching R2; 44 belongs to the
  migration baseline (§5). Count the error message, not every line containing `icon`: stack frames
  doubled the historical broad-match count to 88.
  Do not "fix" by adding `provideDuelyIcons()` to TestBeds.
- **Watch builds appear unchanged.** Verify a temporary executable source change, not a comment-only
  edit that emits identical bytes; restore only your own probe. `build:watch` watches Node bundles,
  not the Angular client (README, Commands overview).
- **Build output appears stalled.** Run one build per target with plain-progress output; a buffering
  output pipe or Docker-client CPU usage does not establish Docker-VM progress. Inspect build logs
  before launching a duplicate build or discarding useful cache.
- **Type-aware `eslint --fix-dry-run` cascades.** The historical run mixed in-memory fixes with an
  on-disk TypeScript Program. Verify the intended on-disk edits with normal lint before treating
  dry-run-only cascades as new source defects.
- **Custom browser harness fetch/selection differs.** Check `localhost` IPv4/IPv6 resolution against
  the server binding (the recorded Node-fetch workaround used `127.0.0.1`). A `mat-option` property
  binding need not appear as an HTML `value` attribute; assert the actual option selection/value.
- **`npm run test:e2e` cannot start / hangs.** Verify the port alignment: `playwright.config.ts`
  `webServer[0].url` must match the dev server's actual port (4200), and `webServer[1].url` must
  match Express (8000). If a port is occupied, identify its owner rather than killing an unrelated
  process; stop only the verification server you created.
- **Playwright: "browser not found".** Should not occur — Chromium is baked into the `duely-dev`
  image at build time. If you see this, the image is stale: run `docker compose build duely-dev`
  to re-provision. Verify with `docker compose run --rm duely-dev npx playwright --version`
  (expect 1.65.0 for KL01's lock) and inspect the image's browser cache. Confirm image, lock and
  installed browser identities before provisioning; do not trust an old anonymous dependency volume.
- **`npm test` suddenly fails ~37 extra specs with `TypeError: Cannot read properties of undefined
  (reading 'getItem')` in `StorageService.loadSettings`.** **FIXED 2026-11-01 and RE-PROVED BY A2 —
  this should no longer happen.** Cause, for the record: Node ≥ 26 defines an experimental
  `localStorage` getter on `globalThis` that returns `undefined` unless `--localstorage-file` is passed,
  and the Vitest 3.2.4 jsdom `populateGlobal` copied a window key only when it was absent from the Node
  global or allowlisted (`LIVING_KEYS`/`OTHER_KEYS`); neither storage key was allowlisted, so jsdom's
  working implementations were never installed. It was a Node-major artefact of the floating
  `node:lts-slim` base, never a suite regression. The original repair was **`vitest.setup.ts`**,
  registered under `setupFiles` in the `test` target of `angular.json`, reading the real jsdom window
  Vitest created (`globalThis.jsdom.window` — *not* `window`, which `populateGlobal` aliases back onto
  `globalThis`) and re-installing both storage globals. **Since A2 (Vitest 5.1.0) the allowlist itself
  contains both keys**, so jsdom's storage is installed before setup files run and the setup file takes
  its already-installed branch; A2 kept the file as a capability guard and proved it non-load-bearing
  (probe and storage/FileSaver/locale surface pass with and without `setupFiles`; the full suite without
  it reproduces the same 52 failure names). If the symptom returns, check in this order: (1) the
  `setupFiles` entry still points at `vitest.setup.ts`; (2) `vitest.setup.ts` still exists at the repo
  root; (3) the installed Vitest still allowlists both storage keys and still exposes `globalThis.jsdom`
  (A2's `vitest-environment.json` records the chunk and counts). Do **not** reach for
  `-e NODE_OPTIONS="--localstorage-file=…"` — that workaround was rejected because it breaks the
  project's zero-manual-steps property and would mask a broken setup.
- **~32 lines of `ExperimentalWarning: localStorage is not available because --localstorage-file was
  not provided` on stderr.** **HISTORICAL — 0 such lines since A2.** They appeared once per forked
  worker because the old setup file read Node's inert getter to detect the shadowing (13 blocks in the
  full suite, 3 in the focused run under A4). Vitest 5.1.0 installs jsdom's storage before setup files
  run, so nothing reads that getter and the block disappears; the counts did not move. If the block
  returns, it means something is reading `globalThis.localStorage` *before* the environment is
  installed — investigate rather than ignore.
- **`Error: N calls in "<file>" were defined outside of the module's top level scope` at transform
  time, pointing at correctly top-level `vi.mock`/`vi.hoisted` calls.** Vitest 5.1.0's mock-hoisting
  validation false-positives under the Angular builder when the same spec file also contains an **async
  arrow function**. Do not move or disable the mocks: move the awaited assertions into a module-level
  `async function` and let the `it` callback return it (both `storage/*.service.spec.ts` files do this).
  Async function declarations and expressions pass; async arrows fail. L-TEST-02 carries the measured
  matrix and the release check that would retire the workaround.
- **A container is still listed by `docker ps` after a run.** Identify ownership first; stop only
  a container created for this verification. Never stop unrelated containers or use blanket shutdown.

---

## 10. Related documents

- [AGENTS](AGENTS.md) — the operating contract this guide assumes.
- [LIMITATIONS](LIMITATIONS.md) — every limitation that is still true, with its owner and trigger.
- [Architecture](architecture/OVERVIEW.md) and [decisions](adr/README.md) — module map, the date/export
  and UI contracts, and the accepted decisions.
- [README](../README.md) — current standalone, layout/theme/icon and Settings development guidance.
- [Installation](../INSTALL.md) — Docker setup, build-output/runtime paths and licence artefact distribution.
- [AI task board](AI_TASKBOARD.md) — the open ledger for future tasks, their completion records and the
  standing execution contract.

The dependency-upgrade cycle and its `docs/TODO_UPGRADES.md` board closed and were retired on
2026-11-11; its plan and per-task records remain in Git history, its gate results are preserved in §4
of this guide, and the items it deliberately left held are in `docs/LIMITATIONS.md`. The
completed migration task board and local STATE handoff were consolidated and retired on 2026-11-09;
their remaining issues live in [LIMITATIONS](LIMITATIONS.md). Tracked implementation history remains
in Git, but
the git-excluded session records were never tracked and cannot be recovered from Git.
