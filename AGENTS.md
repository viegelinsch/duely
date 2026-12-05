# Duely — agent entry point

Duely generates standards-compliant `.ics` calendars: an Angular 22 client, an Express host and an
Electron desktop shell, all built and tested in Docker. Two subjects carry almost every defect this
repository has ever had — wall-clock date semantics and the iCalendar export.

This file is the operating contract. Everything else is one hop from the table below.

## Non-negotiable rules

1. **Every executable step runs in Docker.** npm, Node, Angular, TypeScript, lint, test, build and
   packaging run in `duely-dev`, `duely-prod`, `duely-build` or a task-specific one-shot container,
   never on the host. A missing Docker daemon is a blocker, not a fallback. Editing sources and
   inspecting Git stay on the host.
2. **One task at a time, each explicitly approved.** Nothing starts because it is next in a list, and
   no agent launches a successor. An approved parallel batch authorises only its named tasks.
3. **Git is untouched until asked.** No stage, commit, push or checkout without a new explicit
   request, and existing uncommitted work is preserved.
4. **`TODO-notes-he.md` is never read for consolidation, edited or staged.**
5. **Protected artefacts are preserved.** Baseline captures, screenshots and sealed evidence trees
   are never regenerated or deleted to make a comparison agree.
6. **Red gates are named, not averaged.** Report passed/failed with the failing names and causes; a
   green total that contradicts a red gate is a defect in the report.
7. **Evidence is written once**, under `.git/duely-batch-<yyyymmdd>/<task>/`, and never rewritten. It
   is local and not portable; the durable conclusion belongs in these documents.
8. **Sound only when the user is needed** — an approval checkpoint, a decision or a blocker — and the
   message says which answer is required.
9. **Housekeeping follows every commit and includes `.git`.** It runs on the host —
   `sh scripts/housekeeping.sh`, with `--docker` and `--build-output` for the wider cycle — and deletes
   only what is outdated or reproducible from committed sources. Test artefacts go with the task that
   made them, so the contents of `playwright-report/` and `test-results/` are pruned once that task is
   committed.

## Read before you edit

| You are about to change | Read first |
|---|---|
| dates, recurrence, exclusions, export, time zones | [DATE-TIME-EXPORT](docs/architecture/DATE-TIME-EXPORT.md) |
| forms, i18n, theme, storage, saving a file | [UI-I18N-STORAGE](docs/architecture/UI-I18N-STORAGE.md) |
| which module owns a behaviour | [OVERVIEW](docs/architecture/OVERVIEW.md) |
| something that looks wrong, wasteful or over-built | [ADRs](docs/adr/), then [LIMITATIONS](docs/LIMITATIONS.md) |
| what work is open | [AI_TASKBOARD](docs/AI_TASKBOARD.md) |
| how to run a gate, or what a green run means | [TESTING_GUIDE](docs/TESTING_GUIDE.md) |

A decision missing from `docs/adr/` and a limitation missing from `docs/LIMITATIONS.md` are proposals,
not constraints. Both files are short on purpose: history lives in `git log`.

## Commands

```bash
docker compose run --rm duely-dev npm ci
docker compose run --rm duely-dev npm test              # ng test --watch=false
docker compose run --rm duely-dev npm run lint
docker compose run --rm duely-dev npx tsc -p client/tsconfig.app.json --noEmit
docker compose run --rm duely-dev npx tsc -p e2e/tsconfig.e2e.json --noEmit   # specs, playwright config, vitest setup
docker compose run --rm duely-dev npm run build:prod    # scripts/build.mjs, both Angular bundles
docker compose run --rm duely-dev npx playwright test
sh scripts/housekeeping.sh                       # host shell: the post-commit cycle
```

Compose bind-mounts `.:/app` over an anonymous `node_modules` volume, writes build output into the
tree and publishes no ports by default. It is a development convenience, not clean-install evidence.
The gate set and its acceptance rules are in [TESTING_GUIDE](docs/TESTING_GUIDE.md) §2–§5.

## Recording work

- A task exists once it is written in [AI_TASKBOARD](docs/AI_TASKBOARD.md); writing it does not
  authorise it.
- A closed task is deleted from the ledger in the commit that closes it. Its record — commands, exit
  codes, counts, hashes and what was deliberately not done — is that commit message.
- Commit messages state what changed, why, and the evidence that proves it.

## Writing rules

1. One fact, one home: numbers live in evidence or the manifests; prose may cite a commit.
2. Every limitation carries a status, an owner, why it is retained and a revisit trigger.
3. Supersede, do not append. No "now", no accumulating correction blocks.
4. Closed records and changelogs are deleted, not archived.
5. The files have line budgets, enforced by `node scripts/docs-check.mjs`.
6. Prose follows ASD-STE100 Simplified Technical English: 20 words at most in a procedure sentence,
   25 in a descriptive one, active voice, one term for one concept. This covers documents, commit
   messages and source comments, not identifiers or quotations
   ([ADR-0008](docs/adr/0008-simplified-technical-english.md)).
