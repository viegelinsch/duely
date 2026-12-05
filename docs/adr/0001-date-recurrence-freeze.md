# ADR-0001 — Dates are wall clocks, frozen by a written contract

**Status:** accepted (KL08, 2026-11-20) · amended by [ADR-0002](0002-endless-series-horizon.md)

## Context

The form, the collision engine, the storage layer and the export each handled "a date" differently.
Some paths held an instant, some a host-local calendar day, some a string. Migrating the framework
without deciding what a date *is* would have moved the ambiguity rather than the code, and the failure
mode is silent: a Berlin summer event shifted by an hour, or a holiday that lands a day off.

## Decision

Sixteen decisions (D1–D16 in the KL08 record) were agreed before the date work started. Their
load-bearing content, restated as invariants, is in
[DATE-TIME-EXPORT](../architecture/DATE-TIME-EXPORT.md) §1–§3. The short form:

- The model carries a **wall clock in the UTC fields of a `Date`**; one module converts it to an
  instant, and no other module may.
- An event has exactly one of three identities: named zone, floating, all-day.
- Exclusions require a named zone; a floating event with country exclusions is refused rather than
  guessed.
- The UI's last day is inclusive and becomes an explicit cutoff; an all-day end stays exclusive.
- The export boundary validates and refuses; it never repairs silently.

## Alternatives rejected

- **Store instants** (`Date` as a real point in time). It moves the zone question into storage, where
  a legacy blob has no zone to recover, and it cannot represent a floating event at all.
- **Keep host-local everywhere.** It is what the defects were made of: the same file exported from two
  machines disagreed about a holiday.
- **Let `ical-generator` own the semantics.** It writes what it is given and emits no VTIMEZONE; that
  is the failure ADR-0002 exists for.
- **Adopt Luxon during the migration.** Considered and replaced by `date-fns` + `@date-fns/tz`; the
  replacement library was a separate decision, not a reason to reopen the model.

## Consequences

Every consumer must say which view it means (wall or instant) and which identity it handles. The
export boundary is the single chokepoint, so a new feature reaches users only by passing it. A change
to any invariant is a contract change and needs a decision, not a refactor.
