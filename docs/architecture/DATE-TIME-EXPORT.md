# Date, recurrence and export contract

Everything in this file is a constraint that survives refactoring. It is the compressed form of the
KL08 decisions and their later corrections; the reasoning is in the [ADRs](../adr/) and in the commit
that introduced each rule. Numbers and measured proofs are in the evidence trees, not here.

## 1. The model stores a wall clock, not an instant

`Appointment.start` and `Appointment.end` are native `Date`s whose **UTC fields** carry the date and
time the user picked. A `Date` is used as a container for six numbers, not as a point in time.

- `client/app/shared/wall-clock.ts` is the **only** converter between that container and a real
  instant. `formatWallDate`, `parseWallDate`, `instantOfWall` and their neighbours are the vocabulary;
  never reintroduce a chain of `setUTC*` calls elsewhere.
- Time zone conversion goes through `date-fns` + `@date-fns/tz` (`tz('UTC')`, `TZDate`), never through
  `moment`. `moment-timezone` remains in the tree only inside the `date-holidays` chain (L-DEPS-01).
- A picker's calendar day stays **host-local**: the user chose a day on the wall calendar in front of
  them. Event days (collisions, exclusions) resolve in the **event's named zone**. Mixing the two is
  the classic defect here, so state which one you mean whenever you handle a day.

## 2. An event is one of three identities

| Identity | Seed | Meaning |
|---|---|---|
| named | `PlanSeed {kind: 'named'}` with `ZoneRules` | the wall clock is interpreted in one IANA zone |
| floating | `PlanSeed {kind: 'floating'}` | no zone; the wall clock is whatever the consumer's zone is |
| all-day | `PlanSeed {kind: 'all-day'}` with `endExclusive: DateOnly` | DATE values, end exclusive |

`client/app/DatesAndCollisions/occurrence-plan.ts` is the entry point and reports failures as
`OccurrencePlanError` with a stable `PlanErrorCode` (`INVALID_REQUEST`, `FINITE_REQUIRED`,
`UNREPRESENTABLE_RANGE`, `SELECTOR_MISMATCH`, `HOLIDAY_ZONE_REQUIRED`, `INCOMPLETE_HOLIDAYS`,
`RESOURCE_FAILURE`). Codes are contract: the UI shows a translated message per code, so do not add a
failure path without a code.

## 3. The export boundary normalises before the generator runs

`client/app/creator/export-plan.ts` is pure — it validates, normalises and refuses. It runs before
`ical-generator` and before any save. The rules it enforces:

- **D3/D16 — exclusions need a named zone.** A country-holiday exclusion on an event without a zone is
  filled with the mandatory default; an explicitly *floating* event with country exclusions is
  refused. A holiday has no wall time until a zone says what it is.
- **D5/D15 — the UI's last day is inclusive.** The stored date label becomes an explicit end-of-day
  cutoff. An exact imported cutoff keeps its meaning; do not "fix" one into the other.
- **D6 — an all-day model end is already exclusive** and is never shifted here. RFC 5545 §3.8.5.3
  gives a repeating component one exact duration for every instance, so an end that moved per
  instance would be a different event.
- **D13 — `COUNT` is a positive integer**, and `UNTIL` may not precede the first start day.
- **D14 — corrections need finite coverage.** The collision engine scans to the 2080 horizon only, so a
  `COUNT`-ending series whose bound crosses it is refused with `FINITE_END_REQUIRED` rather than
  exported partially.
- **KL11 — a start inside a spring-forward gap** has no wall time to publish. The plan reports it; the
  written digits keep their RFC 5545 §3.3.5 meaning (the offset before the gap), which is the instant
  the model stores. Only the clock a consumer displays can differ. The rule that keeps invalid and
  nonexistent local times out of a recurrence set (§3.3.10) is why this is reported, not guessed.

Every refusal reaches the user as an alert-role card next to the form, with focus moved to the field
to fix — never a native `alert()` (that was KL32).

## 4. A series with no end stops at 2080-12-31

RFC 5545 §3.6.5 requires the time zone a recurring component names to describe **every** instance it
generates. The timezone table the export writes is finite, so an unbounded rule and a finite table
contradict each other — measured at 31 of 60 resolved starts disagreeing with ICU in one Berlin series.

The policy (KL44, ADR-0002): an endless series is published with `UNTIL` at the horizon, and the
creator states the horizon in the UI. A `COUNT` or `UNTIL` the user set is respected. Do not "improve"
this into an unbounded rule, and do not silently truncate a series — a stated horizon is a feature, a
silent truncation is the defect D14 forbids.

The recurrence UI's default `UNTIL` is 100 years out, which is why the horizon is reachable in the
default flow and why the default is not evidence that series are short.

## 5. The VTIMEZONE is a finite, measured table

`client/app/creator/zone-table.ts` builds the VTIMEZONE that `ical-generator` does not emit by itself
(it writes `DTSTART;TZID=…` and nothing that defines the zone). One table serves two purposes: its
`ZoneRules` resolve wall times while the plan is serialised, and its text is handed to the generator,
so the consumer resolves the same observances.

- One anchor observance at the window start plus one per **measured** change, each with `DTSTART`,
  `TZOFFSETFROM`, `TZOFFSETTO` and **no** `RRULE`, `RDATE` or `TZNAME`.
- Finiteness is deliberate: a rule inside VTIMEZONE forces every consumer to expand it, and consumers
  disagree outside the years it covers.
- The transition source is the runtime's own zone data (`Intl`), so there is no bundled tzdata and no
  refresh obligation beyond the platform. Do not add a tz database dependency.

## 6. What must not move

- The independent holiday oracle for 2032. Never normalise an expectation to current output; if the
  oracle disagrees, the code or the data is wrong until proven otherwise.
- The distinction between a **raw holiday identity** and an **occurrence timestamp**. They are
  different values and tests legitimately assert them separately.
- The refusal paths in §3. Loosening one to make a test pass is a contract change, and needs a
  decision, not an edit.
- The current suite numbers live in [TESTING_GUIDE](../TESTING_GUIDE.md) §5. Do not copy them here.

## 7. Where the code is

| Concern | File |
|---|---|
| wall-clock ⇄ instant, formatting, parsing | `client/app/shared/wall-clock.ts` |
| typed date/instant/zone model | `client/app/shared/date-boundary.ts` |
| recurrence and collision plan | `client/app/DatesAndCollisions/occurrence-plan.ts` |
| holidays and user-date collisions | `client/app/DatesAndCollisions/CollisionDetector.ts` |
| holiday catalogue ownership | `client/app/DatesAndCollisions/HolidayCatalogService.ts` |
| export validation and normalisation | `client/app/creator/export-plan.ts` |
| VTIMEZONE construction | `client/app/creator/zone-table.ts` |
| calendar assembly and generation | `client/app/creator/appointments.service.ts` |
