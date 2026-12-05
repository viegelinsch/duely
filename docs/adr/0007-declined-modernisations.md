# ADR-0007 — The declined modernisations stay declined

**Status:** accepted (T3 2026-12-05; carried from locked decision 9, 2026-10-30)

## Context

Angular 20–22 offers idioms this codebase deliberately does not use. The register that recorded the
decision was deleted when the documentation was rebuilt, so without this file the next reader proposes
signals, `inject()` and a functional-guard sweep as obvious improvements. Each item below was
re-verified against the tree at the commit that closed T3; the old record was wrong twice — it counted
ten components and called an enabled accessibility tier disabled.

## Decision

| Item | Outcome | Evidence at T3 |
|---|---|---|
| Class `CanActivate` guard beside a functional one | keep both idioms | `auto-redirect.guard.ts:7`, `holiday-catalogue.guard.ts:21` |
| Explicit `standalone: true` on every component | keep, eleven of eleven | every `*.component.ts` under `client/app/` |
| No signal APIs; zone.js drives change detection | keep | 0 matches under `client/app/`; `angular.json:24`, `app.config.ts:52` |
| `storage.factory.ts` constructing services with `new` | dropped with the file | deleted in T4; `app.config.ts:62` binds `useClass` |
| Two missed `import type` statements | closed by KL34 | `appointment.ts:5-6`, `appointments.service.ts:15-16` |
| `@angular-eslint/prefer-inject` off | keep | `eslint.config.js:255` |
| `@typescript-eslint/no-deprecated` at `warn` | keep the severity, not the count | `eslint.config.js:252`; the run reports 0 findings |
| Eleven-rule template accessibility tier | enabled by KL28 | `eslint.config.js:159-161`, applied at `:346` |

## Reopen when

- A future Angular major deprecates `CanActivate` — then the class guard follows it.
- A task needs fine-grained reactivity, or actually removes zone.js. Either is a behavioural rewrite of
  change detection and needs its own decision; `provideZoneChangeDetection()` is deliberate.
- The user reverses the 2026-10-30 decline of `inject()`. Adopting it also unlocks the type-only import
  autofix, which rewrites 50 injection tokens into `import type` and fails AOT with `NG2003`.
- Nothing reopens the explicit `standalone: true` or the `warn` severity: the first is house style with
  no runtime cost, the second is a policy the zero-finding run does not argue against.

## Consequences

A re-proposal has to supersede this file rather than rediscover the argument. Three of the eight items
stopped being declined at all — one file was deleted in T4, one item was repaired by KL34 and one tier
was enabled by KL28 — so five kept decisions carry this file and three are recorded only to say that
the old register had them wrong.
