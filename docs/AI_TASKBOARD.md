# Duely — AI Task Board

**Created:** 2026-11-11 · **Branch:** `dev-v2` · **State:** T2 `DONE` (uncommitted, awaiting the Git step); T3–T6 `PROPOSED`, none approved.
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
closed task keeps one line here and its record in the commit; nothing resumes because it was next.

---

## 2. Task ledger

| ID | Task | Status | Record |
|---|---|---|---|
| T1 | CI packaging workflow — Windows NSIS, Linux deb and macOS DMG on GitHub-hosted runners | DONE | record below; commit `33cb4a8`, unverified on Windows and macOS — see L-PLATFORM-01 and L-PLATFORM-02 |
| T2 | Rebuild the agent-facing documentation as a layered map | DONE | block below; the register is deleted in the same commit |
| T3 | Re-evaluate the declined-modernisation set against the current tree | PROPOSED | block below; successor of (c) |
| T4 | Revise the Electron desktop-storage record after KL33 | PROPOSED | block below; successor of (f) |
| T5 | Audit coverage and dead code, and restate the verification-gap section | PROPOSED | block below; successor of (k) |
| T6 | Correct the stale claims in the README | PROPOSED | block below; found while rewriting (a.9) during T2 |
| KL51 | Stop the adapter writing `picker.value` under the caret during a UI5 render | PROPOSED | block below; opened by KL49, no product code changed |

Sections cited as (a)–(n) by T3–T6 are sections of the register this task deleted; the deletion commit
is found with `git log --diff-filter=D -- docs/`, and `git show <sha>^:docs/<file>` returns the file as
T2 received it. The live pointers are the limitation rows.

**Status vocabulary.** `PROPOSED` — written here, not approved. `IN PROGRESS` — approved and
running. `DONE` — verified and recorded. `BLOCKED` — waiting on something outside the task.
`DEFERRED` — moved to [LIMITATIONS](LIMITATIONS.md) as a row. `CANCELLED` — dropped by the user.

**Deferred elsewhere.** macOS packaging acceptance (**M1**, now L-PLATFORM-01) and every accepted or
upstream-owned item live in [LIMITATIONS](LIMITATIONS.md); the reasoning for each is in
[`docs/adr/`](adr/). They become tasks here only when the user asks for one, at which point the ledger
row cites the limitation ID. T1 covered only the CI-buildable half of the macOS/Windows deferral, and
its closure reopens neither platform's launch acceptance.

**T1 completion record — closed 2026-12-04.** Delivered
[`.github/workflows/package.yml`](../.github/workflows/package.yml): three jobs, six matrix legs
(linux x64 and arm64 deb on `ubuntu-latest` / `ubuntu-24.04-arm`, windows x64 NSIS on `windows-latest`,
macOS arm64, x64 and universal dmg on `macos-26` / `macos-26-intel`), triggered by `workflow_dispatch`
and `v*` tags only, unsigned, no secret read, `--publish never`, artifacts kept 14 days. Pushed as
`33cb4a8` on `dev-v2`. Local gates in `duely-dev`: `actionlint` **1** on the first pass with seven
shellcheck findings and **0** after the rewrite, `npm ci` **0**, `build:electron:prod` **0**, and the
Linux arm64 leg reproduced with the output redirected to `/tmp/pkg` — 97,146,024 B, `sha256 29620d55…`,
control `arm64` / `2.0.0` / MPL-2.0, 164 archive entries, exit **0**; a repeat produced 97,147,048 B, so
the deb archive is not byte-reproducible (metadata only).

**Accepted limitation.** The user declined the first workflow run, so the Windows leg and all three macOS
legs have never executed, and no artifact has been installed or launched on a supported desktop. What
shipped is a packaging definition, not verified platform output: no Windows or macOS support is claimed,
and those questions keep their existing homes in
[L-PLATFORM-01 and L-PLATFORM-02](LIMITATIONS.md).
Evidence: `.git/duely-batch-20261204/T1/` (`actionlint-pass1.txt`, `actionlint-final.txt`, `gates.txt`,
`build.log`, `packaging-arm64.log`, `packaging-arm64-artifact.txt`).

---

### T2 — Rebuild the agent-facing documentation as a layered map — DONE

**Owner:** coordinator · **Delivered:** 2026-12-05 · **Successors:** T3, T4, T5 and KL51, each with its
own approval.

**Problem it solved.** The limitations register was 11,371 lines: 8,935 of them (§n) a remediation plan
and its log, and most of the rest (§a–m) live constraints mixed with "REPAIRED by" tombstones. It
needed its own precedence rules to stay coherent, which is how a register becomes a log. There was no
agent entry point and no structural map of the codebase.

**Delivered layout.** Seven files, one deletion. The budgets are enforced, not aspirational.

