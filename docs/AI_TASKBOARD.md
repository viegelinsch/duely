# Duely — AI Task Board

**Created:** 2026-11-11 · **Branch:** `dev-v2` · **State:** T9, T12, T13, T14, T15 and T16
`PROPOSED`, none approved; nothing is running.
**Predecessor:** the upgrade task board (`docs/TODO_UPGRADES.md`), retired on 2026-11-11 after every
numbered task closed and its single deferred item moved to
[the limitations register](LIMITATIONS.md) (L-PLATFORM-01).

This file is the ledger for future work. A task exists once it is written here, and writing it does
**not** authorize it. The upgrade cycle's plan and per-task records remain in Git history and its
measured gate results in [`docs/TESTING_GUIDE.md`](TESTING_GUIDE.md) §4; this board carries that
document's execution contract and evidence habits forward instead of duplicating them.

---

## 1. Standing execution contract

The operating rules have one home: [`AGENTS.md`](../AGENTS.md) — Docker-only execution, one approved
task at a time, Git untouched until asked, protected artefacts, named red gates, evidence written once,
sound only when the user is needed. They are not restated here.

Ledger-specific rules: a task exists once it is written below, and writing it does not authorise it; a
closed task is deleted from this file and its record is the commit; nothing resumes because it was next.

---

## 2. Task ledger

| ID | Task | Status | Record |
|---|---|---|---|
| T9 | Move to `electron-builder` 27 and carry no packaging override | PROPOSED | block below; supersedes T7.2 before execution |
| T12 | Revise every human-facing document into Simplified Technical English | PROPOSED | block below; cites ADR-0008 |
| T13 | Publish the production image to GitHub Container Registry | PROPOSED | block below; adds ADR-0009 |
| T14 | Answer an unknown route with 404 and leave it after a delay | PROPOSED | block below; reverses the KL40 200 decision |
| T15 | Serve a health endpoint and move the probe into the image | PROPOSED | block below; answers T13's open decision |
| T16 | Pin deployment identity in a hosted build | PROPOSED | block below; design decided 2026-12-07 |

**Status vocabulary.** `PROPOSED` — written here, not approved. `IN PROGRESS` — approved and
running. `DONE` — verified, recorded in its commit, and deleted from this file. `BLOCKED` — waiting on
something outside the task. `DEFERRED` — moved to [LIMITATIONS](LIMITATIONS.md) as a row. `CANCELLED` —
dropped by the user.

**Deferred elsewhere.** macOS packaging acceptance (**M1**, now L-PLATFORM-01) and every accepted or
upstream-owned item live in [LIMITATIONS](LIMITATIONS.md); the reasoning for each is in
[`docs/adr/`](adr/). They become tasks here only when the user asks for one, at which point the ledger
row cites the limitation ID.

**Deferred, unowned.** The `TESTING_GUIDE` slimming keeps its own approval checkpoint: §1–3, §5, §8–10
and §4's commands stay, the per-cycle result blocks go, and any deletion that would weaken §5's baseline
contract stops for a decision. Nothing starts it.

---

### T9 — Move to `electron-builder` 27 and carry no packaging override — PROPOSED

**Owner:** coordinator · **Needs:** the user's approval and a stable `electron-builder` 27;
`27.0.0-alpha.16` is the current `next` and no range in `package.json` can select a prerelease. Probed green
against that alpha on 2026-12-05 for the one path this project verifies, so the work waits on the release and
not on an unknown.

**Scope.** Two workarounds meet in one package and one upstream release retires both, so they are one task
and not two. `electron-builder` is pinned at `26.18.1` (the `v26` tag; `latest` is 26.18.0), and its
`app-builder-lib@26.18.1` declares `@electron/get ^3.0.0`, which is why `b88a915` added
`"@electron/get": "^5.1.0"` to drop the deprecated `boolean@3.2.0`. `27.0.0-alpha.16` declares
`@electron/get ^5.1.0` itself, so that override becomes inert and must be deleted **with** the bump: an
override outlives its parent's range silently and would pin the old major at the next one. Independently,
`26.18.1` reaches `rimraf@2.6.3` through a peer declaration (`dmg-builder`,
`electron-builder-squirrel-windows`) that npm installs automatically, so
`electron-winstaller@5.4.0 -> temp@0.9.4 -> rimraf@2.6.3` arrives although the deb is the only artefact this
project builds and verifies. `27.0.0-alpha.16` keeps that peer, but
`electron-builder-squirrel-windows@27.0.0-alpha.16` no longer depends on `electron-winstaller`, so
`electron-winstaller`, `temp` and the `rimraf@2.6.3` copy all leave with the same bump.

