# Duely — AI Task Board

**Created:** 2026-11-11 · **Branch:** `dev-v2` · **State:** T7.1, T7.2, T8 and KL51 `PROPOSED`, none approved; nothing is running.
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
| T7.1 | Retire the deprecated `boolean@3.2.0` from the packaging toolchain | PROPOSED | block below; split from the former T7 |
| T7.2 | Retire the `rimraf@2.6.3` copy pinned by `temp` | PROPOSED | block below; split from the former T7 |
| T8 | Put the e2e infrastructure and the vitest setup under a type gate | PROPOSED | block below; measured while closing T5 |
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

