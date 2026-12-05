# ADR-0002 — An endless series is published to a stated 2080 horizon

**Status:** accepted (KL44, 2026-12-04) · completes [ADR-0001](0001-date-recurrence-freeze.md)

## Context

RFC 5545 §3.6.5 requires the time zone a recurring component names to describe **every** instance that
component generates. The export writes a finite VTIMEZONE (measured observances, no `RRULE`), while a
series the user never ended was being published as an unbounded rule. From the first daylight-saving
change after the table's window, the file contradicted itself: measured on a weekly Berlin series, 31
of 60 resolved starts disagreed with ICU from 2027-03-30, and 22 of 60 in Santiago.

The recurrence UI's default `UNTIL` is a hundred years out, so the contradiction was reachable without
any unusual input.

## Decision

A series with no end is published with `UNTIL` at **2080-12-31**, and the creator states that horizon
in the UI. A `COUNT` or `UNTIL` the user chose is respected. A series that needs computed holiday or
user-date corrections and has no finite end is still refused with `FINITE_END_REQUIRED`, because the
correction engine cannot scan past the horizon.

## Alternatives rejected

- **Publish the unbounded rule anyway.** That is not a smaller limitation, it is a wrong file: the
  consumer resolves a zone the document does not define.
- **Refuse endless series.** It removes a feature the form offers, to protect the file from a case the
  horizon handles.
- **Ship a timezone-rule database and write `RRULE` inside VTIMEZONE.** Consumers expand it
  differently outside the years it covers, and it adds a bundled tz source and a refresh obligation.
- **Silently truncate.** A stated horizon is visible in the file and in the UI; a silent truncation is
  the defect D14 forbids.

## Consequences

A series that is still running in 2080 stops there, and each published zone is larger (about 548 lines
instead of 8, built in about 35 ms instead of 0.3 ms). The horizon is a product statement, not an
implementation detail: changing it is a user-visible decision.