The bump is not one line. 27 moves `builder-util-runtime` to `10.0.0-alpha.15` and `dmg-builder` to 27, and it
adds a migration item this project has no policy for: v27 warns that update manifests are unsigned and that
publishing (or `forceCodeSigning`) fails until a signing key exists or the build opts out with
`updateManifest: false`, and the probe's deb carried a generated `app-update.yml`. Duely ships no auto-update,
so the opt-out is the likely answer, but it is a configuration decision, not a silent one.

In scope: the version change, the override deletion, the lockfile, the `updateManifest` decision, and the
artefact the 26 line builds today. Out of scope: removing `electron-builder`, changing a packaging target,
packaging on macOS or Windows, and any application dependency.

**Probed — `27.0.0-alpha.16`, 2026-12-05.** In a scratch copy with the override deleted, the lock re-resolved
905 -> 903 packages (26 in, 28 out); `npm ci` exited 0 with **no deprecation line**, `npm ls boolean
global-agent electron-winstaller temp` returned nothing, `@electron/get@5.1.0` appeared once, deduped between
`electron` and `app-builder-lib`, and `rimraf` was 6.1.4 only. `node -e "require('electron')"`,
`build:electron:prod` and `electron-builder --linux deb --arm64` all exited 0, producing a 97,146,192-byte
deb whose four licence artefacts (`resources/app/LICENSE`, `static/3rdpartylicenses.txt`,
`LICENSE.electron.txt`, `LICENSES.chromium.html`) and `License: MPL-2.0` match the 26 line. The 26 added
packages are mostly `@aws-sdk/*` and `@smithy/*` for `electron-publish`'s S3 path; the bump drops
`@electron/windows-sign`, `@malept/flatpak-bundler`, `postject`, `jake` and `tmp`.

**Probed — an override instead of the bump, 2026-12-07.** The bump is the fix; an override is not.
`"temp": { "rimraf": "^6.1.4" }` removes the deprecation line and the deb still packages (exit 0,
102,300,688 bytes), because nothing in a deb or NSIS build loads `electron-winstaller`. Two facts block
it. npm 11 ignores an overrides-only change. Both `npm install` and `--package-lock-only` report "up to
date" and leave the lock untouched, so the stale entry must be deleted by hand. A from-scratch lock is
worse; it re-resolves about 20 unrelated upgrades (`vite` 7.3.7 -> 8.4.1, `yargs` 17.7.2 -> 18.1.0,
`tar` 8.1.3 -> 8.1.4). `rimraf` 6 also exports an object, not a function, so temp's
`rimraf(path, { maxBusyTries: 6 }, callback)` throws `TypeError`; only `rimraf.sync` still works.

**Exit.** A stable `electron-builder` 27, the `@electron/get` override deleted in the same change, and a
clean `npm ci` silent about `boolean` and `rimraf`; `npm ls @electron/get` showing one 5.x while `npm ls
boolean` and `npm ls electron-winstaller` are empty; `node -e "require('electron')"` and
`build:electron:prod` exit 0; the arm64 deb built once with its four licence artefacts and `License:
MPL-2.0` matching the 26 line, and its `app-update.yml` and manifest warning accounted for by the recorded
`updateManifest` decision. NSIS and dmg are **not** claimed: macOS packaging is L-PLATFORM-01 and Windows is
unverified, so this task does not pretend to prove them. Lockfile delta explained package by package and
`docs-check` green. If 27 stable regresses the deb, the outcome is a limitation row naming the regression and
the version that still works; a workaround is not reinstated silently.

---

### T12 — Revise every human-facing document into ASD-STE100 — PROPOSED

**Owner:** coordinator · **Needs:** the user's approval and
[ADR-0008](adr/0008-simplified-technical-english.md).

**Scope.** Rewrite the prose of `AGENTS.md`, `README.md`, `INSTALL.md`, `docs/architecture/OVERVIEW.md`,
`docs/architecture/DATE-TIME-EXPORT.md`, `docs/architecture/UI-I18N-STORAGE.md`, `docs/LIMITATIONS.md`,
`docs/TESTING_GUIDE.md` and this board to the six rules in ADR-0008. Change words and sentence order
only. Every fact, number, identifier, command, link target and table cell keeps its meaning. Clarify a
sentence that hides two facts by splitting it, and do not drop a fact to reach a word count.

