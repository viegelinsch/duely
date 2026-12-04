# Duely — AI Task Board

**Created:** 2026-11-11 · **Branch:** `dev-v2` · **State:** T1 implemented, blocked on first-run authorization.
**Predecessor:** the upgrade task board (`docs/TODO_UPGRADES.md`), retired on 2026-11-11 after every
numbered task closed and its single deferred item moved to
[Known Limitations](2026_KNOWN_LIMITATIONS.md) (l).

This file is the ledger for future work. A task exists once it is written here, and writing it does
**not** authorize it. The upgrade cycle's plan and per-task records remain in Git history and its
measured gate results in [`docs/TESTING_GUIDE.md`](TESTING_GUIDE.md) §4; this board carries that
document's execution contract and evidence habits forward instead of duplicating them.

---

## 1. Standing execution contract

These rules were measured over the upgrade cycle. They apply to every task here until the user
changes them.

- **One task at a time, each with explicit approval.** Nothing starts because it is next in the
  table, and no agent launches a successor. A parallel batch authorizes only its named tasks;
  integrating finished candidates is a separate approval. Approval covers a task's own
  implementation and acceptance workflow, nothing beyond it.
- **Every executable step runs in Docker.** npm, Node, Angular, TypeScript, lint, test, build and
  packaging commands run in `duely-dev`, `duely-prod`, `duely-build` or a task-specific one-shot
  container, never on the host. A missing Docker daemon is a blocker, not a fallback.
  Source editing and Git inspection stay on the host.
- **Git stays untouched until asked.** No commit, push or staging without a new explicit request.
  Existing work is preserved, including unrelated `.DS_Store` files.
- **`TODO-notes-he.md` is never read for consolidation, edited or staged.**
- **Protected artefacts are preserved.** Baseline captures, screenshots and evidence trees are not
  regenerated or deleted to make a comparison agree.
- **Red gates are named, not averaged.** A suite with known failures is reported as
  passed/failed with the failing names and causes; a green total that contradicts a red gate is a
  defect in the report, not a result.
- **Sound only when the user is actually needed** — an explicit approval checkpoint, a decision or a
  blocker. Routine completion is silent, and any sound is accompanied by what answer is required.
- **Evidence is written once.** Each task writes its logs, hashes and JSON records under
  `.git/duely-batch-<yyyymmdd>/<task>/` (git-excluded; the record names the paths) and never
  rewrites an earlier task's files.

---

## 2. Task ledger

