# Duely — AI Task Board

**Created:** 2026-11-11 · **Branch:** `dev-v2` · **State:** T3–T5, T7.1, T7.2 and KL51 `PROPOSED`, none approved; nothing is running.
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
| T3 | Re-evaluate the declined-modernisation set against the current tree | PROPOSED | block below; successor of (c) |
| T4 | Revise the Electron desktop-storage record after KL33 | PROPOSED | block below; successor of (f) |
| T5 | Audit coverage and dead code, and restate the verification-gap section | PROPOSED | block below; successor of (k) |
| T7.1 | Retire the deprecated `boolean@3.2.0` from the packaging toolchain | PROPOSED | block below; split from the former T7 |
| T7.2 | Retire the `rimraf@2.6.3` copy pinned by `temp` | PROPOSED | block below; split from the former T7 |
| KL51 | Stop the adapter writing `picker.value` under the caret during a UI5 render | PROPOSED | block below; opened by KL49, no product code changed |

Sections cited as (a)–(n) by T3–T5 are sections of the register T2 deleted; the deletion commit
is found with `git log --diff-filter=D -- docs/`, and `git show <sha>^:docs/<file>` returns the file as
T2 received it. The live pointers are the limitation rows.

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

### T3 — Re-evaluate the declined-modernisation set against the current tree — PROPOSED

**Owner:** coordinator · **Needs:** the user's approval; the row schema is the one in `docs/LIMITATIONS.md`.

**Scope.** Section (c) declares its eight items "closed and exhaustive" (2026-11-11) and was partially
re-decided by KL35 on 2026-12-04 without the header following: (c.1) retained, (c.2) corrected to 11 of
11 components, (c.5) resolved, (c.6) `prefer-inject` turned **off**, (c.7) none remaining, (c.8)'s eleven
template-accessibility rules **enabled** by KL28 while the section still describes them as disabled. So
the section contradicts the tree in at least two rows. Re-verify all eight against the current sources
and produce exactly one outcome per item: **KEEP** (one row with a trigger), **CHANGE** (a described
implementation that needs its own approval) or **DROP** (nothing retained, the row is deleted).

**Exit.** Eight outcomes recorded, each with the file and line that decides it; no item left as
"declined" without a trigger that would reopen it; ADR `no-signals-and-component-library-scope` written
only if the retained set genuinely prevents re-proposal; `docs-check` green.

---

### T4 — Revise the Electron desktop-storage record after KL33 — PROPOSED

**Owner:** coordinator · **Needs:** the user's approval.

**Scope.** Section (f) is factually stale and says so in its own words: "no native save bridge exists"
and "`openSaveDialog` remains pong-only at `electron/main.ts:271–273`". KL33 (`5a20ea8`) replaced that
stub with one preload function (`electron/preload.ts` → `invoke(SAVE_ICS_CHANNEL)`), a main-process
handler and a renderer-side choice made at call time (`client/app/storage/save-file.ts`), and the real
GTK dialogue was driven under Xvfb. What actually remains: `environment.isElectron` is `false` **by
design** (it also selects the router strategy and base href, so flipping it would break `app://duely`),
which leaves the `environment.isElectron` branches in `client/app/app.config.ts` and
`client/app/storage/storage.factory.ts` unreachable in the packaged app, and `ElectronStorageService`
likely dead. Measure each of those three claims, correct the record, then decide per branch: keep with a
written reason, or delete.

**Exit.** The row states what is true today and cites the file that proves it; the unreachable branch and
`ElectronStorageService` are each resolved — retained with a trigger, or removed behind a full Docker
gate run with the suite delta explained; the macOS launch of the bridge stays a separate row (M1) and is
not claimed as verified; `docs-check` green.

---

### T5 — Audit coverage and dead code, and restate the verification-gap section — PROPOSED

**Owner:** coordinator · **Needs:** the user's approval.

**Scope.** (k.3) is the one open obligation in (k): a general coverage and dead-code audit has never been
run, and Phase 7's scoped deletions are not evidence that it has. (k.1)'s visual gap was largely
delivered by KL36 (63-cell tracked capture tool, six interactions in four shells at 800×600) and KL39, so
that gap needs restating rather than re-running. (k.2) and (k.4) are closed or measured-not-a-defect and
stay retained rows. The audit measures statement and branch coverage over the four `tsc` projects,
enumerates dead exports, files and style rules with the search that proves each one unreachable, and
keeps the independent holiday-data oracle untouched.

**Measured on 2026-12-05, before the audit starts.** `npm run test:coverage` does not run at all: the
script exists and TESTING_GUIDE §4 documents it, but neither `@vitest/coverage-v8` nor
`@vitest/coverage-istanbul` is installed, so the builder aborts with "Code coverage requires either …".
With the v8 provider installed in a throwaway container, the client measures **88.38 stmts / 85.31
branch / 93.22 funcs / 89.47 lines** — `creator` 95.15, `storage` 96.93, `shared` 96.09, `legal` 98.33,
`ui5-date-picker` 77.11 (its `ui5-runtime.ts` 0 %, reached only through a lazy `import()`). That number
covers the client alone: `server/app.ts` (138), `electron/` (515), `scripts/` (1,144) and `e2e/` (1,554)
are never instrumented, and no threshold exists, so nothing fails when coverage drops.