| Layer | File | Budget | Holds |
|---|---|---|---|
| 0 operating contract | `AGENTS.md` | ≤ 120 lines | Docker-only execution, per-task approval, Git rules, red-gate reporting, evidence location, and the routing table |
| 1 structural map | `docs/architecture/OVERVIEW.md` | ≤ 250 | modules, data flow, where each concern lives, the closed upgrade path |
| 1b hard contracts | `docs/architecture/DATE-TIME-EXPORT.md` | ≤ 200 | wall clock, occurrence plan, UNTIL/horizon, VTIMEZONE encoding, what must survive a change |
| 1b hard contracts | `docs/architecture/UI-I18N-STORAGE.md` | ≤ 150 | OnPush rule, i18n parity and locale keys, the save boundary, the settings/storage seam |
| 2 decisions | `docs/adr/NNNN-<slug>.md` | ≤ 60 each | one decision: context, decision, alternatives rejected, consequence, status, supersedes |
| 3 live registers | `docs/LIMITATIONS.md` | ≤ 250 | one row per live accepted limitation |
| 3 live registers | this file | unchanged | open work only |
| 4 history | `git log`, `.git/duely-batch-*/` | unbounded | every deleted block |

**Limitation row schema.** `ID · Limitation · Status · Owner (us / upstream / user-gated) · Why
retained · Revisit when · Record`. Stable IDs, reusing the `KL<n>` numbers where one exists. No long
prose in a row: a limitation that needs argument belongs to an ADR and gets a one-line row here. Target
30–40 rows; every row must be verifiable against the tree at the acceptance commit.

**ADR admission test.** A decision earns an ADR only if at least one holds: it prevents re-proposal of
an expensive rejected alternative; it constrains code that would otherwise look wrong; its rationale is
invisible in the source. Otherwise it is an execution record and goes to Git. Seed set, six ADRs:
the date/recurrence freeze (D1–D16), the 2080-12-31 endless-series horizon (KL44/D14), Chromium as the
only verified engine with the target tracked in `package.json` (KL02), the named-tag bases with no
digests in Compose (KL04/KL46/KL50), one first-party save boundary instead of `file-saver` (KL31/KL33), and
"store legacy values unmodified, resolve identity at export" (KL23). Contracts hold **what** must
survive; ADRs hold **why**, so the two do not duplicate.

**Where each section goes.** Nothing may be lost silently: this table goes into the commit message.

| Source | Lines | Fate |
|---|---:|---|
| "Where we are" / SHIPPED timeline | ~470 | delete; `git log` is the timeline |
| (a) test-and-date work | 201 | delete, all repaired |
| (b) accepted risks | 392 | live rows only, roughly 8 |
| (c) declined modernisation | 158 | rows pointing at **T3** |
| (d) upstream-owned | 198 | live rows, roughly 4, trigger = upstream release |
| (e) roadmap pointer | 21 | 5 lines in `OVERVIEW.md`; the upgrade path is closed and must not be reopened |
| (f) Electron desktop storage | 82 | rows pointing at **T4** |
| (g) rejected alternatives | 36 | delete (user decision 2026-12-05). **Rescue before deleting:** the MatTooltip and signals/zoneless deferrals carry live triggers and become rows |
| (h) Phase 11 deferrals | 192 | live rows only, including the declined trimmed `moment-timezone` build (h.3) |
| (i) UI defects and follow-ups | 293 | live rows only |
| (j) i18n carry-forward | 125 | the parity rule to `UI-I18N-STORAGE.md`; the rest delete |
| (k) verification gaps | 85 | rows pointing at **T5**; (k.4) stays a retained row, it is measured and not a defect |
| (l) macOS acceptance | 38 | one row, identifier **M1** retained |
| (m) dependency cycle | 95 | rows: the TypeScript peer-bound hold, the deb-only packaging scope |
| (n) plan and records | 8,935 | delete; the one open task, **KL51**, moves onto this ledger with its identifier retained; KL49's accepted race becomes a row |

**Result.** The six rules now live where they are enforced: [AGENTS](../AGENTS.md)'s documentation
rules, the ADR admission test above, and `docs:check`. Measured: `docs:check` exits 0 on budgets,
links, anchors, row completeness and ADR supersession, and a planted dead link exits 1; `LIMITATIONS`
carries 22 rows, each with all seven fields; no reference to the deleted register remains anywhere in
the tree; §1 of this board is a pointer to `AGENTS.md`; T1's record is preserved; **KL51** is on the
ledger and **KL49** is a limitation row.

**Deferred.** The `TESTING_GUIDE` slimming keeps its own approval checkpoint — §1–3, §5, §8–10 and §4's
commands stay, the per-cycle result blocks go, and any deletion that would weaken §5's baseline
contract stops for a decision.