Out of scope: the bodies of accepted ADRs (immutable), `docs/rfc/`, `docs/migration-shots/`, the
translation JSON, licence text, third-party notices, and every source file except its comments.

Also in scope: the measure. Add a sentence-length check to `scripts/docs-check.mjs` for the files it
already names, and report it as a gate. The check has no exemption list at the start. If a sentence
cannot pass without a loss of meaning, the task stops for a decision and does not add an exemption.

**Exit.** For each file in scope, a before/after count of the sentences that break the 20-word and
25-word limits, and zero such sentences at the end unless the commit names the sentence and its
reason. `npm run docs:check` exits 0 with every budget met, every link intact and the new sentence
check reported. A fact check proves that no content was lost: the set of link targets, numbers and
identifiers is equal before and after, and every difference is named in the commit. The translation
JSON is untouched, so i18n parity cannot move. A commit that touches a source comment also reports
lint and the unit suite, because the file is executable.

**Record.** The commit message names every file, its before/after counts and its line delta.

---

### T13 — Publish the production image to GitHub Container Registry — PROPOSED

**Owner:** coordinator · **Needs:** the user's approval, and a namespace with `packages: write`.
The canonical upstream is `tubraunschweig/duely`, so a run in the fork publishes under the fork's
owner.

**Measured, 2026-12-07.** Compose names a built image after the checkout directory, so every service
reported a `duely-duely-*` tag until `docker-compose.yml` named all three images. The Dockerfile's
last stage is `development`, so a bare `docker build` produces the toolchain image and not the
runtime. The `production-server` stage declares no `HEALTHCHECK`, so the probe in `docker-compose.yml`
is lost under `docker run`. No file in the tree names a registry.

**Scope.** Add `.github/workflows/docker.yml`, triggered by `workflow_dispatch` and `v*` tags, with
`contents: read` and `packages: write`. Build the stage `production-server`; the target is explicit
because the default is the last stage. Build two native legs: `ubuntu-latest` for `linux/amd64` and
`ubuntu-24.04-arm` for `linux/arm64`. Push each leg by digest with `docker/build-push-action`, then
join the digests into one manifest with `docker buildx imagetools create`. Take the tags from
`docker/metadata-action`: version and major.minor on a `v*` tag, `sha-<short>` on every run, and
`latest` on a tag only. Set `org.opencontainers.image.source` to the repository URL, or the package
keeps no owner. Use `type=gha` for the build cache. Do not run `npm ci` on the runner; the Dockerfile
installs and builds inside the image.

The local name is in place: `docker-compose.yml` sets `image: duely-prod`. The workflow retags at
push, so a registry name never enters the Compose file. One decision to record: whether
`production-server` gains a `HEALTHCHECK` that repeats the Compose probe. Add ADR-0009 with the
registry, the triggers, the tag scheme, the two legs, that decision and the scan position for
L-ADVISORY-01. Add the pull command to the production section of `INSTALL.md`; `README.md` points
there and repeats no command.

Out of scope: Docker Hub; signing, attestation and provenance; base digest pinning, which KL50
removed; the gate set on the runner; and any change to `package.yml`.

**Exit.** A `v*` run exits 0 on both legs. `docker manifest inspect` lists both platforms for the
merged tag, and the record carries that digest and the resolved base digest. The probe exits 0
against the pulled image: `docker run -d -p 8000:8000`, then the Compose `node -e fetch(...)` command.
The record names the package visibility setting. `npm run docs:check` exits 0. A run before the tag
is a manual dispatch, and the record names the tags it produced. If `ubuntu-24.04-arm` is not
available, the outcome is an `amd64`-only image and a limitation row, not a multi-arch claim.

---

### T14 — Answer an unknown route with 404 and leave it after a delay — PROPOSED

**Owner:** coordinator · **Needs:** the user's approval. It reverses a KL40 decision, so the approval
covers that reversal.