**Dead code, measured.** `ElectronStorageService` and both `environment.isElectron` branch sites
(`storage.factory.ts:20`, `app.config.ts:66,70`) are unreachable in every build, because `isElectron` is
`false` in `environment.ts` and `environment.prod.ts` alike; its only instantiation is a spec. **T4 owns
that decision** — the audit records the evidence and does not re-open it. Of 168 exported symbols, 61
appear only in their defining file, and every one spot-checked is used there (`zoneTable`,
`ui5DateTimeValue`, `subtractAlarmOffset`, `parseLegalNotice`, `DEFAULT_CALENDAR_URL`): over-exported,
not dead. Still unmeasured and named so the audit does not overclaim: unused files, unused CSS rules, and
the 165 i18n keys, whose parity spec proves equal EN/DE sets, not use. A grep scan cannot settle those;
the audit uses a compiler-backed tool (knip or ts-prune) and proves each candidate positively.

**Exit.** A coverage ledger with the raw numbers and their command, taken with the provider installed;
`npm run test:coverage` exits 0 and a coverage threshold is written into the test configuration so a
regression is a red gate locally before any service is involved; every dead-code candidate has positive
evidence of unreachability, not an absence of references; deletion candidates, including a decision on
instrumenting `server`/`electron`/`scripts`, are written as a separately approvable list, **not
executed**; the coverage report reaches GitHub the way the owner chose on 2026-12-05:
`davelosert/vitest-coverage-report-action` on pull requests, fed by a `json-summary` reporter and granted
`contents: read` with `pull-requests: write` — Codecov and Coveralls were read and are not adopted, and
SonarQube Cloud stays a candidate only if duplication or code-smell analysis is wanted later. That job
is PR-scoped, its own file, and leaves the packaging workflow, its `workflow_dispatch` and `v*` triggers
untouched; it reports and fails on the recorded threshold, and never gates a release; the baseline moves
only through an explicitly approved change and never by
dropping or skipping a failing test; (k.1)'s row either closes against KL36/KL39 evidence or states the
residue and its trigger; `docs-check` green.

---

**Shared context for T7.1 and T7.2.** Two install-time warnings from one package tree, one task each.
`electron-builder` is a devDependency and the runtime stage installs `npm ci --omit=dev`, so neither
package ships; both are transitive to `app-builder-lib@26.18.1`, so no application change retires them.
Neither block is approved by the other.

### T7.1 — Retire the deprecated `boolean@3.2.0` — PROPOSED

**Owner:** coordinator · **Needs:** the user's approval.

**Scope.** `boolean@3.2.0` arrives through
`app-builder-lib@26.18.1 -> @electron/get@3.1.0 -> global-agent@3.0.0 -> boolean@3.2.0`, and 3.2.0 is the
last release of a package deprecated at source (`Package no longer supported.`), so there is no version
to move to. The chain closes above it: `global-agent` 4.1.8 no longer depends on `boolean`, and
`@electron/get` 5.1.0 no longer depends on `global-agent`, while app-builder-lib pins
`@electron/get ^3.0.0`. Two override candidates, narrowest first: `global-agent` to `^4.1.8` (drops
`boolean`, keeps `@electron/get` 3), then `@electron/get` to `^5.1.0` if the first leaves warnings or
the API shifted. Neither is assumed: `@electron/get` performs the Electron download that
`node -e "require('electron')"` and the packaging build depend on.

Out of scope: removing `electron-builder`, changing any packaging target, and any application dependency.

**Exit.** Exactly one outcome with its evidence: an override under which a clean `npm ci` no longer warns
about `boolean`, `node -e "require('electron')"` still exits 0, `build:electron:prod` exits 0 and the deb
carries every licence artefact; or a [LIMITATIONS](LIMITATIONS.md) row naming the upstream release
(`@electron/get` 5 in an app-builder-lib release) that would close it. The lockfile delta is explained
file by file and `docs-check` is green.

---

### T7.2 — Retire the `rimraf@2.6.3` copy pinned by `temp` — PROPOSED

**Owner:** coordinator · **Needs:** the user's approval.

**Scope.** `rimraf@2.6.3` arrives through
`app-builder-lib@26.18.1 -> electron-builder-squirrel-windows@26.18.1 -> electron-winstaller@5.4.0 ->
temp@0.9.4 -> rimraf@2.6.3`. `rimraf` 6.1.4 is already a direct devDependency; the old copy is pinned by
`temp`, which is itself the newest release (0.9.4) and calls `rimraf(path, { maxBusyTries: 6 }, callback)`
and `rimraf.sync(path)`. rimraf 4 dropped the callback form, so a blanket override to 6 breaks `temp`;
`^3` is the only range that keeps the call signature. The candidate is the nested override
`"overrides": { "temp": { "rimraf": "^3.0.2" } }`. Dropping the branch is not available either:
app-builder-lib lists `electron-builder-squirrel-windows` as a regular dependency, so `--omit=optional`
does not reach it, and Duely builds deb, NSIS and dmg only — `electron-winstaller` is installed, never
run.

Out of scope: removing `electron-builder`, replacing app-builder-lib, changing any packaging target, and
any application dependency.

**Exit.** Exactly one outcome with its evidence: the nested override applied with `npm ls rimraf` reduced
to 6.1.4 plus the `^3` copy, a clean `npm ci` silent about `rimraf@2.6.3`, `temp`'s delete path exercised
once to prove the call signature still works, and the packaging gate re-run; or a
[LIMITATIONS](LIMITATIONS.md) row naming the `temp` or `electron-winstaller` release that would close it.
The lockfile delta is explained file by file and `docs-check` is green.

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
(`T7.1`, `T7.2`) or a letter suffix under one batch ID (`T<n>a`, `T<n>b`), and a batch is integrated by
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

