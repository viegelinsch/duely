# ADR-0008 — Prose follows ASD-STE100 Simplified Technical English

**Status:** accepted (2026-12-05, user decision; recorded before the revision task starts)

## Context

Duely's documents grew through a long migration, written by many hands and many models. The prose
uses long sentences, noun stacks and idiomatic verbs. That density costs a reader whose first
language is not English. It also costs an agent, which must act on the text and cannot ask a
question. The repository already fixes what may be said, and where: one fact, one home. It fixes
nothing about the shape of a sentence.

## Decision

Prose that a person reads is written in ASD-STE100, Simplified Technical English.

| In scope | Out of scope |
|---|---|
| `README.md`, `INSTALL.md`, `AGENTS.md`, `docs/architecture/*`, `docs/LIMITATIONS.md`, `docs/TESTING_GUIDE.md`, `docs/AI_TASKBOARD.md` | accepted ADR bodies, which are immutable ([index](README.md)); `docs/rfc/*`; `docs/migration-shots/*` |
| new ADRs and the ADR index | code, identifiers, command lines, file paths, JSON |
| commit messages | translation JSON, licence text, third-party notices |
| source comments and TODOs | quoted user statements and RFC quotations, which stay verbatim |

The rules that this project applies:

1. One instruction per sentence. A procedure sentence has 20 words at most. A descriptive sentence
   has 25 words at most.
2. Use the active voice and simple tenses. Use an `-ing` form only as a noun.
3. Use one term for one concept. Prefer the repository's own nouns: appointment, export, gate, series,
   wall clock. Do not alternate synonyms for style.
4. Keep noun stacks to three words or fewer. Do not use idiom, metaphor or an elliptical clause.
5. Put a warning or a caution before the step that it protects, in the imperative.
6. Write an abbreviation out at its first use in a file, unless it is a term that the repository
   defines or the text is a table.

This decision claims the writing rules only. The approved-word dictionary is a separate controlled
list, and this repository holds no copy of it (L-PROSE-01). The rules above and the project's term
list apply instead.

## Reopen when

- A reviewer needs evidence of dictionary conformance: obtain the dictionary, then automate the check.
- A fact cannot be stated plainly without a loss of precision: put the detail in a table or quote the
  source. Do not paraphrase it into a long sentence.
- An accepted ADR becomes hard to read: supersede it. Its body stays immutable.

## Consequences

The existing documents do not comply, because they predate this decision. T12 rewrites them, and no
new text uses the old style. `scripts/docs-check.mjs` does not measure prose yet, so T12 adds that
measure and reports the counts before and after. From now on every reviewer has the same yardstick:
"make this clearer" is a rule with a number, not a matter of taste.