**Out of scope and unchanged.** No application or dependency change, no gate re-measured, no decision
owned by T3–T5 reopened, and no `docs/archive/` — history stays in Git, retrieved with `git show`.

---

### T3 — Re-evaluate the declined-modernisation set against the current tree — PROPOSED

**Owner:** coordinator · **Needs:** T2 closed, for the row schema in `docs/LIMITATIONS.md`. T3 rewrites
rows T2 created; it does not re-open T2.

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

**Owner:** coordinator · **Needs:** T2 closed.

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

**Owner:** coordinator · **Needs:** T2 closed.

**Scope.** (k.3) is the one open obligation in (k): a general coverage and dead-code audit has never been
run, and Phase 7's scoped deletions are not evidence that it has. (k.1)'s visual gap was largely
delivered by KL36 (63-cell tracked capture tool, six interactions in four shells at 800×600) and KL39, so
that gap needs restating rather than re-running. (k.2) and (k.4) are closed or measured-not-a-defect and
stay retained rows. The audit measures statement and branch coverage over the four `tsc` projects,
enumerates dead exports, files and style rules with the search that proves each one unreachable, and
keeps the independent holiday-data oracle untouched.

**Exit.** A coverage ledger with the raw numbers and their command; every dead-code candidate has
positive evidence of unreachability, not an absence of references; deletion candidates are written as a
separately approvable list, **not executed**; the baseline moves only through an explicitly approved
change and never by dropping or skipping a failing test; (k.1)'s row either closes against KL36/KL39
evidence or states the residue and its trigger; `docs-check` green.

---

### T6 — Correct the stale claims in the README — PROPOSED

**Owner:** coordinator · **Needs:** the user's approval. T2 touched the same lines for a different reason.

**Scope.** `README.md` is the public description of the product and is not covered by any gate that
compares it with the tree. Reading it against the sources finds five statements the code contradicts:

| README claim | Line | What the tree says |
|---|---:|---|
| "All ten components are standalone" | 135 | eleven `*.component.ts` files exist; T3's note already records "(c.2) corrected to 11 of 11 components" |
| `.card` "its hardcoded white background is a known dark-mode limitation" | 88 | `.card` sets `background-color: var(--mat-sys-surface-container-lowest)` (`client/styles/_layout.scss:33`, since `5d8e6a6`), and no LIMITATIONS row records a card or dark-mode defect |
| "Only `rxjs`, `zone.js`, `file-saver`, `ts-node` and the `@types/*` packages use `^` or `~`" | 231 | `file-saver` is in no manifest — the save boundary replaced it; the ranged set is `rxjs`, `zone.js`, `ts-node`, `@types/*` |
| "the root `overrides` keep `glob` and `tar` on a single hoisted version each" | 232 | five entries: `glob`, `cross-spawn`, `minimatch`, `tar`, `@electron/universal` |
| the creator forms "still use load-bearing reactive-form/`ngModel` dual bindings" | 147 | KL12 removed the mirrors; the UI contract states the one-way projection |

The last one is why this task exists: T2 removed the dead citation that sat in that paragraph and
drafted a replacement ("the form is not a second writable copy"), which asserts a mechanism nobody has
yet checked line by line. T6 owns the sentence: re-derive it from KL12's diff and the current components,
keep it only if the code proves it, and say what the reader must preserve instead of what was removed.

Out of scope: no application, dependency, theme or vocabulary change; no sentence rewritten that the
tree already confirms (the Angular, Material, bridge, platform, licence and iCalendar sections were
verified during T2 and are not reopened); no ADR and no new limitation row where the code answers the
question directly.

**Exit.** Every one of the five statements is either rewritten to match a cited file and line or left
untouched with the check that confirms it; the `ngModel` paragraph cites KL12 and the UI contract and
names the invariant a future author must keep; no `Known Limitations`-style wording survives anywhere;
`docs-check` green; the README's own length is not a deliverable, so no section is collapsed to make it
fit.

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

Tasks are numbered `T1`, `T2`, … in creation order. Parallel candidates take a letter suffix under
one batch ID (`T4a`, `T4b`), and the batch is integrated by its own task (`T5`). The block repeats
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
deliberately not done, and what was not committed. The ledger keeps one line.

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
| What work is open, and what closed it | this file |
| Why an accepted defect was not fixed | `docs/LIMITATIONS.md` and `docs/adr/` |
| How to run a gate or a test suite | `docs/TESTING_GUIDE.md` |
| What the dependency cycle changed | `docs/TESTING_GUIDE.md` §4; `docs/LIMITATIONS.md` |
| How to build, install and package | `README.md`, `INSTALL.md` |
| Declared and resolved versions | `package.json`, `package-lock.json` |

