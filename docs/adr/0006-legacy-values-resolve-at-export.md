# ADR-0006 — Stored identity is never rewritten; blanks resolve at export

**Status:** accepted (KL23, 2026-12-02)

## Context

The calendar defaults carried an institution's name, `PRODID` and host, and clearing the Product ID
field let `ical-generator` substitute its own `PRODID:-//sebbo.net//…`. Both surfaced in exported
files: the first as a wrong identity for any other user, the second as a third party's name in a
calendar Duely generated. Values already stored in a browser could name the institution indefinitely.

## Decision

- The defaults are neutral (`Duely`, `//Duely//EN`, a documentation URL that does not resolve).
- Settings requires a visible Name and Product ID and trims them.
- At the **export boundary**, a blank or whitespace-only stored value resolves to Duely's identity, and
  a blank URL is omitted rather than substituted.
- **Stored values are never migrated.** A settings object saved earlier keeps emitting what it stored.

## Alternatives rejected

- **Migrate stored values.** It silently rewrites a user's data, and there is no way to tell an
  inherited default from a deliberate choice.
- **Derive the defaults from the deployment.** The app cannot know its own public origin reliably
  (browser, desktop and container disagree), so the default would be a guess with a URL shape.
- **Validate the exporter instead of the input.** It would reject an old blob the user cannot edit
  after the fact, instead of resolving it.
- **Keep the generator's `PRODID` fallback.** It is the leak.

## Consequences

A legacy blob that names an institution keeps naming it — by decision, not by defect — and the
limitation register records that. A future hoster-neutral default is a product decision (where does the
identity come from?), not a code change.
