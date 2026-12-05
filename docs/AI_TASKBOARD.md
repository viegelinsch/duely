# Duely — AI Task Board

**Created:** 2026-11-11 · **Branch:** `dev-v2` · **State:** T8, T9, T10 and KL51 `PROPOSED`, none approved; nothing is running.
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
| T8 | Put the e2e infrastructure and the vitest setup under a type gate | PROPOSED | block below; measured while closing T5 |
| T9 | Move to `electron-builder` 27 and carry no packaging override | PROPOSED | block below; supersedes T7.2 before execution |
| T10 | Make the packaged runtime match the declared Electron | PROPOSED | block below; found while probing T9 |
| KL51 | Stop the adapter writing `picker.value` under the caret during a UI5 render | PROPOSED | block below; opened by KL49, no product code changed |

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

### T8 — Put the e2e infrastructure and the vitest setup under a type gate — PROPOSED

**Owner:** coordinator · **Needs:** the user's approval.

**Scope.** Measured while closing T5 (`37837df`): `tsc --listFiles` across the four project configs lists 90
tracked files and `git ls-files '*.ts'` lists 94, and the difference is `e2e/app.e2e.spec.ts`,
`e2e/visual-matrix.spec.ts`, `playwright.config.ts` and `vitest.setup.ts` — no project compiles them.
Playwright strips types through esbuild and vitest transpiles, so a type error in either spec, in the
configuration that decides both e2e projects, or in the `setupFiles` entry that runs before every unit
test fails nothing. The claim is older than the files: §4 below and the A1 record both name `e2e-types`
as part of the battery, while the config that once served it, `e2e/tsconfig.e2e.json`, was correctly
deleted as Protractor-era (es5/commonjs/jasmine) in `13f91ae`, and the check did not move with it. A
probe config extending the base with `types: ["node"]` over exactly those four files measured **0
diagnostics**, so this is an addition, not a repair. The root `tsconfig.json` compounds it: it is a base
with no `include` and no `files`, so a bare `npx tsc --noEmit` sweeps the whole tree with options that
lack `vitest/globals` and reports `Cannot find name 'expect'` on every spec — a type command that fails
for reasons unrelated to the code, and one an agent will reach for. In scope: `e2e/tsconfig.e2e.json`
carrying the base options and `types: ["node"]` over those four files, admitted to the gate list, and a
root config that does not double as a project; the Angular builder is verified unaffected, since both
client configs carry their own `include`. Out of scope: type-checking `scripts/*.mjs` (plain ESM), adding
the e2e suite to CI, and any refactor of the e2e code.

**Exit.** The untyped set shown by a `--listFiles` difference rather than asserted; the new gate green at 0
diagnostics and red-proved by one deliberate type error inside `e2e/`, reverted; `npm run build:prod`,
`npm test` and a bare `npx tsc --noEmit` each behaving as the updated text says; TESTING_GUIDE §2 and §5,
AGENTS.md's command block and §4 below naming the same five TypeScript configs; `docs-check` green.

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

### T10 — Make the packaged runtime match the declared Electron — PROPOSED

**Owner:** coordinator · **Needs:** the user's approval. Found on 2026-12-05 while probing T9.

**Scope.** The deb does not carry the Electron this repository declares. `package.json` and the root
`node_modules/electron` both say **45.5.0**, but `electron-builder` packages **45.2.3**: app-builder-lib's
`getElectronVersion()` prefers `node_modules/electron/package.json` under the project directory over the
declared dependency, and `dist/electron/node_modules/electron` still holds a 45.2.3 install from an earlier
era. `dist/` is ignored by git, so that directory survives every rebuild, and `scripts/build.mjs` neither
creates nor removes it. Both 26.18.1 and 27.0.0-alpha.16 log `electron=45.2.3`; the extracted package reports
45.2.3 under `ELECTRON_RUN_AS_NODE=1`; moving the stale directory aside resolves 45.5.0 instead. Two
consequences: the shipped runtime is decided by untracked local state rather than by the lockfile, and the
packaged-app acceptance evidence in §4 (B12) was measured against 45.2.3 while the project declares 45.5.0.
In scope: stop the stale tree from deciding the version — remove `dist/electron/node_modules` when staging or
pass the declared version explicitly — then rebuild, extract, and assert
`process.versions.electron === devDependencies.electron`; re-run B12's packaged-app checks and correct the
four passages where the guide records 45.2.3 (the upgrade record, the runtime measurement, the `app://duely`
result and the embedded-Node note). Out of scope: changing the declared Electron version, packaging on macOS
or Windows, and any application code.

**Exit.** A deb whose `ELECTRON_RUN_AS_NODE=1` output equals the version in `package.json`, reproduced from a
clean `dist/` and again from a `dist/` deliberately polluted with a mismatched nested `node_modules`; the
four guide passages and the README deployment note agreeing with the measured value; `docs-check` green.

---

### KL51 — Stop the adapter writing `picker.value` under the caret during a UI5 render — PROPOSED

**Owner:** coordinator · **Needs:** the user's approval. KL49 is closed and changed no product file.

**Scope.** KL49 measured a product-visible race: UI5 2.29.0's `DateTimePicker` applies a programmatic
`value` inside its own render queue (`onBeforeRendering` → `_render` → `RenderQueue.process`), and the
write to the inner `<input>` collapses the selection, so text composed against the old selection lands
at the wrong offset and the change handler then rejects it. The browser suite waits the race out
(`settlePicker`), which closes the test's window onto it, not the user's. KL51 is the wrapper-side
remedy: stop writing `picker.value` while the inner input holds focus, or restore the selection after
the write. Product code, the full battery and a fresh measurement of every rate in KL49's record are in
scope; removing UI5, changing its version, weakening an assertion and the test-side barrier are not.

**Exit.** The chosen guard lives in `client/app/shared/ui5-date-picker/` with its reason in a comment;
the KL49 probe matrix is re-run and every rate is reported before and after; the twelve wall-clock cases
and the KL26 round trip are green in one run **with the barrier removed**, which is the only evidence
that the product race is gone rather than hidden; if the guard cannot close it, the limitation row keeps
the race and names the upstream release as its trigger.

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
tree, the four `tsc` projects, `e2e-types`, a deliberate negative control, lint, the unit runs, the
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