| ID | Task | Status | Record |
|---|---|---|---|
| T1 | CI packaging workflow — Windows NSIS, Linux deb and macOS DMG on GitHub-hosted runners | BLOCKED | block below; sources: [Known Limitations (l) M1](2026_KNOWN_LIMITATIONS.md#m1), [(m)](2026_KNOWN_LIMITATIONS.md), (f) Windows prerequisite / [KL37](2026_KNOWN_LIMITATIONS.md#kl37) |

**Status vocabulary.** `PROPOSED` — written here, not approved. `IN PROGRESS` — approved and
running. `DONE` — verified and recorded. `BLOCKED` — waiting on something outside the task.
`DEFERRED` — moved to Known Limitations, whose section the ledger names. `CANCELLED` — dropped by
the user.

**Deferred elsewhere.** macOS packaging acceptance (M1) stays in Known Limitations (l), the accepted
or upstream-owned items of (a)–(k) stay there too, and the version holds plus the deb-only packaging
scope from the closed cycle are in (m). They become tasks here only when the user asks for one, at
which point the ledger row names the section it came from. T1 covers only the CI-buildable half of (l)
and KL37: neither deferral's launch acceptance is reopened by it.

### T1 — CI packaging workflow: Windows NSIS, Linux deb and macOS DMG on GitHub-hosted runners — BLOCKED

**Owner:** coordinator authors and gates the workflow; the three builds execute on disposable
GitHub-hosted VMs. That is the CI counterpart of the Docker rule, not an exemption from it — every
command this task runs locally still goes through `duely-dev` or `duely-build`.

**Needs:** this user request and explicit approval of this block, plus the answers under *Decision
gates*. No dependency on [KL37](2026_KNOWN_LIMITATIONS.md#kl37) or [M1](2026_KNOWN_LIMITATIONS.md#m1)
closing first: this task measures that the packages **build**, and both deferrals keep the questions
about whether they **launch**. A public repository is required for the free macOS and Windows runners;
a private fork would pay the 10x macOS and 2x Windows multipliers against 2,000 monthly minutes.

**Answers, 2026-12-04** — the four gates this block opened are closed:

1. **Repository.** The fork (`origin`) only; no upstream PR for now.
2. **Architecture coverage.** Linux x64, Linux arm64, Windows x64, macOS arm64, macOS x64 and macOS
   universal. Windows arm64 is excluded.
3. **Signing and publication.** Unsigned only (`CSC_IDENTITY_AUTO_DISCOVERY: false`), no secrets,
   `--publish never`, artifacts through `actions/upload-artifact` only.
4. **Trigger.** `workflow_dispatch` plus `v*` tags, never every push.

**Scope:**

- Add `.github/workflows/package.yml`. The repository has no `.github/` directory and no CI at all today.
- Shared steps per job: `actions/checkout`, Node `26.13.0` with npm `11.20.0` (the versions the accepted
  lockfile and gate images were resolved with), `npm ci` at the root only, `npm run build:electron:prod`,
  then electron-builder against `--projectDir dist/electron` so artifacts stay in `dist/` through the
  manifest's `directories.output: "../"`.
- Matrix legs: `linux-x64` on `ubuntu-latest`, `linux-arm64` on `ubuntu-24.04-arm`, `windows-x64` on
  `windows-latest`, `macos-arm64` on `macos-26`, `macos-x64` on `macos-26-intel`, `macos-universal` on
  `macos-26`. Each leg passes only its own architecture to electron-builder.
- Linux: `npx electron-builder --projectDir dist/electron --linux deb --<arch> --publish never` — the
  invocation `README.md` records — then `dpkg-deb -I`/`-c` field capture and an `apt-get install` of the
  local file with a `dpkg -L` inventory. No GUI launch.
- Windows: `--win nsis --x64`. (f)'s lockfile question is measured here, not assumed: if `npm ci` on win32
  needs optional nodes the Linux-resolved lock dropped, the failure is recorded verbatim and the lockfile
  is **not** hand-edited.
- macOS: `--mac dmg --<arm64|x64|universal>` with signing auto-discovery disabled, then `hdiutil attach`,
  `codesign -dv --verbose=4` and `spctl -a -vv` recorded verbatim. Disk pressure is expected on the 14 GB
  image; caches and emulator state are reclaimed (Xcode is kept) and both `df` figures are recorded.
- No change to `package.json`, `package-lock.json` or `electron/package.json`. If reproducibility turns
  out to need an npm script, that is proposed as its own request rather than folded in here.
- The YAML is validated with `actionlint` in a container. `act` is optional and never accepted as evidence.

**Out of scope:** native launch acceptance on Windows and macOS (M1 and KL37 — "an unlaunched installer
is not platform evidence in this project"), save-dialog and storage wiring, codesigning, notarization,
Store or Release publishing, AppImage/rpm/MSI/Snap, Windows arm64, and any
application, dependency or lockfile edit.

**Exit:**

- Six green matrix legs in one workflow run (three jobs). Run URL, runner label, per-job duration and
  every command with its exit code are written under `.git/duely-batch-<yyyymmdd>/T1/`.
- Six artifacts with recorded byte size and sha256: both debs, the emitted NSIS installer and the three
  DMGs. Emitted names are recorded as they are, not normalised.
- Structural evidence verbatim: deb control fields and the `dpkg -i` inventory; the NSIS archive listing;
  the DMG mount listing with `codesign -dv` and `spctl -a -vv`. Unsigned status is the expected result,
  not a task failure.
- One paragraph in the record states what the artifacts do **not** prove — no launch, no route, locale or
  sandbox checks outside Linux — and points to (l) and KL37.
- Any non-workflow file touched runs the §4 battery at the accepted baseline. If only the workflow and
  docs changed, the record says so, names the gates that were therefore skipped, and adds a
  `duely-build` run of `npm ci && npm run build:electron:prod` proving the input tree the jobs consume.
- The completion record lands in this file; KL37 and M1 keep their status unless the user changes them;
  nothing is committed or pushed without a new explicit request.

**Update 2026-12-04 — implemented, acceptance blocked.** The block was approved with the four answers
above and one amendment: **no first run on GitHub**, so no runner evidence can exist yet. Written:
[`.github/workflows/package.yml`](../.github/workflows/package.yml), three jobs and six matrix legs.
Local gates, all in `duely-dev`: `actionlint` (`rhysd/actionlint`) exited **1** on the first pass with
seven shellcheck findings (six `SC2012`, one `SC2024`) and **0** after the rewrite; `npm ci` exited **0**;
`npm run build:electron:prod` exited **0**; the Linux arm64 leg was reproduced with
`--config.directories.output=/tmp/pkg` so no `dist/` artifact was overwritten — 97,146,024 B,
`sha256 29620d55…`, control `arm64` / `2.0.0` / MPL-2.0, 164 archive entries, exit **0**. A second run of
the same command produced 97,147,048 B, so the deb archive is not byte-reproducible (metadata only).
What remains unproven: Windows NSIS and all three macOS legs cannot execute in this workspace, and no
artifact has been launched. T1 therefore cannot reach `DONE` until a run is authorized; evidence so far:
`.git/duely-batch-20261204/T1/` (`actionlint-pass1.txt`, `gates.txt`, `build.log`,
`packaging-arm64.log`, `packaging-arm64-artifact.txt`).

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

A task that only accepts, defers or declines a defect belongs in Known Limitations, not here; the
ledger then holds a one-line pointer instead of a second copy. Nothing in this file reopens an item
Known Limitations has already decided without a new user request.

**Completion record.** A `DONE` task keeps its block and gains a record below it: changed paths, the
commands with their actual exit codes, counts before and after, deltas split into explained and
unexplained, hashes where identity matters, what was deliberately not done, and what was not
committed. Records are written into this file, not into a separate handoff document.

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
| Why an accepted defect was not fixed | `docs/2026_KNOWN_LIMITATIONS.md` |
| How to run a gate or a test suite | `docs/TESTING_GUIDE.md` |
| What the dependency cycle changed | `docs/TESTING_GUIDE.md` §4; Known Limitations (m) |
| How to build, install and package | `README.md`, `INSTALL.md` |
| Declared and resolved versions | `package.json`, `package-lock.json` |