**Measured, 2026-12-08.** `server/app.ts` answers every extensionless navigation with `index.html` and
status 200, so `/no-such-page` is a soft 404. The KL40 verification in
[the Testing Guide](TESTING_GUIDE.md#kl40-verification) records that 200 as a decision: "the server
keeps no route list". `client/app/app.routes.ts` declares four page paths, `''`, `about`, `legal` and
`settings`, a fifth route `404`, and a `**` route that redirects to `404`. `NotFoundComponent` holds
no timer and no `Router`. A production build of the server leaves no `prerendered-routes.json` in
`dist/server`, so no build artefact can supply the list. Every stored setting is a string, and
`loadSettings()` copies only the keys it names.

**Scope.** One list of page paths feeds the router and the server. The recommended home is
`client/app/app-paths.json`, imported by `server/app.ts`; a client spec proves the list and the route
table agree. The server answers 200 only for the listed paths. For every other navigation it answers
404 with the same application document, so the app still boots and can redirect. `/404` answers 404
too: it is the not-found answer, and the wildcard sends unknown paths there. Assets, dotted paths and
non-GET requests keep the KL40 answers.

On the client, `NotFoundComponent` reads a new persisted setting `redirectAfter404`: a string of whole
seconds, default `'10'`, and `'0'` disables the redirect. It navigates to `''` after that delay and
clears the timer on destroy. Add the field through the procedure in README "Adding a Settings field":
a default, a normalizer that clamps 0 to 3600, the control in `createForm()`, the key in `save()`, and
a label in both locale files. Home can still bounce to settings when no settings are loaded; that is
`AutoRedirectGuard` behaviour and stays.

Out of scope: server-side rendering, a second route table inside Express, a change to the wildcard
redirect, and any new dependency.

**Exit.** A Playwright case asserts the status codes: 200 for `/`, `/about` and `/settings`; 404 with
the application document for `/no-such-page` and `/404`; 404 for `/assets/missing.css`. A client spec
proves the path list and the routes agree in both directions. Unit specs with fake timers prove three
cases for the not-found view: navigation after the delay, no navigation at `'0'`, and a cleared timer
on destroy. A settings spec proves the default and the clamp. The KL40 paragraph in the Testing Guide
and the `INSTALL.md` sentence that says an unknown route "still answers 200" are replaced, not
appended. Gates: unit suite, the five `tsc` projects, lint, both Playwright projects, `build:prod` and
`docs:check`.

---

### T15 — Serve a health endpoint and move the probe into the image — PROPOSED

**Owner:** coordinator · **Needs:** the user's approval. It runs before T13, whose open decision it
answers.

**Measured, 2026-12-08.** The `production-server` stage declares no `HEALTHCHECK`; the only probe is
the block at `docker-compose.yml` lines 44-53, a 110-character `node -e` line. That line relies on
`fetch` sending `Accept: */*` and on the fallback answering 2xx, and it repeats port 8000 from
`process.env.PORT ?? 8000`. The runtime ships `node` and no `curl`. No health route exists in the tree.

**Scope.** Add `GET /health.json` to `server/app.ts`, before `express.static`, answering 200 with
`{"status":"ok","mode":...}` and `Cache-Control: no-store`. The dotted name is deliberate:
`isNavigation` rejects a last segment that holds a dot, so a missing route fails closed instead of
returning the application page. Add `HEALTHCHECK` to the `production-server` stage: one `node -e`
command, the port from `process.env.PORT ?? 8000`, and `console.error` before a non-zero exit. Delete
the Compose block. Compose inherits the image probe, so the timings move to the instruction.

Rejected paths: `/health` fails closed only after T14. `/healthz` carries a Google and Kubernetes
convention that no consumer here reads.

Out of scope: a readiness and liveness split, a metrics endpoint, and a probe in the development
stage.

**Exit.** A Playwright case requests `/health.json` from the built server and asserts status 200, an
`application/json` type and the `ok` status. `docker inspect` of the built image lists the
`HEALTHCHECK`, and a running container reports `healthy`. The record shows the failure path: run the
probe command by hand against a closed port and paste the printed error. `docker-compose.yml` holds
no healthcheck block. T13's decision is answered: the image owns the probe. Gates: the Playwright
cases, the five `tsc` projects, lint, `build:prod` and `docs:check`.

---

### T16 — Pin deployment identity in a hosted build — PROPOSED

**Owner:** coordinator · **Needs:** the user's approval and the design decided on 2026-12-07:
environment variables as the source, a read-only row for each pinned field, and colour, language
and theme mode left free.

**Measured, 2026-12-07.** No setting lives on the host. `StorageService` reads and writes
`localStorage['settings']`, and `server/app.ts` serves the bundle and answers unmatched requests.
A browser without a stored blob is redirected to `settings` by `AutoRedirectGuard`.
`environment.production` is `true` in the packaged desktop app too, so a build-time branch would
strip the form from Electron.

**Decision.** A deployment pins a field by setting one environment variable. The host publishes
the map at `GET /config.json`. The client treats each published value as authoritative.

| Variable | Field |
|---|---|
| `DUELY_CALENDAR_NAME` | `calendarName` |
| `DUELY_CALENDAR_PRODID` | `calendarProdId` |
| `DUELY_CALENDAR_URL` | `calendarUrl` |
| `DUELY_TIMEZONE` | `timeZone` |
| `DUELY_COUNTRY` | `country` |
| `DUELY_STATE` | `state` |
| `DUELY_REGION` | `region` |
| `DUELY_DEBUG` | `debug` (`ACTIVATED` or `DEACTIVATED`) |

`color`, `language` and `themeMode` are never read from the environment.

**Scope.** Server: a route before `express.static`, the dotted-name convention T15 sets for
`/health.json`, `no-store`, always `200` with `{}` when nothing is set, blank and control-character
values refused, and the served map logged at start-up. If T15 lands first, reuse its route setup.
Client: one initializer that fetches `config.json` with a timeout and treats any failure as empty;
the precedence and the merge in `StorageService` (pinned over stored over `DEFAULT_*`), with the
stored blob never rewritten; a read-only row with a translated note in place of each pinned
control; a pinned `timeZone` refused unless it is `floating` or a member of `timeZoneNames()`; the
new keys in both locale files. `docker-compose.yml` gains a commented example on `duely-prod`,
`INSTALL.md` an operator section, `UI-I18N-STORAGE.md` one storage bullet, and one ADR follows at
the next free number (T13 claims 0009 if it runs first).

Out of scope: a server-side export, any authentication, a build per deployment, and
`AutoRedirectGuard`. A first-time browser still lands on the settings page. It shows the pinned
values and three editable controls, and the user still chooses a language.

**Exit.** `GET /config.json` returns `{}` without variables and the served map with them. The
settings page renders each pinned field as text and colour, language and theme mode as live
controls. A pinned PRODID still reaches the exported file after a hand-written `localStorage` blob
names another one. Unit, lint, both `tsc` runs, `build:prod`, Playwright with the variables and
without them, and `docs:check` exit 0. The desktop scheme answers the fetch without an error and
without serving a config document.

**Record.** The commit names the variable list, the ADR number and the two Playwright runs.

---

## 3. Adding a task

Tasks are numbered `T1`, `T2`, … in creation order. Independent siblings take a sub-ID under one task
(`T<n>.1`, `T<n>.2`) or a letter suffix under one batch ID (`T<n>a`, `T<n>b`), and a batch is integrated by
its own task. The block repeats
the four fields the closed board used, because they worked:

```text
### T<n> — <title> — <STATUS>

**Owner:** <who executes> · **Needs:** <task or approval it depends on>

**Scope:** what is measured or changed, and what is explicitly out of it.

**Exit:** the observable state that closes the task, including the evidence that proves it.
```

A task that only accepts, defers or declines a defect belongs in [LIMITATIONS](LIMITATIONS.md), not
here; the ledger then holds a one-line pointer instead of a second copy. Nothing in this file reopens
an item LIMITATIONS has already decided without a new user request.

**Completion record.** A `DONE` task keeps its block until the commit that closes it, and the record
belongs to that commit message: changed paths, the commands with their actual exit codes, counts before
and after, deltas split into explained and unexplained, hashes where identity matters, what was
deliberately not done, and what was not committed. The row and the block are deleted in that commit;
this file is open work only, and `git log` is where closed work is read.

---

## 4. Gates and evidence

[`docs/TESTING_GUIDE.md`](TESTING_GUIDE.md) §4 holds the battery a task starts from: the dependency
tree, the five `tsc` projects, a deliberate negative control, lint, the unit runs, the
focused runs, the probe and distribution builds, and E2E with a repeat control — with the
acceptance rules that govern changes to the baseline. §2 and §3 of the same guide hold the container
commands and the test layout. A task records the subset it actually ran with exit codes, and explains
every gate it skipped. Maintained results go to the Testing Guide; this board links to them rather
than duplicating them.

---

## 5. Where things live

| Question | Document |
|---|---|
| What work is open, and what closed it | this file for open work; `git log` for closed work |
| Why an accepted defect was not fixed | `docs/LIMITATIONS.md` and `docs/adr/` |
| How to run a gate or a test suite | `docs/TESTING_GUIDE.md` |
| What the dependency cycle changed | `docs/TESTING_GUIDE.md` §4; `docs/LIMITATIONS.md` |
| How to build, install and package | `README.md`, `INSTALL.md` |
| Declared and resolved versions | `package.json`, `package-lock.json` |

