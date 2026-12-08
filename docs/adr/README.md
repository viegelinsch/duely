# Decisions

One file per decision. Each records context, the decision, the alternatives that were rejected and the
consequences — because the rejected alternative is the part a future reader cannot recover from the
code.

An entry is **immutable**. To change a decision, write a new ADR that supersedes it and update the
older entry's status line. Do not edit the body of an accepted ADR.

An ADR earns its file only if at least one of these holds:

- it prevents re-proposal of an expensive rejected alternative;
- it constrains code that would otherwise look wrong;
- its rationale is invisible in the source.

Everything else is an execution record and belongs to `git log`.

| ADR | Decision |
|---|---|
| [0001](0001-date-recurrence-freeze.md) | Dates are wall clocks, frozen by a written contract |
| [0002](0002-endless-series-horizon.md) | An endless series is published to a stated 2080 horizon |
| [0003](0003-browser-and-platform-scope.md) | Chromium and the Linux deb are the only verified targets |
| [0004](0004-node-base-and-runtime-family.md) | Bases are named tags: slim for building, Alpine for running |
| [0005](0005-one-save-boundary.md) | One save boundary, detected at call time |
| [0006](0006-legacy-values-resolve-at-export.md) | Stored identity is never rewritten; blanks resolve at export |
| [0007](0007-declined-modernisations.md) | Signals, `inject()` and the guard rewrite stay declined |
| [0008](0008-simplified-technical-english.md) | Prose is written in Simplified Technical English |
| [0009](0009-pinned-deployment-identity.md) | A deployment pins identity; the browser keeps presentation |
