# Duely — limitations

One row per limitation that is still true. A row is deleted when the limitation stops being true; the
row that replaced it, and the reasoning behind it, are in Git. This file is a register, not a history.

**Status** — `accepted`: won't be fixed, by decision · `deferred`: waiting for a trigger · `upstream`:
blocked outside this repository · `open`: a task owns it.
**Owner** — `us`, `upstream`, or `user` (needs a decision or a machine only the user has).

Every row needs a non-empty **revisit when**. A limitation with no trigger is either a decision
(belongs in [`docs/adr/`](adr/)) or dead (delete the row).

IDs are stable, and an existing `KL<n>` number is reused rather than renumbered. `docs-check` enforces
the seven columns and the row ceiling; a row that needs an argument belongs in an ADR.

## Open verifications

| ID | Limitation | Status | Owner | Why retained | Revisit when | Record |
|---|---|---|---|---|---|---|
| L-DECLARED-01 | The declined-modernisation set is under re-evaluation | open | us | its own header says "closed and exhaustive" while at least two items no longer match the tree | T3 closes | T3 |
| L-STORAGE-01 | The desktop-storage record predates the shipped save bridge | open | us | the record still says no bridge exists and cites a pong-only handler that KL33 removed | T4 closes | T4 |
| L-COVERAGE-01 | No general coverage/dead-code audit; the visual gap needs restating | open | us | the audit was parked, and KL36/KL39 changed what the gap is | T5 closes | T5 |

## Accepted behaviour

Rows here look like defects and are not. Read the ADR before "fixing" one.

| ID | Limitation | Status | Owner | Why retained | Revisit when | Record |
|---|---|---|---|---|---|---|
| L-SERIES-01 | A series with no end is published only to 2080-12-31 | accepted | us | a finite VTIMEZONE must cover every instance the rule generates (RFC 5545 §3.6.5) | a consumer contract needs unbounded rules | ADR-0002 |
| L-DEFAULT-01 | The default calendar URL does not resolve, and stored identity is never rewritten | accepted | us | silently rewriting a user's saved data is worse than a stale value | a hoster-neutral default is decided | ADR-0006 |
| L-COPY-01 | Four strings stay untranslated: `Open Source`, the licence name, developer names, `Deutsch`/`English` | accepted | us | loan term, proper nouns and endonyms, by explicit approval | the copy is reworded in both locales | KL24 |
| L-UI-01 | Icon actions carry no tooltip or help affordance | deferred | us | the entry point costs 618 B gzip, so it is deferred for need, not size | a help affordance is requested | KL28, KL35 |
| L-ICON-01 | The Material datepicker toggle icon rasterises differently between builds | accepted | us | deterministic per image: 324 of 1,922,984 pixels, largest delta 20/255, inside a 40×40 box | a Material release changes that box again | KL36 |
| L-PICKER-01 | Time entry is a UI5 control, and its popup behaviour is not ours | accepted | us | the control is verified in Chromium and retention was chosen over replacement | a user asks to replace it | KL30 |
| L-PICKER-02 | A UI5 render can still rewrite the picker under a user who is typing | accepted | upstream | the browser suite waits the race out (`settlePicker`); no calendar was ever written with the wrong instant | a UI5 release changes the write, or KL51 closes it | KL49, KL51 |
| L-BUNDLE-01 | The production build reports CommonJS optimisation bailouts for `deepmerge` and `moment-timezone` | accepted | upstream | neither ships an ESM entry and nothing here can convert them; the warning count is nondeterministic, so compare package identities | a dependency ships ESM or is replaced | KL13, KL14 |
| L-BUNDLE-02 | `date-holidays` and its catalogue stay in the eager initial payload | accepted | us | lazy route chunks do not move a synchronous constructor out of the creator or the catalogue service, and no runtime cost has been measured | an asynchronous loading design is authorised | KL16 |
| L-BRAND-01 | Three About-page tiles carry their projects' pre-rebrand artwork, and two badges are typographic stand-ins | accepted | user | official artwork is a branding decision, not a defect repair | official artwork is supplied, or the user decides to replace or recolour them | KL27, `0dff9ef` |

## Upstream-owned

Nothing here can be fixed inside this repository. Do not "fix" one with an override, a patch or a
downgrade.

| ID | Limitation | Status | Owner | Why retained | Revisit when | Record |
|---|---|---|---|---|---|---|
| L-DEPS-01 | `moment` and `moment-timezone` stay in the lock through `date-holidays` → `caldate` | upstream | upstream | no application file imports them; the chain does | the chain drops Moment | KL13, KL14 |
| L-DEPS-02 | `boolean@3.2.0` is npm-deprecated in the development tree | upstream | upstream | transitive optional tooling with no direct upgrade path | `@electron/get` drops it | KL05 |
| L-DEPS-03 | TypeScript stays on 6.x | accepted | us | `@angular/build` and typescript-eslint both cap below 7; an override is refused | either peer range widens | KL19 |
| L-ADVISORY-01 | npm audit and image scans still report findings in tool-only packages and the base image | accepted | upstream | none is reachable from shipped application code; the base rows move only with a newer image tag | an audit or scan changes shape, or a security pass is authorised | KL03–KL05, KL17 |
| L-TEST-02 | `vi.mock`/`vi.hoisted` must be top-level | upstream | upstream | the Angular unit builder rejects the async-arrow form and the top-level probe still fails | runner or builder changes | KL21 |
| L-CONFIG-01 | Four `angular-eslint` packages must move in lockstep | upstream | upstream | the umbrella package owns the presets the plugins no longer export | a release restores per-plugin presets | KL03-L1 |

## Platform scope

Configuration is not support. See [ADR-0003](adr/0003-browser-and-platform-scope.md).

| ID | Limitation | Status | Owner | Why retained | Revisit when | Record |
|---|---|---|---|---|---|---|
| L-PLATFORM-01 | The macOS artifact has never been built, installed or launched | deferred | user | needs a macOS host and the user present; a cross-build would be weaker evidence | the user starts M1 | M1 |
| L-PLATFORM-02 | The Windows artifact has never been built, installed or launched | deferred | user | no Windows host exists here, and the CI legs have never run | a Windows host or a build-only request | KL37 |
| L-PLATFORM-03 | Linux x64 is verified only under emulation; arm64 is native | deferred | user | no native x64 host here | an x64 host is available | KL02 |
| L-PLATFORM-04 | Chromium is the only verified engine | accepted | us | every browser case runs in it; other engines are untested, not broken | a second engine is authorised | ADR-0003 |

## Adding or closing a row

- Add a row only if the limitation is still true at the commit you are on. Cite the file or the task
  that proves it.
- Close a row by **deleting** it, not by adding a "resolved" note. The commit that made it untrue is
  the record.
- A new limitation that needs an argument belongs in an ADR, with one line here pointing at it.
