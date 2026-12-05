# Duely — Known Limitations

## Where we are and what is ahead

Rough map, not a dependency proof: the groups below are this register's own sections, and the arrows only
mark what the register already gates. The task sections further down remain authoritative. This section is
refreshed whenever a task finishes, so its SHIPPED, NOW and AHEAD lines, the explainer paragraph and the
status sentences below describe the committed tree and any explicitly identified uncommitted work.

```text
SHIPPED --- KL01 baseline | KL03 audit + L1/D1/I1-I5 | KL06 export coverage | KL07 audit
         --- KL08 date/recurrence contract, D1-D16 decided
         --- KL09-A1 feasibility | KL09-B1/B2 boundary + plan | KL10-B1/B2 preflight + wall clock
         --- KL09 collision contract (+R1) | KL10 UNTIL/all-day/horizon | KL11 VTIMEZONE encoding
             committed e265604 (30 files), 6d38cba (3 files) and 911711b (5 files);
             suite 314/314 -> 328/328 on three hosts
         --- KL11 COUNT/gap correction: a start the zone never shows is reported, no emitted byte
             changed; committed 2026-11-27 (5 files); suite 328/328 -> 336/336 on three hosts
         --- KL13 security half: three holiday findings, withdrawn advisory, chain retained
             accepted and committed 2026-11-27 as d75188a (1 file)
         --- KL05 tooling: lint pair to 10.15.0/8.73.0 (13db3fd), then two scoped packager
             overrides (9acd8d4); full audit 14 -> 0, deb payload identical
         --- KL13 backend measured and (A) retain selected; KL14 closed with no remedy, KL15 one owner
             and one set of types, KL16 catalogue as a 1.44 MB lazy chunk; suite 336/336 -> 345/345
         --- KL12 explicit projection: 35 dual form/model bindings removed; suite 345/345 -> 355/355
         --- KL04 runtime: the 38 packages the server never loads and npm leave the production image;
             install layer 192 MB -> 10.3 MB, high findings 58 -> 51, base pinned by digest
         --- KL02 platform policy: the Baseline browser target is tracked, Chromium is the only
             verified engine; production build byte-identical, and the amd64 deb is built,
             installed and launched under Rosetta emulation (2026-11-30)
         --- KL17 runtime: Electron 45.2.3 → 45.5.0 (Node 24.22.3, Chromium 156.0.8078.109),
             both Linux debs rebuilt, installed and launched, audit still 0 (2026-11-30)
         --- KL18 currency: Sass 1.108.1 → 1.108.2; production CSS byte-identical (20,949 B stylesheet,
             27 files/2,686,125 B payload), build/lint/355 tests green on both sides (2026-11-30)
         --- KL19 compatibility: TypeScript 7 is stable (7.0.2, `latest`) but two published peer
             ranges exclude it; recorded as a measured hold, pin stays 6.0.3 (2026-11-30)
         --- KL27 theme/contrast: neutral surfaces plus the whole primary role per accent; 8 accents
             x 2 modes, 704 judged samples 144 failing → 0, minimum 5.55:1; color-scheme and one
             visible brand mark 16/16 (2026-12-01)
         --- about page 0dff9ef: one brand mark per theme, eight technology tiles (TypeScript,
             Material, Express added), every mark halved; suite 355/355 (2026-12-01)
         --- UI5 picker migration: every existing timed/date-only field, verified and reviewed;
             392/392 tests on three hosts, 29 + 28 browser cases; committed 137d86f (23 files),
             accepted 2026-12-01; record (i.14)
         --- KL20 legacy animation provider/package removed; accepted and committed 2026-12-01
             suite 393/393 on three hosts; browser 37 dev + 37 server + 16 repeat, no retries
         --- KL21 + KL22 verified and accepted 2026-12-01; committed with KL20 as 76be4a6
             401 units on three hosts; 39 lifecycle regressions; 6 byte-identical build variants
             real SIGINT/SIGTERM watch + 37 production browser cases; no successor authorized
         --- KL23 metadata accepted 2026-12-02 and committed as 4158ed2: neutral defaults kept,
             Name/Product ID required and trimmed, blank stored values resolve to Duely's identity
             at export, blank URL omitted; 408 units on three hosts, 37 production browser cases;
             stored legacy values deliberately not migrated
         --- KL24 copy accepted 2026-12-02 and committed as e8485b5: the six Settings labels are
             confirmed as they stand, the legal hint names the shipped locale files and the key to
             edit, KL41 is proposed for a runtime operator override; 411 units on three hosts,
             37 production browser cases plus 2 legal-copy cold loads
         --- KL25 titles accepted 2026-12-02 and committed as 4275813: every route carries its own
             translated title with the approved en dash, re-applied on language change and never
             blanked; 418 units on three hosts, 40 production browser cases plus 2 title cold loads
         --- KL26 draft discard accepted 2026-12-02 and committed as e874497: a language change
             re-renders the picker from the model, clears the stale parse error and never
             reinterprets a typed value; 421 units on three hosts, 41 production browser cases
             plus one focused locale round trip
         --- KL28 accessibility accepted 2026-12-02 and committed as 5534a82: the eleven template
             accessibility rules are enforced, every icon action is named, the chevron owns each
             section toggle and <html lang> follows the UI; 426 units on three hosts, 43 production
             browser cases plus 2 accessibility cases and three negative controls
         --- KL29 removal accepted 2026-12-03 and committed as c5c7a0d: removing one appointment takes
             only its own card out of the list, every survivor keeps its expansion and its model, and
             focus moves to the card that took the freed position; 429 units on three hosts, 45
             production browser cases plus 2 focused removal cases and three negative controls
         --- KL30 picker retention accepted 2026-12-03 and committed as be080e3: the approved UI5
             datetime/date pickers stay, the stale native-input citation is corrected and a spec pins
             the control; 430 units on three hosts, 45 production browser cases plus 14
             retained-picker cases and one negative control
         --- KL32 inline feedback accepted 2026-12-03 and committed as 38a8d3e: a refused Save reports
             in the export blockers' alert-role card shape instead of a native dialog and focus moves
             to the field to fix; 430 units on three hosts, 48 production browser cases plus 3 focused
             KL32 cases and two negative controls
         --- KL31 download boundary accepted 2026-12-03 and committed as efbc5b4: file-saver and its
             typings are gone behind one first-party function, and the ICS bytes are asserted rather
             than inferred; 433 units on three hosts, 49 production browser cases plus 1 focused
             KL31 case and three negative controls
         --- KL33 desktop saving accepted 2026-12-04 and committed as 5a20ea8: the renderer asks the
             main process for a save through one preload function, the browser keeps KL31's download,
             and the real GTK dialogue is driven under Xvfb; 443 units on three hosts, 49 production
             browser cases and 14 desktop checks
         --- KL34 cleanup accepted 2026-12-04 and committed as 39c9f5d: the four unreachable
             environment variants are deleted after a zero-import scan and both build metafiles, the
             8 px body margin is reset so the measured overflow is 0, two dead style rules go and four
             comments are corrected; 443 units on three hosts, 50 production browser cases
         --- KL43 single caption accepted 2026-12-04 and committed as 84602ff: the inline From/To
             captions are gone, the picker's own caption above each date field is 1.3x its old size,
             and only those two rows changed; 443 units on three hosts, 51 production browser cases
         --- KL35's follow-up accepted 2026-12-04 and committed as 045cb8f: the dead FormsModule
             declaration is gone from Settings, two lines from one file; 443 units on three hosts,
             51 production browser cases, and the shipped JS 239 B raw / 10 B gzip smaller
         --- KL41 operator notice accepted 2026-12-04 and committed as 23cb868: one deployed JSON
             file read once per session, the shipped placeholder until it arrives and after it is
             withdrawn, the fragment inside the sanitizer and never bypassed; 460 units on three
             hosts, 52 production browser cases
         --- KL36 coverage accepted 2026-12-04 and committed as b0f8260: the git-excluded capture
             script is replaced by a tracked 63-cell tool with measured labels and a content-sized
             viewport, and six interactions run in all four shells at 800×600; three captures are
             byte-identical, 460 units, 58 production browser cases
         --- KL38 scope retained 2026-12-04 with no code commit: the Linux scope stays the deb, and that
             artifact was rebuilt from the tree (97,137,736 B, c3a4b9f5…), installed by dpkg, launched
             under Xvfb, driven through 7 route states and both locales, and saved through the real GTK
             dialogue; 22 packaging and 48 launch checks
         --- KL40 fallback corrected 2026-12-04 and committed as 52b915d: a navigation is GET/HEAD with
             an HTML Accept and a dot-free last segment outside /assets, every other unmatched request
             is a real 404, and the notices stay retained without an HTTP route; 39 HTTP cases against
             23 before, 460 units on two zones, 109 browser cases across both projects
         --- KL44 endless-series horizon accepted 2026-12-04 and committed as f25af07 (docs aab515a):
             a series with no end is published through 2080-12-31 so the finite VTIMEZONE it names
             describes every instance RFC 5545 §3.6.5 requires, and the creator announces the horizon;
             466 units on two zones, 109 browser cases across both projects, 0 of 214 sampled starts
             disagreeing with ICU where 31 of 60 did before
         --- T1 packaging workflow, not a register task (docs/AI_TASKBOARD.md owns it): Windows, Linux
             and macOS legs in .github/workflows/package.yml, committed 33cb4a8 and closed as f19ba6b;
             no leg has ever run on a runner, so no artifact from it is platform evidence
         --- KL39 final battery accepted 2026-12-04, documentation only with no code commit: battery ran
             on f19ba6b — 466 units on three zones, 116 browser cases across both projects (109 passed,
             7 skipped), 39/39 HTTP cases, a deb rebuilt from the tree and driven through 7 route
             states and 4 save cases, 22 packaging and 48 launch checks — and the full-scope audit,
             whose input is not in the tree, reported four development-scope advisories against
             versions unchanged since KL05 measured zero
         --- KL46 build base accepted 2026-12-05, committed in the commit that carries this record:
             the Dockerfile reads as names with both digests in docker-compose.yml, and the production
             stage moved to node:26-alpine, so the shipped image scans empty with 103 components
             against 51 rows on Debian slim and 117 MB less; the 47-file bundle hashes identically on
             both bases, and the refresh it deferred is KL47
         --- KL48 base refresh and four advisories accepted 2026-12-05, committed in the two commits that
             carry this record: the pinned builder and development base moved to node 26.14.0 with npm
             11.21.3 — 17 fewer rows in the image's own Node tree, the Debian rows identical — and the
             four development advisories closed at zero in both scopes (cross-spawn 7.1.2, glob 14.0.7,
             minimatch 11.0.10, tar 8.1.3); the deb built and driven on the tar 8 tree carries KL38's
             payload hash, and the picker flake the browser gate still shows is measured on both trees
         --- KL50 base pinning reversed 2026-12-05, committed and pushed in the commit that carries this
             record: the four digests left docker-compose.yml and the Dockerfile's tag defaults are the
             bases, so the three targets rebuilt with identical layers while the tags still resolved to
             the very digests the file had pinned; the first build after a tag moves is the first that
             can differ, and KL48's base-swap measurements describe the moment they were taken
              |
              v
NOW ------ empty: no task is decided but unaccepted (2026-12-05)
         --- KL49 was accepted the same day on "I accept KL49, please commit and push": the answer
             "I approve A now, C filed from this evidence, B left for its own approved product task,
             D refused" had already adopted A (test-side synchronisation) — one helper and thirteen
             calls in e2e/app.e2e.spec.ts, no assertion touched and no product code moved; five type
             projects and lint clean, the twelve wall-clock cases 5 of 5 isolated runs green against
             3 of 5 red before, KL26's round trip 80 of 80 against 1 of 80 refused before, and two
             full suites exit 0 at 109 passed and 7 skipped of 116; the upstream report is drafted in
             the evidence directory for filing, B is KL51 and D is refused
         --- KL50 was accepted the same day on "I accept KL50. Please commit and push": the four base
             digests left docker-compose.yml, the Dockerfile keeps its two ARG defaults as tags, and all
             three targets rebuilt with identical layers while the tags still resolved to the digests the
             file had pinned — so the cost starts at the first build after a tag moves
         --- KL48 was accepted the same day on "I accept KL48": the base moved to node 26.14.0 and npm
             11.21.3 first, then the four advisories measured 4 → 2 → 1 → 0 findings, and the tar 8
             packaging run came out clean, so the major override stands and candidate C was not taken;
             the browser gate's UI5 clock flake is measured at 3 of 5 runs here against 2 of 5 on a
             baseline image and stays recorded, not green
         --- KL46 answered two gates the same day — "digest outside the file" and "node:26-alpine for the
             production stage" — then was accepted the same day, so the slot is empty again: the
             Dockerfile reads as names with both digests in docker-compose.yml, the runtime changed
             family, and 51 scan rows became zero
         --- KL39 was accepted the same day on the gate answer "Fix nothing, open a task": the delta is
             neither repaired nor hidden, it is KL45, and KL45 stays stopped until it is opened
         --- KL44 was opened, decided, implemented and accepted the same day on the gate answer "Cap
             at 2080 and cover it": the file carries UNTIL, the measured table reaches the instant and
             the creator states it, so AHEAD holds only KL39
         --- KL35 was accepted and committed that day as `995f6a5`: all 18 alternatives re-scored
             against a measured production build (208,228 B gzip initial JS) and retained, with
             signals/zoneless and MatTooltip deferred on written triggers
         --- KL42 was opened and declined the same day: the calendar week above the picker is not
             wanted, so the readout was withdrawn and nothing was committed
         --- push hold: discharged by KL35's acceptance on 2026-12-04; the batch through KL44's
             acceptance was then pushed to dev-v2 on the user's instruction the same day
         --- KL36 left AHEAD on 2026-12-04 without filling NOW, so the four remaining PROPOSED IDs
             were KL37, KL38, KL39 and KL40
         --- KL37 was opened and deferred the same day on the gate answer "Defer with a written
             trigger": no Windows host exists here (arm64 Docker, no Wine), so nothing was built,
             re-resolved or configured, and AHEAD drops to KL38, KL39 and KL40
         --- KL38 was opened and kept the deb-only scope the same day on the gate answer "Retain
             deb-only": no target was added, but the deb was rebuilt from that tree, installed and
             driven — routes, titles, both locales, the GTK save dialogue — and the stale dist/
             artifact was replaced, so AHEAD drops to KL39 and KL40
         --- KL40 was opened and corrected the fallback the same day: the gate chose GET/HEAD plus an
             HTML Accept and a dot-free last segment outside /assets, unknown routes keep the client's
             not-found view at 200, and the notices are retained without an HTTP route, so AHEAD
             drops to KL39
              |
              v
AHEAD ---- export      closed: KL44 was the last export task (accepted 2026-12-04)
(1 task)   gates       closed: KL49 was the last gate task (accepted 2026-12-05)
           currency    closed: KL48 carried KL45's four dev-scope advisories (accepted 2026-12-05)
           build       closed: KL48 carried KL47's base refresh too (accepted 2026-12-05)
           product     KL51: the product can still rewrite a picker under a user's caret; opened by
                       KL49's decision gate and waiting for its own product approval
           hoster      closed: KL41's override was the last hoster task (accepted 2026-12-04)
           closing     closed: KL39 was the last closing task (accepted 2026-12-04)
              KL51 is proposed and unapproved; the retained M1 macOS identifier is outside this lane
              and still needs its own interactive approval
```

Read it as a position marker, not a queue: everything above `NOW` is accepted and in the tree, `NOW` is
what is decided but not yet accepted, and everything below it is proposed and unapproved. [KL11](#kl11)'s
encoding, [KL13](#kl13)'s two halves and [KL05](#kl05)'s tooling remedies are accepted and committed,
and so are KL11's COUNT/gap correction, the [KL14](#kl14-remedy)–[KL16](#kl16-impl) holiday cascade and
[KL12](#kl12-impl)'s explicit projection (suite **355/355** on three hosts); [KL04](#kl04-impl)'s
production runtime is accepted and committed as well, with no suite change because no product code
moved. [KL02](#kl02-impl) is the newest platform record: the browser target is now tracked, Chromium
is the only verified engine, and its Linux x64 commitment has its own [record](#kl02-x64) — built,
installed and launched under emulation. [KL17](#kl17-impl) is the newest runtime record: the Electron
pin moved from 45.2.3 to 45.5.0, both Linux debs were rebuilt, installed and launched, and the app
payload stayed byte-identical. [KL18](#kl18-impl) is the newest currency record: Sass moved from
1.108.1 to 1.108.2 and the production stylesheet, its inlined critical CSS and all 27 emitted files
came out byte-identical under both compilers. [KL19](#kl19-impl) is the newest compatibility record:
TypeScript 7 is stable, but two published peer ranges — Angular's `>=6.0 <6.1` and
typescript-eslint's `>=4.8.4 <6.1.0` — exclude it, so the pin stays at 6.0.3 as a measured hold
rather than an omission. [KL27](#kl27-impl) is the newest theme record: surfaces are neutral, each
accent stamps its whole primary role, and all eight accents in both modes clear AA — **0 of 704**
judged samples failing, minimum **5.55:1**. The separately approved [UI5 picker migration](#ui5-picker-impl)
is implemented, verified, reviewed and accepted under "Please commit the current status." Its
start-field prototype and complete migration are committed as `137d86f` (23 files, no push).
[KL20](#kl20-impl) is implemented, verified and accepted on 2026-12-01: the unused legacy
provider/package are removed, native Material/UI5 behavior is retained, and all final Docker gates
pass. Its accepted result has **393/393** units on three hosts, **37 + 37** development/production
browser cases and **16** production repeats, without retries. [KL21](#kl21-impl) and
[KL22](#kl22-impl) are verified and accepted under "I accept your results." Real icon-provider/router
coverage gives 401/401 units on three hosts; the graceful-then-force lifecycle passes 39 regressions,
both real watch signals, six byte-identical build variants and 37 production browser cases without
retries. The separate KL22 agent supplied regression design; implementation and serialized shared
gates remained coordinator-owned. The subsequent request authorized one combined current-state Git
checkpoint and push for all three accepted tasks, with no successor work. Their 18-file implementation
and acceptance record is committed as `76be4a6`; this final position-map/hash record follows it.
[KL23](#kl23) is the newest metadata record: the neutral defaults stay, Settings requires a
visible Name and Product ID, and the export boundary resolves blank stored values to Duely's own
identity, so `ical-generator`'s `sebbo.net` PRODID cannot reach a file. The URL is optional and a blank
one omits the property; stored legacy values are deliberately not migrated. It is accepted and
committed as `4158ed2` (10 files, no push). [KL24](#kl24-impl) is the newest copy record: the six
Settings labels are confirmed exactly as they stand, and the legal hint names the two shipped locale
files and the `LEGAL DEFAULT MESSAGE` key instead of the retired `static/main.bundle.js`. A
hoster-facing override that needs no rebuild is proposed as [KL41](#kl41) and not started. KL24 left
the AHEAD list and KL41 joined it, so the marker still matched **16** PROPOSED IDs; no foundation or
holiday task remains proposed. KL24 is accepted and committed as `e8485b5` (5 files, no push).
[KL25](#kl25-impl) is the newest title record: the tab and desktop-window title leave the static HTML
string behind, every route names its own translated title, and the pre-bootstrap `<title>` in
`client/index.html` stays only as an en-dash fallback. KL25 is accepted and committed as `4275813`
(11 files, no push). [KL26](#kl26-impl) is the newest locale record: a language change re-renders the
picker from the model in the new format and clears the stale parse error, so an invalid draft never
outlives the text it described and no value is reinterpreted. It is accepted and committed as `e874497`
(5 files, no push), so the marker now matches **13** PROPOSED IDs. [KL28](#kl28-impl) is the newest
accessibility record: the eleven template accessibility rules are enforced instead of merely
available, every icon-only control carries a translated name, the three section rows hand their
toggle to the chevron with `aria-expanded`, decorative marks are hidden from the accessibility tree,
and `<html lang>` follows the active language. It is accepted and committed as `5534a82` (19 files, no
push). [KL29](#kl29-impl) is the newest interaction record: removing an appointment takes its own card
out of the list and nothing else, every survivor keeps its expansion and the model it was rendered
from, and focus moves to the card that took the freed position. It is accepted on 2026-12-03 and
committed as `c5c7a0d` (4 files, no push). [KL30](#kl30-impl) is the newest picker record: the
approved UI5 control stays, on the gate answer that a first-party replacement would be a behaviour
change rather than a repair; the stale (i.10) citation is corrected and a spec pins the retained
control. It is accepted and committed as `be080e3` (1 file, no push). [KL32](#kl32-impl) is the newest
feedback record: a refused Save reports inline in the export blockers' card shape instead of a native
blocking alert, and focus moves to the field that has to be fixed. It is accepted on 2026-12-03 and
committed as `38a8d3e` (4 files, no push). [KL31](#kl31-impl) is the newest download record: `file-saver`
and its typings are gone, one first-party function performs the object-URL download the Chromium path was
already performing, and the calendar's bytes are asserted rather than inferred. It is accepted on
2026-12-03 and committed as `efbc5b4` (11 files, no push), and the same instruction extends the push hold
to [KL35](#kl35) and opens the desktop group, so AHEAD lists **8** proposed IDs and
[KL33](#kl33) is where work resumes. [KL33](#kl33-impl) is the newest desktop record: the renderer
asks the main process for a save through one preload function, the browser keeps KL31's download,
and both the real GTK dialogue and the bytes it writes were driven under Xvfb. It is accepted on
2026-12-04 and committed as `5a20ea8` (19 files, no push). [KL34](#kl34-impl) is the newest cleanup
record: the four unreachable environment variants are deleted, the 8 px body margin is reset and the
resulting overflow is measured rather than hidden, two dead style rules are gone, four misleading
comments are corrected and four whole-statement imports are type-only. It is accepted and committed as
`39c9f5d` (11 files, no push), so the NOW slot was empty again. AHEAD briefly held **8** proposed IDs
because KL34 left that list and the week-number task it produced, [KL42](#kl42), joined it; that task
was opened by the same instruction, implemented against its four gate answers, then declined on
2026-12-04 on the user's judgement that the calendar week is not necessary, so the readout was
withdrawn and AHEAD is back to **7**. [KL43](#kl43) then arrived as a report from the running app:
both date rows named their field twice, once beside the control and once above it, so the inline
From/To captions were removed and the one that stays was set 1.3x its size. It is accepted on
2026-12-04 and committed as `84602ff` (4 files, no push), so the NOW slot was empty again.
[KL35](#kl35-impl) then closed the modernization question the batch had carried since KL24: every (c)
item and every (g) row was re-scored against a production build measured in Docker (**208,228 B
gzip** initial JS) instead of the planning-era estimates, all 18 rows were retained,
signals/zoneless and `MatTooltip` stay deferred with written triggers, three stale counts were
corrected and no source file changed. It is accepted on 2026-12-04 and committed as `995f6a5`
(2 files, no push), which discharges the push hold; the push itself is still a separate instruction.
It is followed the same day by [its one approved follow-up](#kl35-forms): the dead `FormsModule`
declaration is gone from Settings, with 443/443 units on three hosts and 51/51 browser cases
unchanged. [KL41](#kl41-impl) then answered the operating question KL24 had left open: `/legal` reads
one JSON file from the deployed assets at runtime, so an operator who can write that directory
publishes a notice in one language or both without a rebuild, the shipped placeholder stays until the
file arrives and returns when it is withdrawn, and the fragment stays inside Angular's sanitizer,
never bypassed. Both were accepted together on 2026-12-04 — *"I accept KL41 and all outstanding
result. Please commit."* — and committed as `23cb868` (10 files) and `045cb8f` (1 file), with both
records, the map change and the definition's status line in the documentation commit that follows, so
the NOW slot was empty again. [KL36](#kl36-impl) then closed the coverage question the batch carried
from its first line: the git-excluded capture script is replaced by a tracked tool that photographs 63
measured cells of the served production build, and six interactions run in all four shells at exactly
800×600 with density assertions. Three independent captures are byte-identical, which is what makes
the committed manifest evidence rather than a snapshot. It is accepted on 2026-12-04 and committed as
`b0f8260` (5 files, no push), so AHEAD listed **4** proposed IDs. [KL37](#kl37-defer) was opened and
deferred the same day on its own gate answer: no Windows host exists in this workspace, so nothing was
built, re-resolved or configured, the artifact and signing answers stand as intent only. [KL38](#kl38-impl)
then kept the deb-only scope on its own gate answer — no target added, but the deb was rebuilt from
`ca947d2`, installed, launched and saved through the real dialogue, and the November artifact in
`dist/` was replaced. [KL40](#kl40-impl) then corrected the server fallback: the unconditional route
became a navigation test with a real 404 behind it, and the licence notices were verified in both
packages without an HTTP route. [KL44](#kl44-impl) closed the export question the batch opened with —
§3.2.19's naming rules were already met, §3.6.5's coverage was not: a series with no end got a table of
about five days, so it is now published through 2080-12-31 with an `UNTIL` and a notice. It is accepted
on 2026-12-04 and committed as `f25af07` (5 files) with documentation `aab515a`, so the NOW slot was
empty again. [KL39](#kl39-impl) then ran the final battery that slot was reserved for: every static,
unit, build, browser, HTTP and desktop gate came back green on `f19ba6b` — the single failure in the
repeat run is the known picker flake — and the deb it rebuilt has the same payload hash as KL38's. The
one gate whose input is not in the tree, the registry audit, reported four development-scope advisories
against package versions that have not changed since [KL05](#kl05)'s zero, and the gate answer after
that measurement was *"Fix nothing, open a task"*. It was accepted the same day, so the NOW slot was
empty again and AHEAD listed **1** proposed ID, [KL45](#kl45), which stays stopped. [KL46](#kl46-impl)
then took the two build-base decisions the user asked about on 2026-12-05: the digest moved out of the
Dockerfile into `docker-compose.yml` — a placement [KL50](#kl50) reversed the same day by removing the
pins — and the production stage moved to `node:26-alpine`, so the same recipe that scans 51 rows on
Debian slim scans none. The base refresh it deferred became [KL47](#kl47).
KL46 was accepted later the same day, so the NOW slot was empty again with AHEAD listing **2**
proposed IDs, [KL45](#kl45) and [KL47](#kl47). On 2026-12-05 the user merged them into [KL48](#kl48) —
one tree, base first — because the base refresh changes the npm that would otherwise validate the
overrides; both IDs are superseded. KL48 then moved the pinned base to node 26.14.0, measured the
overrides through four cases to zero findings, proved the `tar` 8 override by building and driving the
deb on it, and was accepted the same day, so NOW was empty and AHEAD held **1** open task,
[KL49](#kl49), which took the one red gate KL48 left and diagnosed it on 2026-12-05 — the picker's
doubled value, the text it replaces and the export it refuses, all one race, measured on this tree and
on a pre-change baseline rather than assumed. Its decision gate was answered the same day — *"I approve
A now, C filed from this evidence, B left for its own approved product task, D refused"* — so
`e2e/app.e2e.spec.ts` now waits out a pending picker rewrite before it types, the twelve wall-clock
cases came out 5 of 5 isolated runs green against 3 of 5 red, and [KL49](#kl49) was accepted the same day
on *"I accept KL49, please commit and push"*, so NOW is empty again while [KL51](#kl51), the wrapper-side
remedy, is the **1** task AHEAD holds.

**Status:** living record of accepted, deferred and upstream-owned limitations, with an approved
remediation plan in [section (n)](#remediation-plan). KL01 and KL03's assessment are complete and
accepted. The separately approved KL03-L1 config repair is verified, accepted and complete;
its original six-diagnostic inventory is retained as history. The separately approved
[KL03-L1-D1 read-only assessment](#kl03-l1-d1-assessment) is verified, accepted and complete.
[KL03-L1-D1-I1](#kl03-l1-d1-i1) is verified, accepted and committed for About/NotFound in `c77b853`.
[KL03-L1-D1-I2](#kl03-l1-d1-i2) is verified and accepted for Legal.
[KL03-L1-D1-I3](#kl03-l1-d1-i3) is verified and accepted for Settings.
[KL06](#kl06) realistic positive export coverage is verified and accepted.
[KL03-L1-D1-I4](#kl03-l1-d1-i4) is verified, accepted and complete for Creator.
[KL03-L1-D1-I5](#kl03-l1-d1-i5) is verified, accepted and complete for the App shell.
[The UI5 picker migration](#ui5-picker-impl) is verified, reviewed, accepted and committed as `137d86f`.
[KL20](#kl20-impl), [KL21](#kl21-impl) and [KL22](#kl22-impl) are ACCEPTED and committed together as
`76be4a6`; implementation and all scoped Docker gates are complete. The user explicitly authorized
pushing their combined current state. [KL23](#kl23) was then authorized separately, accepted on
2026-12-02 and committed as `4158ed2`. [KL24](#kl24-impl) followed the same day, accepted and
committed as `e8485b5`. [KL25](#kl25-impl) followed the same day, accepted and committed as `4275813`.
[KL26](#kl26-impl) is accepted on 2026-12-02 and committed as `e874497` (5 files, no push).
[KL28](#kl28-impl) is then accepted on 2026-12-02 and committed as `5534a82` (19 files, no push).
[KL29](#kl29-impl) is authorized on 2026-12-03, accepted and committed as `c5c7a0d` (4 files, no push);
[KL30](#kl30-impl) is authorized the same day, its gate was answered *retain UI5*, and it is accepted
and committed as `be080e3` (1 file, no push); [KL32](#kl32-impl) is authorized, its gate was answered
*inline card, focus field*, and it is accepted and committed as `38a8d3e` (4 files, no push);
[KL33](#kl33-impl) is authorized, its gates were answered *capability bridge* and *inline export
card*, and it is accepted and committed on 2026-12-04 as `5a20ea8` (19 files, no push).
Every push stayed deferred until KL44's acceptance, so the whole product batch
shipped in one push; each task keeps its own acceptance and commit, and no successor task is otherwise
authorized. [KL34](#kl34-impl) was accepted
and committed on 2026-12-04 as `39c9f5d`; [KL43](#kl43-impl) the same day as `84602ff`; [KL42](#kl42)
was declined rather than accepted, so it contributes no commit; and [KL35](#kl35-impl) is the task the
hold names — accepting it discharges the hold, while the push itself still needs its own instruction.
[KL41](#kl41-impl) and [its one follow-up](#kl35-forms) were accepted together after it, on
2026-12-04, as `23cb868` (10 files) and `045cb8f` (1 file). [KL36](#kl36-impl) was accepted the same
day and committed as `b0f8260` (5 files), with its record and the [testing-guide section](TESTING_GUIDE.md#kl36-verification)
in the documentation commit that follows. [KL37](#kl37-defer) was opened and deferred the same day,
with a written trigger and the artifact and signing answers recorded as intent; it changes this record
and nothing else. Pushing remained a separate instruction until 2026-12-04, when
[KL44](#kl44-impl) was accepted as `f25af07` with documentation `aab515a` and the same instruction
pushed the batch through it — the nine commits from KL36's `b0f8260` — to `dev-v2`, which closes the
hold KL35 discharged.
[KL07](#kl07) is verified, accepted and complete as a read-only audit.
[KL08](#kl08) is verified, accepted and complete as a decision-only date/recurrence contract task.
[KL09-A1](#kl09-a1) is verified, accepted and committed as a read-only export-feasibility assessment.
[KL09-B1](#kl09-b1) and [KL11-A1](#kl11-a1) are accepted. KL11's production encoding and
VTIMEZONE source were blocked under the retained named-zone direction; the source study then selected
runtime ICU, and the encoding was accepted and committed on 2026-11-27 as `911711b`. Its COUNT/gap
corrections were then applied and committed the same day ([record](#kl11-corrections)), so KL11 is DONE;
only the dormant detached-exception item remains, with no code path to attach to.
[KL09-B2](#kl09-b2) is accepted as a standalone complete finite occurrence/collision plan.
[KL10-B1](#kl10-b1) is verified and accepted. It wires that plan boundary into the creator
preflight/public generator and into the recurrence, all-day and time-zone forms. Acceptance endorses the
recorded follow-up order only; the host-local wall-clock serialization gate and the blocked named-zone
encoding/source each still need their own approval, and no Git checkpoint is authorized.
[KL10-B2](#kl10-b2) is verified and accepted: it repairs that follow-up's host-local wall-clock
serialization on the three-host matrix. The host-local collision/EXDATE **day** policy and the blocked
named-zone encoding/source still need their own approval, and no Git checkpoint is authorized.
[The KL09/KL10 collision-contract gate](#kl09-kl10-gate) was opened and decided on 2026-11-27: the
catalogue was measured host-invariant and country-anchored, the detector re-reads it with the exporting
host's clock, and the two contract questions (the returned collision value and the 2032 oracle) are answered.
Its decision is recorded: collisions become **true instants** in the event zone, the 2032 oracle keeps its
15 exact zone instants, and a non-existent wall time shifts forward.
[KL09](#kl09) then implemented that contract under "Please implement KL09 under this contract": the
collision engine now works in wall/zone space, and the full suite is **308 passed/308 (22 files) on UTC,
Europe/Berlin and America/Los_Angeles**, so the previously independent 2032 holiday failure is green on
every host and this is the first green full suite. The review requested with the acceptance found four
defects; [KL09-R1](#kl09-r1) repaired them, and the task is **accepted** for the repaired state. The
accepted chain — KL09-B1/B2, KL10-B1/B2, KL09 and KL09-R1 — was then committed on 2026-11-27 as one
30-file checkpoint under "Please commit the KL09/KL09-R1 change set", snapshot-verified as phase `c1`;
no push.
[KL10](#kl10) then audited its own eight exit items against that shipped tree, repaired the RFC 5545
§3.3.10 defect the audit surfaced — an all-day `UNTIL` written as a midnight DATE-TIME instead of a DATE —
and added six guards; it is **accepted**, and its two client files plus this text were committed on
2026-11-27 as a three-file checkpoint, snapshot-verified as phase `c1`, no push.
[KL11](#kl11)'s production encoding followed on 2026-11-27 — a span-scoped ICU VTIMEZONE plus a
resolve-back guard ([record](#kl11-impl)) — and is **accepted**; its five files were committed the same
day as `911711b`, snapshot-verified as phase `c2`, no push. Its COUNT/gap correction followed the same
day ([record](#kl11-corrections)) with every emitted byte unchanged; only the detached-exception item
stays dormant, because no code path writes a `RECURRENCE-ID`.
[KL13](#kl13)'s security-only half was then assessed on 2026-11-27 ([record](#kl13-security)): the three
holiday findings' advisory is withdrawn, the audited lock is byte-identical to the shipped lock, and the
recommendation is to retain the chain unchanged. It was **accepted** and committed the same day as
`d75188a`, and no package, manifest or lock was changed.
[KL13](#kl13)'s backend half was then measured rather than changed ([record](#kl13-backend)): the chain is
58.49% of the initial raw payload and 46.03% of its transfer size, a replacement cannot be resolved or
compared offline, and retention with the payload argument handed to [KL16](#kl16) was recommended. The
user selected **(A) retain** on 2026-11-27 and the three successors were worked as one batch:
[KL14](#kl14-remedy) closed with no remedy to apply, [KL15](#kl15-impl) collapsed three construction
sites and seven duplicated type aliases into one owner and one module and made `initializeCalendar()`
private again, and [KL16](#kl16-impl) moved the 1.44 MB catalogue into a lazy chunk behind a route
guard — initial transfer **403.59 kB → 218.68 kB** — with the suite at **345/345** on UTC, Europe/Berlin
and America/Los_Angeles and all 13 gates green in phase `p8`.
[KL05](#kl05) was opened next and reported **blocked on provisioning** ([record](#kl05-provision)): the
retained image has no network and its npm cache holds only the installed versions, so the candidate pair
could not be resolved, installed or audited offline. One authorized registry window then installed the
candidate into a throwaway image, `duely-kl05-candidate:20261127`, where the full audit falls from 14
moderate to 6, production stays at 0, and the accepted lint baseline is reproduced exactly. The pair was
approved and [applied](#kl05-impl) the same day: `eslint` 10.15.0 and `typescript-eslint` 8.73.0, eight
findings closed, all 13 gates green in phase `p2`. The packager half then closed the last six with two
scoped overrides ([record](#kl05-packager)): the full audit is now **0**, production 0, and a deb built
from the overridden tree is payload-identical to one built from the unmodified tree and launches on
`app://duely`. All fifteen baseline moderate rows are accounted for.
The RFC archive is under `docs/rfc/`.
All 11 App tests pass under original Eager and final OnPush; all 14 accepted Creator tests also pass.
Last measured lint is 0 errors/7 unchanged warnings — the same deprecation identities the register already
recorded (4× `RouterTestingModule`, `provideAnimationsAsync`, 2× `saveAs`), and two consecutive gate runs
diff clean.
The accepted I2/I3/KL06/I4/I5 changes and
KL07/KL08 records are included in the separately authorized all-current-changes checkpoint below.
Nothing was pushed. No lint-policy change is selected. The KL05 dependency remedies are applied and
committed; other remediation tasks and any further dependency or Git steps remain separately gated and
unapproved.
[KL39](#kl39-impl) ran the final battery on 2026-12-04 and is accepted. It changed
no source, manifest, lock, workflow or packaging input; its only finding is a new measurement of an old
tree, and it is recorded rather than repaired: four development-scope advisories now name versions that
KL05's own overrides hold, `npm audit fix` was measured to make the count worse, and the remedy is
[proposed](#kl45) rather than applied and stays stopped. The production scope is still zero.
[KL46](#kl46-impl) changes the one thing [KL04](#kl04-impl) had decided the other way: the base is now a
build argument that names a tag, and since [KL50](#kl50) no digest lives in the tree at all; the
production runtime is Alpine rather than Debian slim, measured at zero scan rows in the shipped shape
against 51. The build and development stages stay where KL04 put them, and nothing about the served bundle
changed — the 47-file `dist/server` tree hashes identically on both bases. It is accepted on 2026-12-05,
so the NOW slot is empty again.
[KL48](#kl48-impl) then finished what [KL47](#kl47) deferred and [KL45](#kl45) proposed: the pinned builder
and development base moved to node 26.14.0 with npm 11.21.3, the four development advisories were measured
through four override cases to zero findings in both scopes, and the `tar` 8 override was proved by
building, installing and driving the deb on it — the payload hash is KL38's. It changed no source, test
or workflow, its production image still scans empty, and the browser gate's UI5 clock flake is measured
at 3 of 5 runs against 2 of 5 on a baseline image, recorded rather than normalized.
[KL50](#kl50) then removed the pins themselves on the instruction that had kept them out of the
`Dockerfile`: the four digests left `docker-compose.yml`, the `Dockerfile`'s tag defaults became the
bases, and the three targets rebuilt with identical layers while the tags still resolved to the very
digests the file had pinned. It is accepted and pushed the same day, so the NOW slot is empty again.
**Branch:** `dev-v2`. **Authored:** 2026-11-09 by Phase 13 (task #38), the closing phase of the
Bootstrap-to-Material migration.

This file is the durable home for everything the migration deliberately did **not** fix. It was
created when `docs/2026_MIGRATION_BACKLOG.md` was retired, then expanded on 2026-11-09 when the
completed execution plan, Material migration reference, local working-state handoff and migration
task board were consolidated and retired. Unresolved work and items closed *by decision rather than
by repair* remain here. Tracked implementation history stays in Git; the retired local handoff and
task board were git-excluded, so their full session records are not recoverable from Git.
Current developer guidance is in `README.md`, setup/build guidance in `INSTALL.md`, and recorded
verification results in `docs/TESTING_GUIDE.md` §4.

**Every entry states four things:** WHAT the limitation is · WHY it is accepted · WHAT the risk is ·
WHAT WOULD CHANGE THE DECISION.

Sections **(a)–(g)** are the prescribed spine. Sections **(h)–(m)** carry (h) architectural deferrals,
(i) accepted UI defects and user-gated follow-ups, (j) the i18n backlog from the deleted
`docs/TODO-untranslated-strings.md`, (k) remaining visual and functional verification gaps,
(l) the deferred macOS packaging acceptance that moved here from the retired upgrade board, and
(m) what the 2026-11-11 dependency cycle deliberately left held. Section **(n)** owns the
2026-11-11 remediation plan, its task blocks, decision gates, dependencies and issue-coverage ledger.
The plan/reference retirement additions were checked against source at `f527f26`; the local handoff
was reviewed against source at `889b3e5`. The complete 6,276-line local task board was reviewed at
`74a271d`, including its terminal Phase 13 closure and later corrections to earlier OPEN records.
Both migration cycles are complete. The dependency cycle that repaired most of (a), (b.11), (d.4),
(j.2) and (k.2) ran from P0 to R2 and closed on 2026-11-11; its task board
(`docs/TODO_UPGRADES.md`) was retired with it, its measured gate results are in
`docs/TESTING_GUIDE.md` §4, and what it deliberately did not settle is recorded in (m).
The remediation tasks in [section (n)](#remediation-plan) are tracked **here only**, as explicitly
requested by the user; they are not duplicated in `docs/AI_TASKBOARD.md`. That board remains the
existing home for unrelated future work. Accepted and unrelated deferred work remains here.
Those earlier documentation reviews and the remediation-plan publication used existing records;
they did not execute tasks, rerun gates or authorize Git operations. The subsequent individual KL01
approval and its fresh Docker baseline are recorded [below](#kl01-evidence). That reconciliation
supersedes old live-sounding counts, locations and blockers without erasing their historical
provenance. No application/dependency change or successor execution follows from KL01.

> **Line-number note.** Original closure citations were re-verified at `1f6fd97`; subsequent
> consolidations have their own source checkpoints above. Line numbers can drift. The preserved
> Phase 13 verification snapshot is in `docs/TESTING_GUIDE.md` §4, not a live migration task board.

---

## (a) TEST-AND-DATE WORK — REPAIRED OR CLOSED BY THE 2026-11-11 CYCLE

The migration's locked decisions 3 and 9 barred test work and modernisation within that completed
cycle. The separately authorized dependency cycle allowed both, and executed them: A3 replaced the
`saveAs` seam, P1C/P1F/P1E/P1W added the regression guards, D1 repaired the export and ordinal
defects, and D2 converted the date library and repaired the form/UNTIL defects. What remains in this
section is (a.2)'s retained time policy, (a.3)'s coverage decision, and the two untouched refactors
(a.9) and (a.10).

The recorded migration-closure baseline was **24 failed / 49 passed (73 total)**, failing-name md5
`172d78996b50c84e38211b529d76ab0b`. The later dependency-closure target was
**2 failed / 131 passed (133)** with exactly two accepted names (see (m)); those historical gates are
in `docs/TESTING_GUIDE.md` §4. The separately approved [KL06 result](#kl06-evidence) supersedes that
failure inventory at KL06 closure: **1 failed / 154 passed (155)**, only the unchanged 2032 holiday oracle.
The separately approved [I4 result](#kl03-l1-d1-i4) extends coverage to **1 failed / 163 passed (164)**
with that exact independent failing name unchanged.

### (a.1) `saveAs` test seam — REPAIRED by A3 (2026-11-10)

Remediation: [KL06](#kl06), [KL21](#kl21), [KL31](#kl31); preserve repaired history in [KL01](#kl01).

The three storage specs now pass under Vitest 4 without a production seam, and an isolated negative
control still kills them, so the pass is not a declared or inert mock. No injectable `saveAs` boundary
was added, so the no-argument storage factory is unchanged. Assertions cover the call, filename, MIME
type and content; see the A3 record in `docs/TESTING_GUIDE.md` §4.

### (a.2) Collision assertion loops — repaired by P1C; the 2032 oracle stays red by policy

Remediation: [KL08](#kl08) contract decision, then [KL09](#kl09); loop repair remains historical.

Both loops now assert cardinality and every indexed date and reason, and the preserved 15-date
Niedersachsen/Augsburg 2032 union is checked entry by entry. Repairing the loops exposed what the old
index-0 loop hid: the holiday test compares raw country-midnight instants while `RecurrencePattern`
copies the event's **host-local** time of day onto the holiday Dates. That time policy was
deliberately retained (D1 and D2 changed neither the collision nor the holiday policy), so this one
test remains red; it was one of the two accepted failing names at (m)'s dependency closure and is
KL06's sole remaining failure. Making it green is a contract decision, not a test fix; the fixtures
must not be rewritten to match the policy.

### (a.3) `creator.component.spec` `saveText` — decided option C (backlog §1(d))

Remediation: [KL06](#kl06), [KL07](#kl07). The separately approved KL06 implementation now supplies
realistic positive coverage instead of deletion under option C; its result is accepted.

**KL06 superseding result — 2026-11-20:** the existing positive test passes after real rendered inputs
produce form/model validity and spies observe Creator's component-local service. The invalid test
is retained and strengthened, and a rendered maxlength invalid case is added. All five Creator tests
pass; generation, saving, download, invalid-return and real event-emission controls fail as intended.
No test-side all-true validity assignment, production revalidation or date/form/export change was used.
The KL06 full-unit inventory was 1 failed/154 passed/155 total; I4's superseding result is
1 failed/163 passed/164 total with the same independent holiday oracle red. See
[KL06 measured results and evidence](#kl06-evidence) and [I4](#kl03-l1-d1-i4). The dated option-C history below is preserved;
it no longer describes current positive coverage or authorizes deletion.

**KL01 factual correction (pre-KL06 spec):** that spec imported the appointment-form components but did
not settle/render the asynchronously seeded form and drive validation after changing only the model
summary, so the old "never instantiates" wording is too absolute. The AppointmentsService provided
by CreatorComponent was also separate from the TestBed service targeted by `getICalString`'s spy.
The test remained red at KL01; KL06 repairs these test-boundary defects without changing production.

- **WHAT.** A genuine stale expectation, never green in this repo's history: "expected `saveText` to
  have been called at least once". `generateAndSaveICAL()` early-returns because `appointment.valid`
  is `[false, true, true, true]`, and `valid[0]` is only recomputed by
  `AppointmentFormComponent.endValidation()` on form `valueChanges` — a component this spec never
  instantiates; setting `summary = 'test'` on the model alone cannot flip it. The `937a920`
  conversion to `async it()` + `await` exposed it (previously it passed vacuously in a
  fire-and-forget `.then()`).
- **WHY ACCEPTED.** **User decision 2026-09-12: option C — accept reduced coverage.** Drop the
  positive test and keep the passing negative test; the app code is NOT reworked. Implementation is
  deliberately **deferred to a user-initiated general test-coverage review**; until then the test
  stays LOUD/RED and no phase may silently fix, drop or skip it.
- **RISK.** The happy-path ICS-generation flow has no positive unit coverage.
- **WHAT WOULD CHANGE THE DECISION.** The coverage review. Rejected alternatives on record:
  **A** — test-side `valid = [true, true, true, true]` one-liner (keeps happy-path coverage; may
  resurface in the review); **B** — app-side model re-validation in `generateAndSaveICAL`
  (a Phase 3.x-class behavioural rework, barred by decision 9).
- **STATUS 2026-11-11.** The dependency cycle did not change this decision, so the test is one of the
  two accepted failing names in (m).

### (a.4) Mixed `untilDate` representations — REPAIRED by D2 (2026-11-10)

Remediation: [KL08](#kl08), [KL10](#kl10) for unresolved semantics; representation repair is retained.

`untilDate` now crosses one explicit date-only boundary instead of mixing a `YYYY-MM-DD` seed, a
local-midnight picker Date and a Moment computation value, and the default 100-year value is emitted
as the date-only `2126-11-10`. P1F's characterization guards the first reveal, reopening and exported
values.

Two boundary semantics remain **characterized rather than resolved**. The exported rule keeps the
selected day's **midnight** cutoff (`UNTIL=20320210T000000`), so a 09:00 occurrence on that last day is
excluded, and a supplied all-day boundary is passed through as an exclusive DTEND per RFC 5545. The
guard is deliberately named "not an invented end-of-day policy": inclusive last-day or whole-day
semantics would be a product decision no task has taken.

### (a.5) Reverse-date start-time anomaly — REPAIRED by D2 (2026-11-10)

Remediation: [KL01](#kl01) preserves the repair; [KL10](#kl10)/[KL12](#kl12) retain regression guards.

The reverse-end-date branch now re-reads the start after the same-month day correction, so the
22:00 → 23:00 model shift is gone. P1F's guard ("moving the end date backward must retain an already
valid 22:00 start") passes in UTC and in Europe/Berlin.

### (a.6) Nineteen appointments-service failures — REPAIRED by D1 (2026-11-10)

Remediation: [KL01](#kl01) preserves history; [KL06](#kl06)/[KL39](#kl39) retain public-export guards.

All nineteen historical failures left the red set with `ical-generator` 11.1.3: the `'floating'`
sentinel maps onto the library flag instead of a literal `TZID=floating`, ordinals are emitted as
`BYDAY` + `BYSETPOS` (v11 rejects the `2WE` prefix at runtime), alarms use
`repeat: {times, interval}`, and an empty exclusion set emits no `EXDATE`. 48 baseline failures were
repaired with none added. The package bump alone would not have done it: the boundary and ordinal
repairs are application changes, and P1E's public-flow guards prove them.

### (a.7) Serialized dates at the collision boundary — REPAIRED by D1 (2026-11-10)

Remediation: [KL01](#kl01) preserves the adapter repair; [KL09](#kl09) guards the evolving boundary.

`appointments.service.ts` no longer casts `ev.toJSON()` to Date-valued `EventCollisionData`; the
values pass through a typed `toCollisionData()` adapter, so recurrence code receives Dates and
`eventData.start.getHours is not a function` is gone. P1E's exclusion, holiday and COUNT guards cover
that boundary.

### (a.8) UNTIL picker hydration — REPAIRED by D2 (2026-11-10)

Remediation: [KL01](#kl01) preserves history; [KL10](#kl10)/[KL12](#kl12) retain hydration guards.

The recurrence settings hydrate the saved UNTIL through `pickerDayFromWallValue`, so first reveal and
reopening show the saved calendar day (April 3, 2032 in the guard) without a timezone shift, and the
explicit OnPush notification is retained.

### (a.9) Load-bearing reactive-form / `ngModel` dual bindings

Remediation: [KL12](#kl12); optional reactivity choices [KL35](#kl35).

**KL01 current classification:** synchronization remains load-bearing. Six shell/page components
use `ChangeDetectionStrategy.Eager`; the four creator-family forms still use OnPush and the app
explicitly provides zone-based change detection. Current parent-driven recurrence updates/marks
are at `appointment-form.component.ts:185–186,226–227`; UNTIL model/control updates at `:218–219`;
`ngAfterViewChecked()` calls `updateRepeatsBy()` at `recurring-settings.component.ts:168–169`.
These locations supersede the older citations below; KL01 does not refactor notification ownership.

**KL12 current classification (2026-11-27):** REPAIRED. All 35 `[(ngModel)]` mirrors are gone from
the four creator-family templates and none of the four components imports `FormsModule`
([record](#kl12-impl)). The reactive control is now the single source for an edit: one projection on
`valueChanges` writes the model the export reads before validity is republished, and each form
hydrates its controls from the model when it is created or rebuilt, because the creator destroys the
form when a card collapses. Validation stayed on the controls, `untilDate` and the exclusion dates
kept their own wall-clock converters, no signal/DI/zoneless migration was made, and `markForCheck()`
was not moved into `updateRepeatsBy()` — so the UNTIL path no longer needs `NgModel._updateValue()`
to notify the view, and the view-checked hook still only recomputes label strings.

- **WHAT.** The creator-family forms still combine `formControlName` and `[(ngModel)]` across
  advanced, alarm, appointment and recurrence settings. For example,
  `client/app/creator/appointment-form/appointment-form.component.html:6` binds the summary through
  both mechanisms. This synchronization keeps the `Appointment` model used for ICS generation in
  step with form edits. The retired plan's historical "53 bindings" is not a current inventory.
  The recorded UNTIL update at `appointment-form.component.ts:227` also relies on the paired
  `ngModel` binding's `NgModel._updateValue()` calling `markForCheck()` under OnPush;
  `FormControlName` supplies no such notification. The Phase 11 review corrected that attribution
  in `c24818c` after inspecting Angular 20.3.18. Parent-driven `updateRepeatsBy()` calls at
  `appointment-form.component.ts:188-189,234-235` explicitly mark the recurrence view afterward.
  Keep that notification outside `updateRepeatsBy()`: `recurring-settings.component.ts:155-156`
  also calls it from `ngAfterViewChecked()`, so an unconditional mark inside it would repeatedly
  dirty the view during change detection. This placement safeguard survives the retired task board.
- **WHY ACCEPTED.** Consolidating into explicit model/form synchronization is a separate behavioural
  refactor, not a mechanical Material migration. The UNTIL issue in (a.8) is one symptom, not the
  whole scope. The Phase 13 browser pass recorded the Angular dual-binding deprecation warning.
- **RISK.** Deprecated binding behaviour and divergent model/form state if the bindings are removed
  without replacing their synchronization; removing the implicit OnPush notification can also leave
  imperative updates visually stale. A view-only check can miss broken exported values.
- **WHAT WOULD CHANGE THE DECISION.** A dedicated refactor supplying explicit change-detection
  notification and regression coverage for model values, form validation, imperative date updates,
  alarms, recurrence settings and generated ICS.

### (a.10) `initializeCalendar()` remains public solely for a test spy (deviation D5)

Remediation: [KL07](#kl07), [KL15](#kl15) for public-behavior testing and method privacy.

**KL01 current classification:** the public implementation detail remains at
`appointments.service.ts:100`, with its spy at `appointments.service.spec.ts:435`. The consuming
spec now passes; the old "deferred-red consuming test" rationale is historical. Privacy still
requires separately approved public-behavior coverage, not a cast or an unverified modifier edit.

**KL15 current classification (2026-11-27):** CLOSED. The one remaining spy was rewritten first —
through `StorageService` configuration and the public `getICalString()` path — and
`initializeCalendar()` is `private` again ([record](#kl15-impl)). The rewritten test observes the real
header and the emitted all-day event instead of a calendar injected by a spy, so the "public only for
a test spy" reason is gone. No cast and no modifier-only edit was used.

- **WHAT.** `client/app/creator/appointments.service.ts:63` exposes `initializeCalendar()` so
  `vi.spyOn(service, 'initializeCalendar')` type-checks in `appointments.service.spec.ts:157`.
  The planned Phase 6 private-method revert was explicitly deferred in commit `201f166`.
- **WHY ACCEPTED.** Restoring privacy now would break spec compilation without repairing the
  deferred-red consuming test; unsafe casts were rejected.
- **RISK.** An implementation detail remains in the public service API. There is no demonstrated
  runtime defect from its visibility.
- **WHAT WOULD CHANGE THE DECISION.** Rewrite the spec through storage configuration and the public
  `getICalString()` API during the test-and-date phase, then restore `private initializeCalendar()`.

---

## (b) ACCEPTED RISKS

### (b.1) Hardcoded calendar defaults + the sebbo.net PRODID leak

Remediation: [KL23](#kl23), decided, implemented and accepted 2026-12-02; committed as `4158ed2`.

**KL23 outcome:** the neutral defaults stay (`Duely`, `//Duely//EN`, `https://duely.example.org`),
Settings now requires a visible Name and Product ID, and the export boundary resolves a blank or
whitespace-only stored value to Duely's own identifiers. The optional URL is omitted when blank.
Already-stored values are deliberately not migrated, so a blob that still names the institution keeps
emitting it; the `sebbo.net` substitution is closed regardless. What remains here is the non-resolving
documentation URL and those un-migrated legacy values.

- **WHAT.** The defaults in `storage.service.ts` are `calendarName: 'Duely'`,
  `calendarProdId: '//Duely//EN'` and `calendarUrl: 'https://duely.example.org'`, consumed by
  `appointments.service.ts` (`name` / `prodId` / `url`). Both identifiers were
  de-institutionalised on 2026-12-01 — the PRODID from `//TU Braunschweig//Duely//EN`, the URL from
  `https://duely.tu-braunschweig.de` — **without migrating values already persisted**, so a settings
  object saved earlier keeps emitting the institution and host it stored. `example.org` is reserved
  for documentation (RFC 2606, RFC 6761 §6.5) and never resolves to a real service. Historically,
  **clearing the Product ID field** made `ical-generator` substitute its own default
  `PRODID:-//sebbo.net//ical-generator//EN` into the exported `.ics`; KL23 now guards that seam.
- **WHY ACCEPTED (historical).** User decision at the time: multi-hoster configurability is deferred.
  The three defaults were already user-overridable through the Settings form and named only this
  application and a non-resolving documentation address; existing installs kept their stored values
  rather than being rewritten in place. KL23 kept the defaults and the no-migration decision, and
  replaced the blank-value behaviour with validation plus an export guard.
- **RISK.** The calendar URL default does not resolve, so it is illustrative rather than a working
  link to the deployment, and an existing blob that still stores the institution keeps emitting it by
  explicit decision. A blank Product ID no longer leaks `sebbo.net`.
- **WHAT WOULD CHANGE THE DECISION.** A decision to derive the defaults from the deployment (its own
  origin, or a hoster-neutral value set at build time). The guard part of the former change condition
  is satisfied by KL23.

### (b.2) Icon-registration stderr warnings — historical TEST-HARNESS issue (decision D19)

Remediation: [KL21](#kl21-impl) meaningful real-provider coverage, not a production icon repair.

**KL21 current qualification (2026-12-01; accepted):** the approved real-provider harness
now verifies all eight registry/SVG paths and the shell/nested form icons. Full units report **0**
icon-retrieval messages on all three time zones; the registration-disabled negative control fails.
No stderr suppression or production icon change occurred. The counts and scope claims below are
historical checkpoints, not descriptions of the current TestBeds.

**KL01 current count:** 74 messages, matching R2's raw unit log. The 44/73 figures below remain
historical; `provideDuelyIcons()` is currently at `app.config.ts:72`. No providers or warnings were
changed to silence the capture.

- **WHAT.** `npm test` prints exactly **44** `Error retrieving icon duely:*` messages.
  `provideDuelyIcons()` runs from `app.config.ts:49`, which spec TestBeds never load, so each
  `<mat-icon svgIcon="duely:...">` render logs a lookup warning.
- **WHY ACCEPTED.** **Decision D19 SUPERSEDES the earlier decision 12.** This is a **test-harness
  artefact, NOT a user-facing defect.** In a real browser the count is **0**:
  `client/app/shared/icons/icon.provider.ts` registers every literal via
  `registry.addSvgIconLiteralInNamespace('duely', name, …)` inside a `provideAppInitializer`, so no
  icon HTTP request is ever made (verified during the Phase 5 browser pass: all 7 `mat-icon` elements
  on `/` contain a real `<svg>` child).
- **RISK.** None for users. The only risk is mis-reading the 44 as a production defect. It must
  **never** be documented as a user-facing limitation.
- **WHAT WOULD CHANGE THE DECISION.** No production repair is needed. The exact **44** count belongs
  to the historical migration baseline, not a permanent gate; A3 measured **73** once more specs
  executed and attributed the change to real renders, suppressing nothing. Adding icon providers
  solely to silence output is still not a repair.

### (b.3) CommonJS/AMD optimization-bailout specifiers — historical five, current three

**KL01 current classification:** current dependency/bundle limitation. The original five-specifier
WHAT/WHY and I2/A4 records below describe earlier trees, not the post-D2 application. Importing-file
attribution may vary; package identities, not a warning-row count, are the comparison boundary.

Remediation: [KL13](#kl13), [KL14](#kl14), [KL15](#kl15), [KL16](#kl16) for holiday architecture;
[KL31](#kl31) for FileSaver; [KL01](#kl01) reconciles historical specifier descriptions.

- **WHAT.** The production build reports CommonJS/AMD optimization bailouts for **five dependency
  specifiers**: `moment-timezone`, `moment`, `file-saver`, `deepmerge` (via `date-holidays-parser`
  `utils.js`) and `uuid-random` (via `node_modules/ical-generator/dist/index.js`, which Webpack never
  reported). The historical sixth, `jalaali-js`, left the list in D3/I2 because 2.0.1 ships an ES
  module. **Cite the dependencies, never a count.**
- **WHY ACCEPTED.** All five are upstream CJS packages with no ESM entry point; nothing in this
  repository can convert them. The esbuild message text is
  `▲ [WARNING] Module '<dep>' used by '<file>' is not ESM`.
- **RISK.** A slightly larger, less-tree-shaken bundle. No correctness impact.
- **WHAT WOULD CHANGE THE DECISION.** Upstream shipping ESM builds, or replacing the dependency.
  **The count is nondeterministic and must never be gated on:** the CLI dedups per specifier over a
  nondeterministic traversal order, and the *named* importing file varies run to run
  (`creator.component.ts` vs `settings.component.ts` for `moment-timezone`; `web-storage.service.ts`
  vs `electron-storage.service.ts` for `file-saver`). A single `ng build` reports 5; `build:prod`
  (two builds) reports 10.
- **MEASURED STATE.** I2 dropped `jalaali-js` and kept the other five. A4 (Angular 22.2.5 / build
  22.2.6) reports the same five specifiers in both production builds, unchanged, with zero budget
  warnings at a 2.40 MB initial total. `moment-timezone` is still one 0.6.6 copy, so the
  `caldate`/`Equinox` import sites recorded in (h.5) still surface under a single specifier.
- **D2 STATE (2026-11-10).** The production list is now **three** specifiers — `deepmerge`, `file-saver`
  and `moment-timezone` — because no application file imports `moment` any more, so its bailout
  disappears; the development build reports none. The client's own date library
  (`date-fns` 4.4.0 / `@date-fns/tz` 1.5.0) ships ESM, so it never appears here. `moment-timezone`
  remains solely because `date-holidays` → `date-holidays-parser` → `caldate` requires it; the count is
  still nondeterministic in the importing-file field and must not be gated.

### (b.4) Four retained unreachable environment files — DELETED by KL34 (2026-12-04)

Remediation: [KL33](#kl33) desktop design, delivered; [KL34](#kl34) deleted the four variants on
2026-12-04.

- **WHAT.** `client/environments/environment.electron.ts`, `environment.electron-prod.ts`,
  `environment.server.ts` and `environment.server-prod.ts` are unreachable dead code: only
  `environment.ts` (development) and `environment.prod.ts` (production `fileReplacements`) are ever
  compiled into a bundle.
- **WHY ACCEPTED.** **User decision 17** keeps the four variants. The esbuild
  `@angular/build:application` builder **does not emit** the "part of the TypeScript compilation but
  it's unused" diagnostic at all (measured **0 prod / 0 dev**; it was 5 prod / 6 dev under the retired
  Webpack builder), so there is **no warning count to cite** — the backlog's old "5 → 4" closure
  criterion is unreachable and was superseded by Phase 7.
- **RISK.** Cosmetic only: four files that no build reaches can drift from the two live ones. There
  are zero compiler warnings, so nothing is noisy.
- **WHAT WOULD CHANGE THE DECISION.** A user decision to delete the four variants (they would need to
  be proven unreachable by a zero-import grep, as `client/polyfills.ts` and `client/typings.d.ts`
  were in Phase 7).
- **RESOLVED 2026-12-04 BY [KL34](#kl34-impl).** The user chose *delete all four* at the gate. The
  proof is the one this entry asked for and more: a zero-import scan over `client`, `e2e`, `electron`
  and `scripts` found no binding site, and neither build metafile listed a variant among its **1,248**
  (development) or **1,251** (production) inputs — the only environments input in each was
  `client/environments/environment.ts`. `angular.json`'s single `fileReplacements` entry still points
  at `environment.prod.ts`. The four files are deleted, `client/environments/` holds exactly the two
  live files, and the three type-checks plus both production builds stayed green afterwards.
  `environment.prod.ts` now records the deletion instead of describing configurations that never
  existed.

### (b.5) The Express catch-all returns 200 for every unmatched path

Remediation: [KL40](#kl40-impl), delivered 2026-12-04 — a navigation-test fallback, real 404s and
verified notice retention.

- **WHAT.** Before KL40 the file ended at `server/app.ts:69-71` with an **unconditional**
  `app.use((req, res) => res.sendFile(...index.html))` — no `Accept` header test, no extension test.
  Against a running `node dist/server/app.js`, **every** unmatched path returns **200 with
  `index.html`**: `/definitely-not-here.txt` → 200 and even `/assets/does-not-exist.png` → 200, where
  the `@angular/build:dev-server` correctly returns 404 for the same missing asset. The fallback now
  sits at lines 121-127, behind `isNavigation()`.
- **WHY ACCEPTED.** Pre-existing behaviour, not introduced by the migration; deep links work in both
  servers (the Angular router renders `notFound` for unknown routes). Only genuine missing-asset
  detection differs, and nothing in the app fetches a bare asset URL expecting a 404.
- **RISK.** It defeats any production 404 assertion. A monitoring or SEO check that expects a real
  404 will be fooled. The recorded `/3rdpartylicenses.txt` probe returned `index.html`, not licence
  text: production `extractLicenses` writes the file at `static/3rdpartylicenses.txt`, one level above
  the served `static/browser/` root (recorded size 52,007 B). Packaging only `browser/` can omit
  notices. The current Docker image copies **all** of `dist/server`, including the licence file;
  no compliance violation is established by this review.
- **WHAT WOULD CHANGE THE DECISION.** Adding an `Accept`/extension test to the catch-all so genuine
  asset 404s pass through — a server behaviour change outside the migration's scope. A release must
  explicitly retain/distribute the parent-root licence artefact; changing its HTTP exposure is a
  separate packaging/server decision. Output paths are documented in `INSTALL.md`.

- **REPAIRED 2026-12-04 BY [KL40](#kl40-impl).** The gate answered the question this entry posed: a
  navigation is GET or HEAD, an Accept header that negotiates to `text/html`, a last path segment
  without a dot and nothing below `/assets`. Those receive `index.html` (200), so deep links and the
  client's not-found view keep working; every other unmatched request is `404 text/plain`. On the
  built production image **39/39** HTTP cases pass, against **23/39** on the unedited tree where the
  16 failures are exactly the former 200-index answers. What remains by decision, not by defect: an
  unknown extensionless route still answers 200 with the SPA, so a monitoring check that needs a real
  404 must probe a dotted path or `/assets/`; and the licence is **retained, not exposed** — the image
  carries `/app/LICENSE` and `/app/dist/server/static/3rdpartylicenses.txt`, the desktop app directory
  carries `LICENSE` and `static/3rdpartylicenses.txt`, and `/3rdpartylicenses.txt` is now a 404.

### (b.6) No tracked explicit browser-target policy

Remediation: [KL02](#kl02) targets/support policy and [KL36](#kl36-impl) actual coverage, delivered 2026-12-04.

- **WHAT.** The retired `postcss.config.js` contained the only explicit browser-target declaration:
  `['last 2 versions', '> 1%', 'not dead']`. There is no `.browserslistrc` on disk (the filename is
  ignored by `.gitignore`) and no `browserslist` key in `package.json`. The declaration was already
  inactive when the Angular esbuild builder replaced the Webpack CSS pipeline.
- **WHY ACCEPTED.** Deleting that inactive config did not change the recorded production CSS bytes.
  Restoring browser support intent would require a tracked configuration and a user policy decision,
  not a documentation-only migration closure.
- **RISK.** The repository does not state its supported-browser intent. Generic Browserslist defaults
  must not be presented as verified Angular build targets or as a tested support matrix.
- **WHAT WOULD CHANGE THE DECISION.** Agree supported browsers, add a tracked target configuration,
  and verify the builder's effective targets and application behaviour on those browsers.
- **KL02 RESOLUTION — 2026-11-30.** The policy is tracked in `package.json`
  (`"browserslist": ["baseline widely available on 2026-05-07"]`), the same set Angular 22.2.6
  substituted while none was declared, so the production build stayed byte-identical (31 files,
  2,748,695 B) and the resolved targets are unchanged. Verified support remains Chromium only, and
  Linux x64 is committed but unverified; [KL02](#kl02-impl) holds the matrix and the triggers.
  `.browserslistrc` stays gitignored on purpose, so the manifest remains the single source.

### (b.7) Invalid-input feedback was a native blocking alert

Remediation: resolved by [KL32](#kl32-impl) on 2026-12-03 — inline blocker with a focus hand-off.

- **WHAT (historical).** A refused Save called `alert(this.translate.instant('INVALID INPUTS'))` rather
  than rendering feedback in the page. The citation recorded here (line 70) drifted as the Creator
  grew; the call sat at line 82 before KL32 removed it, and `client/` now contains no `window.alert`.
- **WHY ACCEPTED (then).** The creator conversion (`0d53dfb`) deliberately retained native feedback;
  replacing it was not required for the structural migration.
- **RISK.** The alert blocked interaction and used browser/OS presentation rather than the app theme;
  no new validation defect was demonstrated. KL32 replaced it with the card shape the export blockers
  already use and moved focus to the first invalid control. What remains unmeasured is screen-reader
  behaviour, which stays [KL36](#kl36)'s, and the block is per Save attempt rather than live while
  typing.
- **WHAT WOULD CHANGE THE DECISION.** A user decision to switch to a transient snackbar; then add
  `MatSnackBar` with its politeness and dismissal contract, and rewrite the three browser cases. The
  recorded decision is still not to add one merely to close this finding.

### (b.8) Build-process robustness — KL22 verified, accepted

Remediation: [KL22](#kl22) termination/disposal contracts and diagnostics.

**KL22 current qualification (2026-12-01; accepted):** the approved graceful-then-force
lifecycle passes **39/39** process regressions, both real watch signals, six byte-identical one-shot
build variants and **37/37** production browser cases. Every owned context is attempted once; child
signals and cleanup failures are named. See [KL22's delivery](#kl22-impl). The original deferred
findings below are historical, not a description of the implemented source or its approval.

- **WHAT.** `scripts/build.mjs:397-402` awaits context disposal in an asynchronous signal handler
  without catching rejection (S1). Its Angular child-process close handler at `:247-253` records only
  the exit code, dropping the signal argument (S2); a signalled exit has a null code.
- **WHY ACCEPTED.** The Phase 6 review recorded both findings, but the user chose documentation fixes
  explicitly instead of build-script fixes. They remain deferred, not completed by that review.
- **RISK.** A rejected disposal can produce an unhandled rejection during watch shutdown. A signalled
  Angular exit still rejects the build, but its diagnostic loses the termination signal. Neither is
  evidence of a newly observed build failure or a false successful build.
- **WHAT WOULD CHANGE THE DECISION.** Explicit authorization for build-script changes, with Docker
  verification of watch shutdown, rejected disposal and signalled child termination.

### (b.9) The global Sass header still describes removed imports — CORRECTED by KL34 (2026-12-04)

Remediation: [KL34](#kl34) corrected the header on 2026-12-04.

- **WHAT.** `client/styles.scss:2-4` says `@use` must precede the legacy `@import`s below, although
  the three directives at `:5-7` are all `@use`. Phase 4 assigned this wording correction to Phase 13,
  but the current source still contains it.
- **WHY ACCEPTED.** Comment-only wording was excluded from the functional Sass conversion and was
  not repaired by closure. This review changes documentation, not source comments.
- **RISK.** Misleading guidance for a future stylesheet edit; no runtime or Sass compilation impact.
- **WHAT WOULD CHANGE THE DECISION.** A scoped comment correction retaining the actual module-order
  requirement without referring to nonexistent imports.
- **CORRECTED 2026-12-04 BY [KL34](#kl34-impl).** The header now names the two modules it loads
  (`_theme.scss`, `_layout.scss`), states the real rule — every `@use` at the top of the file, before
  any other rule — and says there are no `@import`s left to order against. The dead
  `date-input-polyfill { z-index: 100 !important; }` rule and the commented-out `html, body,
  #splashScreen` block went with it; the live `#splashScreen` rules and the element they style in
  `client/index.html` are retained.

### (b.10) Unused palette helper families — REMOVED by KL27 (2026-12-01)

Remediation: [KL34](#kl34) proved helper cleanup; live token/palette behavior is [KL27](#kl27-impl)'s.

- **WHAT.** `client/_palette.scss:26-88` retained eight bare-colour background classes and eight
  `.border-*` classes. Current `storage.getColor()` template interpolation constructs `.label-*`
  names, not these two families; `.label-*` definitions at `:90-120` remained actively used.
- **WHY ACCEPTED.** Phase 7 deliberately retained the helpers under a cleanup deferral until the
  final colour interpolation disappeared. That scope decision is not proof that unused background
  helpers are required by the live label bindings.
- **RISK.** Redundant emitted CSS and misleading helper names (`.border-*` sets background colour).
  Deleting the whole palette or live label family would break current appearance.
- **WHAT WOULD CHANGE THE DECISION.** A scoped cleanup proving each candidate has no static or
  dynamically generated consumers, preserving the accent map, live labels and actual swatches.
- **RESOLVED 2026-12-01.** That cleanup happened inside [KL27](#kl27-impl), because eight raw accent
  hexes could not answer what `on-primary` should be, so the palette had to become the accent map.
  The eight bare-colour classes and eight `.border-*` classes went with the hexes;
  `client/_palette.scss` is now `$accents`, `$text-tone` and the sixteen `.label-*` rules (eight
  accents × light/dark). All nine template uses are `label-{{storage.getColor()}}`; a grep of
  `client/**/*.html` finds no `.red`, `.border-*` or literal accent class, so no consumer was left
  behind. [KL34](#kl34) keeps only its other scopes.

### (b.11) Express runtime/type skew — REPAIRED by C1 (2026-11-10)

Remediation: [KL01](#kl01) preserves repaired history; [KL40](#kl40) retains server regression evidence.

Root and server runtime manifests and the root typings now agree: Express **5.3.0** in both, with
`@types/express` 5.0.6 and compression 1.8.2 unchanged. No `server/app.ts` edit was needed — the
accepted fallback and missing-asset policies are Express-5 compatible as written — and the 18-case
probe matrix (routes, deep links, absent assets, error responses, compression, licence artefact)
matched the pre-upgrade status, bytes and body hashes. The only differences are four `mime-types@3`
header spellings, e.g. `charset=UTF-8` → `utf-8`, `application/javascript` → `text/javascript` and
`image/x-icon` → `image/vnd.microsoft.icon`. The `proxy-addr` critical advisory left the tree with the
upgrade.

### (b.12) The lint presets now come from the `angular-eslint` umbrella package (recorded 2026-11-10 by A4)

**KL01 current classification:** supported configuration, not an outstanding ESLint-10 upgrade.
Root ESLint is already 10.14.0. The config header's ESLint-9 and `node10` descriptions and the
"future A5" wording below are historical; live Node-side configs use `node16`. No rule changes
or source-comment edits are included in KL01.

**KL03-L1 superseding execution — 2026-11-20:** the umbrella presets are arrays, not direct rule
maps. The [config-only repair](#kl03-l1) merges their entries and restores the intended tiers:
13 published Angular TypeScript rules (12 active after the retained prefer-inject exception) and
4 recommended template rules. Lint now exposes six existing Eager-strategy diagnostics; the older
0E/7W result and 12/3 comment counts do not describe current Angular coverage. The config-only repair
is accepted; the six diagnostics remain OPEN.

Remediation: [KL05](#kl05), [KL19](#kl19) coherent dependency/configuration compatibility;
[KL01](#kl01) checks historical ESLint-version wording.

- **WHAT.** In angular-eslint **22.6.0** the plugin packages
  (`@angular-eslint/eslint-plugin`, `-template`, `template-parser`) export **only** `{rules}`. The
  `configs.recommended` shape that v21 still carried is gone, so `eslint.config.js` raised
  `TypeError: Cannot read properties of undefined (reading 'recommended')` until it switched to
  `require('angular-eslint')` and read `configs.tsRecommended.rules` /
  `configs.templateRecommended.rules`. `angular-eslint` is therefore a new **direct devDependency**,
  pinned to the same 22.6.0 as the plugins.
- **WHY ACCEPTED.** The move is upstream-owned; the alternative is re-declaring the same rule lists by
  hand, which would silently drift from the published preset. Rule outcomes are unchanged: 0 errors
  and the same 7 `no-deprecated` warnings as I2.
- **RISK.** The lint config now has a fourth pinned package that must move in lockstep with the three
  plugins; a partial bump will fail at config load rather than at lint time, which is loud but abrupt.
- **WHAT WOULD CHANGE IT.** An angular-eslint release that restores presets on the plugin packages, or
  a future A5 (ESLint 10 + typescript-eslint) rewrite that builds its own flat config from the
  plugin's `rules`/`tsPlugin`/`templatePlugin` exports.

### (b.13) TypeScript 6 resolution conventions for the Node-side projects (recorded 2026-11-10 by A4)

Remediation: [KL05](#kl05), [KL19](#kl19); preserve supported resolution, not a rollback task.

- **WHAT.** TypeScript 6 removes the `node10` module resolver (`TS5107`) and deprecates `baseUrl`
  (`TS5101`). A4 aligned the three affected places instead of silencing the diagnostics:
  `server/tsconfig.json` and `electron/tsconfig.json` now use `"module": "node16"` /
  `"moduleResolution": "node16"` while keeping CommonJS output, the empty `baseUrl` in
  `client/tsconfig.spec.json` is deleted (nothing used it), and the E2E type gate passes
  `--ignoreConfig` when it compiles a bare file list next to a `tsconfig.json` (`TS5112`).
  **No `ignoreDeprecations`, `as any` or `@ts-ignore` was added.**
- **WHY ACCEPTED.** These are the compiler-supported migration paths for the removed/deprecated
  options; keeping the old resolver required a suppression that the task forbids, and staying on
  `node10` would silently break at TypeScript 7.
- **RISK.** `node16` resolution is stricter about self-referencing and `exports` maps than `node10`.
  Both Node-side projects build cleanly today, but a future import that relies on legacy resolution
  will fail at type-check time rather than at runtime (the louder, preferred failure).
- **WHAT WOULD CHANGE IT.** D4/E1 changing the server/Electron build tool or module format, or a
  TypeScript release that replaces `node16` with a `nodenext`-only story. Re-run the four `tsc`
  project gates plus the E2E file-list check whenever those configs move.

### (b.14) Vitest 5.1.0 mock hoisting false-positives on async arrows (recorded 2026-11-10 by A2)

Remediation: [KL21](#kl21) builder-path reproduction/conditional removal; [KL05](#kl05) runner maintenance.

**KL21 installed-runner hold (2026-12-01):** the actual Angular builder again rejects the correctly
top-level mock plus async-arrow probe (exit **1**); the function declaration passes (exit **0**).
The existing storage helpers and pinned runner remain unchanged; no workaround-removal claim is made.

- **WHAT.** `@vitest/mocker` now validates that `vi.mock` / `vi.hoisted` calls are registered at a
  module's top level and rejects the file at transform time with `Error: N calls in "<file>" were
  defined outside of the module's top level scope` when they are not. Under the Angular 22.2.6
  `@angular/build:unit-test` pipeline this validation **false-positives**: a module whose hoisted calls
  are correctly top-level is still rejected if the same module also declares an **async arrow function**
  (for example an `it('…', async () => …)` callback). Async **function declarations** and async
  **function expressions** pass, and removing the `async` keyword makes an arrow pass. A2 measured this
  with 21 probe variants before changing any product code; both `storage/*.service.spec.ts` files were
  affected because they combine `vi.mock('file-saver')` + `vi.hoisted` with async assertions.
- **WHY ACCEPTED.** The workaround keeps every assertion: the awaited body moved into a module-level
  `async function verifySavedFile(...)` and the `it` callback is synchronous and returns that promise.
  This is ordinary test code, not a suppression — no `as any`, no `@ts-ignore`, no reduced assertion.
  5.1.0 is the newest published 5.x at the time of the upgrade, so there is no patch release to wait
  for; staying on Vitest 4 was not an option because A2's task is the runner upgrade itself.
- **RISK.** Any future spec that registers `vi.mock`/`vi.hoisted` and uses an async arrow will fail at
  transform time with a misleading "outside the module's top level scope" message that points at the
  correct calls. The failure is loud (the whole file fails to load), never silent, so it cannot pass as
  green. A reader who trusts the message could waste time restructuring correctly-placed mocks.
- **WHAT WOULD CHANGE IT.** A Vitest release that fixes the scope analysis (check
  `@vitest/mocker`'s hoisting validation against a minimal async-arrow plus `vi.mock` reproduction, run
  through the Angular builder rather than a bare Vitest config, before removing the helper). If a future
  spec must use an async arrow, prefer an `async function` declaration for the awaited part; do not
  disable `vi.mock` hoisting or move mocks into the test body.

### (b.15) A series with no end is published through 2080-12-31, not forever (KL44, 2026-12-04)

Remediation: [KL44](#kl44-impl), delivered and accepted 2026-12-04 — a stated cutoff, a covering
table and a notice.

- **WHAT.** Until KL44 the export published a series with `ends: 'NEVER'` as an unbounded `RRULE`,
  while the `VTIMEZONE` it wrote described a window that `zone-table.ts`'s `seriesEnd()` closed at the
  event's own end — about five days. RFC 5545 §3.6.5 requires the time zone a recurring component names
  to describe **every** instance that component generates, so from the first daylight-saving change
  after that window the file disagreed with itself. Measured on a weekly Berlin series: **31 of 60**
  resolved starts disagreed with ICU from 2027-03-30, and **22 of 60** in `America/Santiago`.
- **WHY ACCEPTED.** Publishing an endless rule with a finite table is not a smaller limitation but a
  wrong file; refusing the series would have removed a feature the form offers. The user selected the
  third policy: publish a cutoff and cover it.
- **RISK.** A series that the user never ended now ends on 2080-12-31 in every consumer, and a series
  that is still running then stops. The cutoff is visible twice — `UNTIL` in the file and a translated
  notice in the creator — so it is a stated horizon, not the silent truncation decision **D14**
  forbids. A consumer that extends the rule past 2080 gets no table beyond it. Each published zone is
  larger: 548 lines / 10,187 B instead of 8 lines / 143 B, built in about 35 ms instead of 0.3 ms.
- **WHAT WOULD CHANGE THE DECISION.** A consumer contract that needs true unbounded rules (for example
  an import round trip that must preserve `COUNT`/`UNTIL` absence), a timezone-data source with
  published future rules that could be written instead of measured observances, or a user preference for
  a different horizon. D14's refusal stays for the case that needs computed corrections: an unbounded
  series with holiday or user-date exclusions is still blocked with `FINITE_END_REQUIRED`.

---

## (c) DECLINED MODERNISATION (locked decision 9)

Decision 9's declined-modernisation list is **closed and exhaustive**. Each item below was verified
as *not deprecated* or *not worth the churn*; none is a defect.

### (c.1) The class-based `CanActivate` guard

Remediation: [KL35](#kl35) evidence-based keep/change/defer reconsideration.

**KL35 decision 2026-12-04: RETAINED.** Both guard idioms now coexist in the tree — this class guard
and the functional `holidayCatalogueGuard` that [KL16](#kl16) added — and both are supported APIs, so
converting would buy consistency rather than correctness, for no measured size. Reopen only if a
future Angular major deprecates the interface.

- **WHAT.** `auto-redirect.guard.ts` uses a class-based `CanActivate` guard rather than a functional
  guard.
- **WHY ACCEPTED.** `CanActivate` is **NOT deprecated** — it carries no `@deprecated` tag at
  `node_modules/@angular/router/router_module.d.ts`. Functional guards are an alternative, not a
  replacement.
- **RISK.** None. **WHAT WOULD CHANGE IT.** A future Angular major actually deprecating the
  interface.

### (c.2) Redundant explicit `standalone: true` on all 10 components

Remediation: [KL35](#kl35); retaining harmless explicitness remains a valid decision.

**KL35 decision 2026-12-04: RETAINED, and the count corrected.** It is **11** of 11 components, not
ten: `ui5-date-picker.component.ts` joined the set with [KL30](#kl30-impl)'s retained picker and spells
the flag like every other component.

- **WHAT.** Every component still spells `standalone: true` even though it is the default in
  Angular 20.
- **WHY ACCEPTED.** Harmless and explicit; removing it is churn with no benefit.
- **RISK.** None. **WHAT WOULD CHANGE IT.** Nothing.

### (c.3) Zero signal usage across 42 non-spec client files

Remediation: [KL35](#kl35) optional reactivity choices; actual form state ownership [KL12](#kl12).

**KL35 decision 2026-12-04: DEFERRED, with a written trigger.** Measured: **0** signal APIs anywhere,
zone.js confined to the `polyfills` chunk at **35,876 B raw / 12,822 B gzip (6.0% of the 208,228 B
initial gzip)**, and `provideZoneChangeDetection()` in `app.config.ts` is deliberate — removing it
would change when plain promise callbacks repaint. Trigger: a task that needs fine-grained reactivity
or actually removes zone.js. Adoption is a behavioural rewrite and needs its own approval.

- **WHAT.** No Angular signals are used anywhere.
- **WHY ACCEPTED.** A signals migration is a large behavioural refactor, squarely barred by decision
  9.
- **RISK.** Missing out on finer-grained reactivity. **WHAT WOULD CHANGE IT.** A dedicated,
  user-authorised modernisation phase.

### (c.4) `storage.factory.ts:22,25` instantiating services with `new`

Remediation: [KL35](#kl35) optional DI reconsideration; actual desktop/save needs [KL33](#kl33).

**KL35 decision 2026-12-04: RETAINED.** Two sites, both constructing a service with no constructor
dependencies at the provider boundary that picks the implementation. Routing that through DI would add
indirection without removing a dependency.

- **WHAT.** The storage factory returns `new ElectronStorageService()` / `new WebStorageService()`
  rather than using DI.
- **WHY ACCEPTED.** Deliberate: the factory selects an implementation at the provider boundary, and
  both services have no-arg constructors.
- **RISK.** None functional. **WHAT WOULD CHANGE IT.** A DI refactor of the storage layer.

### (c.5) Two missed `import type` opportunities — RESOLVED by KL34 (2026-12-04)

Remediation: [KL34](#kl34) converted four whole-statement imports on 2026-12-04; broader
reconsideration stays [KL35](#kl35).

**KL35 decision 2026-12-04: RETAINED as KL34 left it.** Enabling
`@typescript-eslint/consistent-type-imports` reports **78** statements in application code (plus 28 in
specs), and **50 of the flagged identifiers are injection tokens**: the rule cannot tell a service used
only in a constructor parameter list from a data type, so its autofix rewrites the import to
`import type` and the AOT build then fails with `NG2003 — no suitable injection token`. That is
measured, not assumed; the control run is in [KL35's record](#kl35-impl). The genuinely safe remainder
is cosmetic while `verbatimModuleSyntax` stays off.

- **WHAT.** `appointment.ts:5` (`import { RecurringSettings }`) and `appointments.service.ts:18`
  (`import { AlarmData }`) import types without the `type` keyword.
- **WHY ACCEPTED.** Cosmetic; `verbatimModuleSyntax` is not enabled, so there is no runtime cost.
- **RISK.** None. **WHAT WOULD CHANGE IT.** A lint rule or a tidy-up pass.
- **RESOLVED 2026-12-04 BY [KL34](#kl34-impl).** Four whole-statement imports are now `import type`:
  the two this entry names (`appointment.ts:5-6` → `RecurringSettings` and `AlarmData`;
  `appointments.service.ts:15-16` → `Appointment` and `AlarmData`). The neighbouring statement in each
  file was the same defect as the reported one, so all four were converted together rather than half
  of a file. Nothing else about them changed, and `verbatimModuleSyntax` is still off; this is a
  declaration of intent, not a bundle change.

### (c.6) `@angular-eslint/prefer-inject` DECLINED and turned OFF

Remediation: [KL35](#kl35); no framework-wide DI rewrite is automatically authorized.

**KL35 decision 2026-12-04: RETAINED**, so the 2026-10-30 decision stands. A one-off scan with the
rule flipped to `error` finds **54** constructor-injected parameters across 15 classes: adopting it
would rewrite every component and service for **0 B** of bundle, and it is also the precondition for
the type-only imports that (c.5) shows to be an unsafe autofix.

- **WHAT.** The constructor-injection → `inject()` DI modernisation is not adopted; the rule is
  `off` in `eslint.config.js:244`.
- **WHY ACCEPTED.** **User decision 2026-10-30** (decision 9 extension). Declining it eliminated 34
  errors (baseline 607 → 573) without a rule-downgrade campaign on real violations.
- **RISK.** None. **WHAT WOULD CHANGE IT.** A user reversal of the decision.

### (c.7) `no-deprecated` advisories — historical seven, none remaining

Remediation: the two storage advisories are resolved by [KL31](#kl31-impl) on 2026-12-03; router tests
[KL21](#kl21), animations [KL20](#kl20), future API removals [KL19](#kl19). Warnings are tracked by
identity, not historical totals.

**KL20 current qualification (accepted 2026-12-01):** the unused
`provideAnimationsAsync()` path is removed. Lint now reports **0 errors / 6 warnings**: the four
`RouterTestingModule` and two storage `saveAs` advisories remain, without suppression or rule changes.
The seven-warning A4 inventory below is historical; see [KL20's delivery record](#kl20-impl).

**KL21 current qualification (2026-12-01; accepted):** four legacy router fixtures now use
supported providers, so fresh lint reports **0 errors / 2 warnings**: unchanged `saveAs` advisories
in Electron/web storage. KL21 explicitly authorizes those scoped legacy-fixture edits while retaining
all accepted rendered assertions. No rule, severity or storage behavior changes; autoBom remained KL31.
The preceding KL20 six-warning and following A4 seven-warning counts are historical checkpoints.

**KL31 current qualification (2026-12-03; accepted):** the two `saveAs` advisories
left with the dependency, so a fresh lint reports **0 errors / 0 warnings** — the first run with no
advisory at all. The zero is asserted by the task harness rather than reported as an absence, and the
replacement boundary is pinned by its own spec. See [KL31's delivery record](#kl31-impl).

- **WHAT.** `@typescript-eslint/no-deprecated` is severity `warn` and reports, measured on the A4 tree
  (Angular 22.2.5 / TypeScript 6.0.3), **7** advisories: `RouterTestingModule` ×4,
  `provideAnimationsAsync` (intent to remove in v23), and `saveAs` `autoBom` ×2. The eighth —
  the `ApplicationConfig` import path — is gone because the 22 migrations rewrote the import.
- **WHY ACCEPTED.** Warnings do not affect the lint exit code (`npm run lint` exits 0). Each is
  either a not-yet-removed API or a spec-side usage barred by decision 3.
- **RISK.** Advisory only — these APIs will need attention at a future Angular major.
- **WHAT WOULD CHANGE IT.** The Angular 23 phase (see (e)), or a spec waiver for
  `RouterTestingModule`.

### (c.8) The template-accessibility lint tier (11 rules) left DISABLED

**KL03-L1 current qualification:** the four published recommended template rules are now active;
the eleven accessibility rules remain excluded. The three-rule count below is historical, and no
accessibility compliance claim follows from the config repair.

Remediation: [KL28](#kl28), including approved standards and real interaction evidence.

- **WHAT.** `@angular-eslint/template/accessibility` (11 rules) is **not** enabled; template linting
  runs only the 3-rule `recommended` tier.
- **WHY ACCEPTED.** **User decision 2026-10-30.** Task #33's spec scoped template linting to the
  parser + recommended tier and never named accessibility; enabling an unscoped tier would have
  inflated the baseline Phase 10 inherited.
- **RISK.** **The 0 findings across the 11 templates must NEVER be cited as evidence of
  accessibility.** Template accessibility is effectively unlinted.
- **WHAT WOULD CHANGE IT.** A user decision to enable the tier — a one-line spread of
  `angularEslint.configs.templateAccessibility.rules` into the template block of `eslint.config.js`
  (angular-eslint 22 keeps the accessibility preset on the umbrella package, see (b.12); the v21
  form `ngTemplatePlugin.configs.accessibility.rules` no longer exists).

---

## (d) UPSTREAM-OWNED

### (d.1) Historical Moment retention — application replaced; upstream footprint remains

**KL01 current classification:** application replacement is repaired; the holiday backend still
carries Moment. The D2 paragraph's open moderate advisory is superseded by R2 in (d.6), not current.
The D2 and pre-D2 measurements below remain historical evidence.

Remediation: [KL13](#kl13), [KL14](#kl14) for the upstream footprint. App replacement is historical;
[KL01](#kl01) reconciles superseding addenda, including R2's repaired Moment advisory.

- **WHAT.** At `74a271d`, **15** client TypeScript files import Moment: 10 from `moment-timezone`
  and 5 from `moment` (12 non-spec files and 3 specs). Moment is officially in maintenance mode.
- **WHY ACCEPTED.** Replacement was excluded from the completed migration under decision 9. The
  separately authorized upgrade cycle first selected Luxon; the user then chose
  `date-fns` + `@date-fns/tz` instead and its D2 task implemented that — see the addendum below.
- **RISK.** Maintenance mode limits new feature development and leaves a large dependency footprint;
  it does not establish that timezone-data updates have stopped. No Europe/Berlin offset mismatch
  was found in the historical probes in (h.3), not an exhaustive correctness guarantee.
- **WHAT WOULD CHANGE IT.** The date-handling phase migrating to a maintained library.
- **D2 ADDENDUM (2026-11-10) — REPLACED, with a reviewed upstream remnant.** D2 converted the
  application to `date-fns` 4.4.0 + `@date-fns/tz` 1.5.0 (the user's decision, superseding the earlier
  Luxon wording) and removed `moment-timezone` from the root `dependencies`;
  the lock gained exactly `date-fns` and `@date-fns/tz` and lost no entry. No file under `client/`,
  `server/`, `electron/` or `e2e/` imports Moment any more (66 sources scanned, 0 imports; the 16
  remaining mentions are comments). `moment` 2.30.1 and `moment-timezone` 0.6.6 stay in the lock only
  through `date-holidays` 3.39.1 → `date-holidays-parser` 3.7.0 → `caldate` 2.1.0, which declares
  `"moment-timezone": "^0.6.6"`; the production build still reports `moment-timezone` via
  `caldate/src/CalDate.js`, so the moderate
  `moment` locale-path advisory stays open as an upstream-owned remnant. The Settings timezone list moved
  from `moment.tz.names()` (**597**) to `Intl.supportedValuesOf('timeZone')` (418 canonical + `UTC` =
  **419**, plus a saved alias when the stored value is one), and every persisted name still resolves.
  See (h.3)'s D2 addendum for the trimmed-build question.

### (d.2) Deprecated `boolean@3.2.0` in the lock tree (`rimraf@2.6.3` REMOVED)

Remediation: [KL05](#kl05) optional tooling; [KL17](#kl17) may alter Electron's chain.

**KL01 current classification:** optional-tooling constraint, not a runtime repair. The live direct
`rimraf` pin/resolution is 6.1.4; the 6.1.3 figure below is historical. KL01 did not reinstall or
restore pruned Windows nodes.

- **WHAT.** `boolean@3.2.0` (dev, optional; via `electron → @electron/get → global-agent`) is
  npm-deprecated and remains in `package-lock.json`. **Correction:** `rimraf@2.6.3` — which the
  backlog also listed — is **no longer present**: it sat inside the win32-only `electron-builder`
  optional subtree that Phase 2 pruned. The only `rimraf` in the tree today is **6.1.3**, a direct
  devDependency (`package.json` `clean` script), which is not deprecated.
- **WHY ACCEPTED.** `boolean` is a transitive optional dependency of the Electron toolchain with no
  direct upgrade path.
- **RISK.** A deprecation warning at install; no runtime surface (it is dev/optional).
- **WHAT WOULD CHANGE IT.** An upstream `global-agent`/`@electron/get` release that drops it. The
  closed dependency cycle did not touch it.

### (d.3) Deprecated animations package — retention depends on actual usage, not a mandatory peer

Remediation: [KL20](#kl20) actual provider/runtime contract and targeted acceptance.

**KL20 current qualification (accepted 2026-12-01):** installed Material/CDK `22.2.6`
uses its own CSS/reduced-motion path, not the legacy engine; UI5 `2.29.0` is independent. The approved
removal deletes the root provider and `@angular/animations 22.2.5` dependency/package entry, with no
replacement engine or control-animation rewrite. The final production artifact has **0** legacy
animation/provider inputs, and real controls pass the interaction checks in [the delivery record](#kl20-impl).
The retention rationale and blanket-overlay premise below describe A3/A4, not the current runtime.

- **WHAT.** `@angular/animations ^20.3.18` is npm-deprecated. The lockfile marks its
  `@angular/platform-browser@20.3.18` peer **optional**, correcting the former mandatory-peer claim.
  The app still supplies `provideAnimationsAsync()` (`client/app/app.config.ts:22,46`).
- **WHY ACCEPTED.** Removing an optional peer is not proof that the current animation/provider path
  works without it; retention must follow actual application and Material usage.
- **RISK.** A deprecation warning; premature removal can break the configured runtime path.
- **WHAT WOULD CHANGE IT.** Reviewing the selected versions' peer/API contract and exercising the
  Material controls before changing packages or providers. A3/A4 did exactly that and kept the package
  (see the addendum). Do not assume later majors automatically fold this API into the platform.
- **A4 ADDENDUM (2026-11-10).** A3/A4 answered the question the other way: the package is **retained**
  at `@angular/animations` **22.2.5** because `client/app/app.config.ts` still supplies
  `provideAnimationsAsync()` and the Material controls it drives are exercised by the E2E gates. npm
  marks it deprecated in v22, naming `animate.enter`/`animate.leave` as the successor; adopting that
  API would change animation behaviour across every Material overlay and is **not** part of A4. The
  dependency stays a direct pin until a task explicitly owns that migration.

### (d.4) Runtime engine alignment — RESOLVED by B0/A4/D4/E1 (2026-11-10)

Remediation: [KL02](#kl02), [KL17](#kl17), [KL19](#kl19) future support/runtime compatibility;
[KL01](#kl01) preserves repaired alignment and historical measurements.

All three manifests declare `node ^26.0.0` / `npm ^11.20.0`, which already satisfies Angular 22's
`^22.22.3 || ^24.15.0 || >=26.0.0`, so A4 needed no engine edit; `npm ci --engine-strict` accepts the
regenerated lock in both image stages on container Node 26.13.0. D4 aligned the root Node typings
(`@types/node` 26.6.6, both `types: ["node"]` gates 0), and E1 measured the two runtimes separately:
Electron 45.2.3 embeds Node 24.22.2 / Chromium 156.0.8078.80, which `engines` neither covers nor can
cover because the `electron` devDependency pins it, while the packaged main process needs only
`electron`, `fs`, `path` and `url` from that runtime. The Windows optional-node pruning was never
authorized and stays conditional.

### (d.5) The `date-holidays` low advisory has no upstream fix (recorded 2026-11-10 by D3)

Remediation: [KL03](#kl03) exposure assessment, [KL13](#kl13)/[KL14](#kl14) strategy/remedy.

**KL01 current classification:** the low `date-holidays`/parser/`deepmerge` finding remains in the
fresh audits. The old "only real remedy" upstream claim is not an architectural restriction:
KL13 may compare retention, replacement or a narrowly owned compatible patch, with parity and
maintenance evidence. No new remedy, override or residual-risk acceptance is approved in KL01.

**KL03 superseding observation — 2026-11-20:** GitHub withdrew
[`GHSA-gcqx-w48m-w2h4`](https://github.com/advisories/GHSA-gcqx-w48m-w2h4)
(`CVE-2026-93753`) on 2026-11-16 because it does not describe a security vulnerability.
The unchanged lock and a fresh production-only installation now audit at zero findings. This is an
advisory withdrawal, not a package repair, audit suppression or new risk waiver. A security-driven
holiday downgrade/patch/replacement is no longer recommended for this identity. The historical
three rows remain accounted for in [KL03's ledger](#kl03-evidence); unrelated backend/data/CJS
limitations and separately gated KL13/KL14 scopes are not automatically closed.

- **WHAT.** `npm audit` reports `date-holidays` (low) → `date-holidays-parser` (low) → `deepmerge` (low,
  `GHSA-gcqx-w48m-w2h4`, prototype poisoning in `mergeObject()`). Upgrading date-holidays 3.27.0 →
  3.39.1 leaves the chain intact: the full audit reads 48 → 48, and npm's only proposed "fix" is
  `date-holidays@1.8.4`, a semver-major **downgrade** that is not executable. The upgrade does clear an
  unrelated `js-yaml` high from the production scope (8 → 7), because date-holidays-parser 3.7.0 pins a
  non-affected nested `js-yaml@5.5.0`.
- **WHY ACCEPTED.** The merge operates on the package's own bundled rule data; Duely only passes
  country/state/region codes, a language and a year into `Holidays.init()`/`getHolidays()`, so no
  application-level object is merged.
- **RISK.** A future date-holidays release that updates `deepmerge` is the only real remedy; until then
  the low finding stays visible in every audit and must not be "fixed" by a downgrade or an override
  pinning deepmerge across unrelated consumers.
- **WHAT WOULD CHANGE THE DECISION.** An upstream date-holidays/parser release that moves off
  `deepmerge`, or independent evidence that untrusted data can reach the merge path.

### (d.6) Residual advisories, container findings and platform scope (recorded 2026-11-11 by E2)

Remediation: [KL03](#kl03), [KL04](#kl04), [KL05](#kl05), [KL17](#kl17) for npm/image/runtime risks;
[M1](#m1), [KL37](#kl37-defer), [KL38](#kl38-impl) platform scope. R2 repairs remain historical.

- **WHAT.** E2 reproduced the accepted tree from scratch and measured three separate surfaces.
  **Development tree:** `npm audit` reads `0 critical / 4 high / 17 moderate / 3 low = 24`, the same set
  I3 accepted; the four highs are transitive tool findings — `browserslist` (two unbounded-stats
  advisories), `fast-uri` (authority/path parsing), `immutable` (hash-collision DoS) and `js-yaml`
  (merge-key DoS) — reached through `@angular/build`, `eslint` and `electron-builder`. **Shipped set:**
  `npm audit --omit=dev` reads `0 critical / 0 high / 1 moderate / 3 low = 4` (the `date-holidays` chain of
  (d.5) plus a `moment` moderate), and the audit run inside the production image returns the same shape.
  **Container:** `aquasec/trivy` on the production image reports `0 critical` and 54 high — 48 rows for
  Debian 13.7 base packages (Debian lists a fixed version for 2 of them) and 6 for `undici@6.28.0` and
  `brace-expansion@5.0.9` inside `/usr/local/lib/node_modules/npm`, i.e. npm's own bundled modules in the
  base image, not the application's dependencies.
- **WHY ACCEPTED.** E2's scope is the accepted lock and accepted images; it may not change either. The
  four development highs are tool-only and unreachable from the shipped application; the container rows
  belong to the base image (`node:26-slim`), where only a refreshed tag or Debian/npm release can move
  them. `npm` reports a fix path inside its own ranges for the tool highs, and no override exists for any
  of them.
- **RISK.** The development findings are visible in every audit and will resurface in reviews; the
  container rows mean the image carries known high-severity base-system and npm-bundled packages, even
  though nothing from the application's dependency tree is high or critical. Both are supply-chain noise
  around the shipped code rather than a defect in it, but they are not zero.
- **WHAT WOULD CHANGE THE DECISION.** A later task that may touch the lock and can show a clean install
  after updating the tool chain (`browserslist`, `fast-uri`, `immutable`, `js-yaml` parents), or a base
  image refresh that carries the Debian and npm fixes. `docker scout` needs a Docker ID login in this
  environment, so a second scanner is available only with credentials.
- **TRIGGERED 2026-11-11 by R2.** The decision above was exercised: a lockfile-only refresh
  (`npm audit fix --package-lock-only`, no manifest key changed) reinstalled cleanly with no peer
  override and moved the **development tree to `0 critical / 0 high / 15 moderate / 3 low = 18`** and
  the shipped set, including the audit inside the production image, to **`0 critical / 0 high /
  0 moderate / 3 low = 3`**. The four high findings and the `moment` moderate are gone; what remains
  is the dev-only ESLint/electron-builder tooling chain whose only offered fix is a downgrade, and the
  `date-holidays` chain of (d.5). The container rows stand unchanged, because the base image did not
  move (the production image's base layers are byte-identical to E2's), so the recorded "re-scan on the
  next base-image bump" rule still governs them. The refresh was lockfile-only: `package.json` stayed
  byte-identical and exactly ten transitive patch bumps entered the lock, with no additions or
  removals. The full gate record is in `docs/TESTING_GUIDE.md` §4.
- **KL03 REFRESH — 2026-11-20.** The unchanged root lock now audits at **14 moderate / 0 low**;
  production scope and a disposable production-only installation each report **zero npm findings**.
  Three old rows disappeared with the deepmerge advisory withdrawal; `@eslint/js` is no longer
  propagated by current npm metadata, without changing its installed version or repairing the
  still-affected ESLint/minimatch instance. Supported upstream lint upgrades are available. A fresh
  Node-base scan report contains **53 high / 0 critical**, but its image identity/architecture differs
  from the locally inspected arm64 base. It is not accepted arm64 or Duely production-image evidence.
  [KL03](#kl03-evidence) records identities, candidates, exposure and gaps.
  The old 18/3/54 counts remain historical, not current totals or an accepted remediation outcome.
- **KL04 UPDATE — 2026-11-27.** The production image was rebuilt on `node:26-slim` Debian 13.8
  (`sha256:abe7e5a8…`) installing the server's own manifest. Measured against one trivy database:
  before **58** high (52 Debian + 6 npm), the refreshed base alone **57** (51 + 6), after **51** high,
  all Debian, 0 critical throughout; medium/low/unknown 116/76/15 → 77/73/15; SBOM 344 → 164
  components. The six npm-bundled rows stop shipping because npm leaves the merged runtime filesystem,
  not because the base layer shrank. 50 of the 51 remaining highs have no Debian 13.8 fix; `libzstd1`
  is the one a later base refresh can close, and the next `node:26-slim` digest is adopted only with a
  fresh scan. E2's 54 and KL03's 53 stay historical, including KL03's differently-targeted report.
  [KL04](#kl04-impl) holds the measurements.
- **KL17 UPDATE — 2026-11-30.** The Electron pin moved 45.2.3 → 45.5.0 (Node 24.22.2 → 24.22.3,
  Chromium 156.0.8078.80 → 156.0.8078.109) with the application payload byte-identical, both Linux
  debs rebuilt, installed and launched, and `npm audit` still **0 findings** in both scopes — the same
  result the unchanged HEAD lock produces on the same day, so the bump neither fixed nor added one.
  [KL17](#kl17-impl) holds the measurements.
- **PLATFORM SCOPE.** Linux arm64 and Linux x64 are both measured end to end, the latter under
  Rosetta emulation. Electron 45.5.0 ([KL17](#kl17-impl)) embeds Node 24.22.3 / Chromium
  156.0.8078.109, which `engines` (`^26.0.0`) cannot cover because the `electron` devDependency pins
  it; the packaged main process needs only `electron`, `fs`, `path` and `url`. macOS packaging stays
  with the deferred task **M1** in (l) and Windows stays unverified.

---

## (e) ROADMAP POINTER — the framework upgrade path is closed

Remediation: [KL01](#kl01) preserves closed history; future compatibility [KL19](#kl19),
native macOS acceptance [M1](#m1). No duplicate framework-upgrade task is opened.

The Material migration is complete, and so is the Angular 20 → 21 → 22 path that followed it: the
dependency cycle ran from P0 to R2 and closed on 2026-11-11. The delivered state is Angular 22.2.5 /
build 22.2.6, TypeScript 6.0.3, Vitest 5.1.0 + jsdom 31, `date-fns` 4.4.0 + `@date-fns/tz` 1.5.0 and
Express 5.3.0, on Node 26.13.0. Gate evidence is in `docs/TESTING_GUIDE.md` §4; the deliberate version
holds and the deb-only packaging scope are in (m).

The Webpack/build-angular retirement was completed earlier by task #52 (`aed844b`); do not restore it
to make a new runner work. Unrelated signals/DI, accessibility and theme rewrites remain deferred in
(c), (i) — the cycle did not touch them.

The board's one deferred item, macOS packaging acceptance (task **M1**), moved out of it and is
recorded in (l): it needs a macOS host and runs interactively with the user, so it was never part of
the numbered sequence.

---

## (f) ELECTRON DESKTOP STORAGE — UNRESOLVED, DELIBERATELY DEFERRED

**KL01 current classification:** native save remains unresolved and decision-gated in KL33, but
Linux launch/protocol/packaging are historically verified by B12/E1/E2/R2. The old installer and
`file://`/"never launched" descriptions below are superseded, not live launch blockers. Current
`createWindow()` loads `app://duely/`; `openSaveDialog` remains pong-only at `electron/main.ts:271–273`.
No native save bridge exists; web FileSaver behavior is not evidence of an Electron save dialog.

Remediation: [KL01](#kl01) distinguishes old launch/file:// blockers from superseding Linux evidence;
[KL33](#kl33) owns the actual native-save feature. Disproved beliefs require new evidence to reopen.

> **User decision 2026-11-02:** task #58 (Electron launch verification) is **deferred out of this
> cycle** and filed here as a limitation. It was **attempted and blocked**, not "never attempted",
> and it is **not** a verified result. A fresh dependency-upgrade cycle is coming and Node itself
> will be part of it, which moves the Node half of the blocker anyway.

- **WHAT.** Two distinct facts:
  1. **`isElectron` has always compiled to `false`** (locked decision 17), so `ElectronStorageService`
     has never been active in a shipped desktop build; the web `StorageService` path is the only one
     ever exercised.
  2. **The `openSaveDialog` IPC handler is a stub.** `electron/main.ts:74-76` handles
     `ipcMain.on('openSaveDialog', …)` by only replying
     `event.sender.send('asynchronous-reply', 'pong')` — it opens no dialog and writes no file.
     **Correction:** the `console.log('ping')` Quick-Start leftover the backlog described was
     **deleted by Phase 6**; the handler is now pong-only. Wiring up a real save dialog is unfinished
     feature work, deliberately not undertaken.
- **WHY ACCEPTED.** Desktop-storage wiring is a feature, not a migration deliverable; and the launch
  could not be verified in-container (blocker below), so any wiring would be unverifiable.
- **RISK.** The packaged desktop app has no working "save to disk" dialog, and the Electron storage
  path is untested at runtime.
- **WHAT WOULD CHANGE THE DECISION.** B0, B12 and E1 completed the clean-install bootstrap, the
  `app://duely` protocol, the Xvfb launch and the Linux deb packaging, so the "runtime cannot be
  exercised" blocker is retired. None of them activated the inactive desktop-storage path or
  implemented the save dialog: those need separate feature authorization, now against a runtime that
  can actually be launched on Linux.

**Three disproved beliefs — do NOT re-litigate them:**

1. **The Electron zip is NOT damaged.** It has **76 entries** and `unzip -o` extracts all of them,
   including the 176 MB `v34.5.8` binary.
2. **The `libnss3.so` attribution carried for months was WRONG.** `libnss3` **is** present at
   `/lib/aarch64-linux-gnu/libnss3.so`; the real missing library is **`libgtk-3.so.0`**.
3. **The extraction failure is NOT a trixie/OS problem.** The retired task board recorded the
   `extract-zip@2.0.1 → yauzl@2.x → fd-slicer` **deadlock on Node ≥ 24.16 / 26.x**.

**Electron `file://` dynamic-import risk (Phase 11.1 lazy loading).** Lazy loading introduced
**THREE new route chunks** (`about`, `legal`, `settings`) plus **ONE pre-existing animations vendor
chunk** — **not** "four new chunks" (corrected by task #69). Under Electron's `file://` origin,
dynamic `import()` of these chunks is a theoretical load risk that has never been exercised because
the desktop build has never launched.

**Note for the revival.** The deadlock affects only the **installer**; manual `unzip -o` already
works. A future attempt may therefore need only `libgtk-3-0` plus manual extraction — **not** a
second Node runtime.

### Conditional Windows-packaging prerequisite

Remediation: [KL37](#kl37-defer), deferred 2026-12-04 on [KL02](#kl02) support/native authority; the trigger and the measured state are in the record.

- **WHAT.** Linux lockfile regeneration pruned 13 Windows-only optional electron-builder nodes
  (recorded in commit `48989b0`); the current lockfile still names the Squirrel Windows peer without
  its package entry. The attempted npm 11.20.0 multi-platform flags produced a byte-identical lockfile,
  not proof that Windows dependencies were restored.
- **WHY ACCEPTED.** Docker execution is Linux; the existing desktop packaging configuration targets
  Linux/macOS, and no Windows packaging verification is recorded. This is a future prerequisite,
  not a demonstrated Windows build failure.
- **RISK.** Trusting this lockfile unchanged for future Windows packaging could omit required optional
  tooling. Existing electron-builder configuration does not establish verified platform support.
- **WHAT WOULD CHANGE THE DECISION.** If Windows packaging is authorized, re-resolve the lockfile in
  an authorized Windows environment or with empirically effective platform handling, audit the restored
  optional nodes and verify actual packaging. Do not hand-craft entries or assume the old flags worked.

**UPDATE 2026-12-04 by [KL37](#kl37-defer):** deferred on its gate answer, and the lockfile half of
this block was re-measured rather than repeated: `electron-builder-squirrel-windows` 26.18.1 and
`electron-winstaller` 5.4.0 are present with `resolved` and `integrity` (as peers) and installed in
the gate image, and `@electron/windows-sign` 1.2.2 is an optional entry — so the "Squirrel peer without
its package entry" sentence above no longer describes the tree. The 13 pruned nodes stay a historical
note. Nothing was built, no target was added and no Windows claim is made; the reopen trigger includes
a real Windows x64 machine or an explicit request for a build-only artifact.

---

## (g) REJECTED ALTERNATIVES

Remediation: [KL35](#kl35) explicitly reconsiders **every row** below against present requirements;
[KL28](#kl28) help/accessibility, [KL13](#kl13) trimmed-zone policy and [KL12](#kl12) form lifecycle
own the related cross-cutting decisions. The original table remains verbatim historical provenance.

Preserved **verbatim** from the retired `docs/2026_MIGRATION_BACKLOG.md` §2(h) so the rationale
survives the deletion. This table also preserves the completed execution plan's rejected-alternative
summary; that duplicate plan has now been retired. Do not re-litigate without new evidence.

| Alternative | Rationale |
|---|---|
| `MatTable` for the collisions table | ~178 KB (component plus CDK table) for a 2-column, unsorted, unpaginated, non-interactive table; the largest single saving in the migration; rejected independently by all three planning passes. |
| `MatExpansion` for collapse sections | `@if` destroys the collapsed subtree — 0 retained DOM, 0 change detection — whereas `mat-expansion-panel` keeps content in the DOM and animates it; destruction is strictly cheaper for 3 nested panels × N appointments. |
| Self-hosted Material Icons woff2 or a Google Fonts CDN | only 8 icons are needed; inline SVG literals are ~2 KB, and a CDN fetch fails under Electron's `file://` origin with no network guarantee. |
| Roboto | the pinned system font stack costs zero bytes, zero `@font-face`, no FOUT and no visual type-shift; Roboto is ~40–60 KB gzip plus a render-blocking request that fails offline. |
| `all-component-themes()` | unnecessary — verified that Material components ship their own structural CSS inside their `fesm2022` bundles. |
| `MatGridList` for layout | JS-driven absolute positioning that re-measures on resize; a performance regression versus ~600 B of CSS Grid. |
| `MatDialog`, `MatChips`, `MatTooltip`, `MatSidenav`, `MatMenu` | no modal, badge, tooltip, sidenav or menu exists anywhere in the repo; speculative imports are exactly the unused surface that erodes maintainability. (`MatTooltip` is a genuine accessibility win for the 6 icon-only buttons — deferred, not rejected.) |
| Extracting an `exclusion-row` component | unnecessary — template reference variables inside `*ngFor` are already per-iteration scoped (verified twice, including empirically in gate 4). |
| `standalone: false` as the end state | it is the unblock, not the destination — rejected by the user's sequencing decision. |
| Mirroring Bootstrap's 12-column grid or drop-in identical class names | rejected by the user's layout decision in favour of seven intention-revealing classes; drop-in names would leave Bootstrap vocabulary in the codebase permanently, contradicting "remove Bootstrap entirely". |
| Webpack/`ts-loader transpileOnly` JIT → `ng build` esbuild AOT, plus its neighbours (route-level lazy loading, shared `HolidayCatalogService`, `OnPush`, trimmed moment-timezone build, Playwright service) | all excluded by the "blocking fixes only" scope decision; the AOT item is the most consequential — see backlog (e). **The AOT/Webpack-retirement half was subsequently DONE by backlog-emptying Phases 5–6, so (e) is CLOSED; the neighbours listed with it were each closed or deferred on their own merits (lazy loading → Phase 11.1 FIXED, `HolidayCatalogService` → Phase 11.2 FIXED, `OnPush` → Phase 11.4 FIXED, trimmed moment-timezone → DECLINED see (h.3), Playwright service → Phase 9 FIXED).** |
| ESLint flat config, dead Protractor/tslint deletion, the missing `environment.prod.ts`, an en/de key-parity test, the 7 unused ngx-bootstrap i18n keys, the 4 `aria-label="Left Align"` copies | excluded by the same scope decision; **all subsequently closed** (ESLint → Phase 8, Protractor/tslint → Phase 7, `environment.prod.ts` → Phase 8, key-parity test → Phase 12, unused keys + aria-labels → Phase 10). |

**KL35 current decisions (2026-12-04).** Every row above was re-scored against a measured production
build rather than the planning-era estimates; the full matrix, the numbers and the triggers live in
[KL35's record](#kl35-impl). In summary: **all twelve rows retained**, the two historical rows
(Webpack/JIT and the ESLint/Protractor set) have nothing left to decide, and `MatTooltip` stays
deferred — but the measurement changed that row's argument, because its entry point costs only
**618 B gzip**, so it is deferred for need and not for size. One count in this section was stale and
is corrected here: **8** `mat-icon-button` tags exist, not 6. The other two corrections belong to
(c.1) and (c.2) and are recorded there.

---

## (h) PHASE 11 ARCHITECTURAL DEFERRALS

Recorded by tasks #63 (Phase 11.2) and #64 (Phase 11.3), user-approved for transcription rather than
repair.

### (h.1) Two deferred `date-holidays` construction sites (task #63, commit `57f0932`)

Remediation: [KL13](#kl13) strategy, then [KL15](#kl15) safe purpose-specific ownership.

- **WHAT.** `settings.component.ts:61` and `recurring-settings.component.ts:100` still each do their
  own `new Holidays()` for dropdown population via `getCountries()` / `getStates()` / `getRegions()`,
  and were deliberately **not** folded into the new `HolidayCatalogService`
  (`client/app/DatesAndCollisions/HolidayCatalogService.ts`, which owns the collision-path
  construction). Three construction sites remain, so the "shared service" is shared only across the
  four recurrence subclasses.
- **WHY ACCEPTED.** They use a **different API surface with no `init()` at all**, while the collision
  path re-initialises one **stateful** instance inside nested loops. Sharing ONE instance across both
  purposes would create a **cross-contamination channel that does not exist today**. A three-site
  consolidation was briefly chosen by the user, then reverted before any code was written.
- **RISK.** Three sites instead of one; drift if the holiday-catalogue construction logic changes.
- **WHAT WOULD CHANGE THE DECISION.** Evidence that `getCountries()` / `getStates()` / `getRegions()`
  read no state set by `init()` / `setLanguages()`, or a design where the service owns **separate
  internal instances per purpose**.

**KL15 outcome (2026-11-27).** The second trigger was taken and the risk is closed: the service now owns
**two internal instances per purpose** — `collisionCatalogue`, initialised per location inside the
export and collision loops, and `metadataCatalogue`, never initialised and used only for dropdown
metadata — and both forms ask the service instead of constructing their own ([record](#kl15-impl)).
The cross-contamination channel that (h.1) refused to create does not exist: only the collision instance
is ever initialised.

### (h.2) The five-way duplicated `HolidaysCountry` type alias (task #63)

Remediation: [KL07](#kl07) inventory and [KL15](#kl15) shared types/public-test boundaries,
following [KL13](#kl13)'s backend strategy; original extraction is not mislabeled deduplication.

- **WHAT.** `type HolidaysCountry = { country: string; state?: string; region?: string }` is declared
  verbatim in **FIVE** files: `CollisionDetector.ts:7`, `CollisionDetector.spec.ts:1`,
  `RecurrencePattern.ts:1`, `appointments.service.ts:15` and `HolidayCatalogService.ts:4` (the fifth
  copy **added by task #63**). `type HolidaysHoliday` is likewise duplicated in
  `HolidayCatalogService.ts:5` and `RecurrencePattern.ts:2`.
- **WHY ACCEPTED.** Type-only and structurally identical — zero runtime and zero bundle effect.
  Consolidating would require touching `CollisionDetector.ts` (explicitly out of #63 scope) and
  `CollisionDetector.spec.ts` (forbidden by locked decision 3).
- **RISK.** Cosmetic drift only — if one copy is edited the others silently diverge.
- **WHAT WOULD CHANGE THE DECISION.** A user waiver of decision 3 for that one spec file, allowing a
  shared types module under `DatesAndCollisions/`.
- **HONEST NOTE (the irony).** This five-way alias duplication is the **real** duplication in these
  files, and the backlog never mentioned it. The duplication the plan *claimed* — a duplicated
  catalogue **construction** between `CollisionDetector.ts` and `RecurrencePattern.ts` — **never
  existed at all**: `git log -S'new Holidays()' -- CollisionDetector.ts` returns nothing; that file
  only ever used `date-holidays` as a **type**. Task #63 was therefore a **single-site extraction,
  not a deduplication.**

**KL15 outcome (2026-11-27).** All seven declarations are gone. `HolidaysCountry`, `HolidaysHoliday`, the
structural `HolidayCatalogue` interface and `HolidayCatalogueConstructor` now live in
`DatesAndCollisions/holiday-catalogue.ts`, which five files import. Locked decision 3's spec-edit
prohibition was reconsidered for exactly this case, as the entry's gate allowed, so
`CollisionDetector.spec.ts` imports the shared type as well ([record](#kl15-impl)). The #63 history
above is unchanged: this consolidation is not a correction of the label, it is the rework the label
made necessary.

### (h.3) The trimmed `moment-timezone` build is DECLINED and unavailable (task #64, no source commit)

Remediation: [KL08](#kl08) recurrence/exclusion horizon and [KL13](#kl13)/[KL14](#kl14)
correctness-preserving backend choices; no automatically approved trim or date cap.

- **WHAT.** The ~25 KB gzip saving from switching to
  `builds/moment-timezone-with-data-10-year-range.js` is **DECLINED**. This is the disposition for the
  retired backlog bullet "The trimmed `moment-timezone` build (−25 KB gzip)".
- **WHY (measured — four separate node processes, one build per process).** The trimmed build carries
  correct Europe/Berlin DST data only for **2020–2030** and returns `utcOffset` **60** instead of the
  correct **120** for every summer date from **2031 onward** and for dates before its lower bound
  (1980). The wider `builds/moment-timezone-with-data-1970-2030.js` variant (147,623 B) does not help
  — it fixes 1980 but still returns 60 from 2031. Duely's default recurrence UNTIL is
  `moment(new Date()).add(100, 'y')` = **2126** (`recurring-settings.component.ts:129` and `:313`),
  and there is **zero** validator/`max`/`min`/cap on `untilDate` anywhere in the client, so post-2030
  summer recurrences are reachable in the **DEFAULT** flow and would be silently shifted one hour.
- **RISK OF THE STATUS QUO.** No offset mismatch was found in the recorded Europe/Berlin probes:
  `require('moment-timezone')` resolves to `index.js` carrying the **FULL** data, matching independent
  `Intl.DateTimeFormat` results at the 13 timestamps spanning **1980–2200** preserved in
  `docs/TESTING_GUIDE.md` §5, "The date-library timezone and export oracle". These sampled results do
  not establish every instant/zone or guarantee future timezone legislation.
- **WHAT WOULD CHANGE THE DECISION.** Bounding the UNTIL date first (a datepicker `max` plus a
  validator) — itself an unauthorised behaviour change under locked decision 9.
- **I2 ADDENDUM (2026-11-10).** The resolved specifier is now **`moment-timezone` 0.6.6** instead of
  0.5.48 (single-version decision under (h.5)). It is the same CJS entry point
  (`main: ./index.js`, no `module`/`exports`) and still carries the full packed database — 728,880 B
  against 0.5.48's 727,104 B — so the DECLINED trimmed build stays declined and the "full data" premise
  above still holds. The 2126 default UNTIL is untouched, and the recurrence specs keep their identical
  52F/74P status with the same failure names on the combined tree.
- **METHODOLOGY WARNING (transcribed alongside it).** All `moment-timezone` data builds wrap the
  **SAME** moment instance and register packed zone data into **ONE shared registry**, so loading two
  builds in a single process makes one silently overwrite the other and **BOTH report identical
  offsets**. The symptom is "the builds agree everywhere", which **hides** the real difference and can
  manufacture a false alarm about a pre-existing defect — this session produced three such false
  probes before the isolation was replicated. **Correct method:** one build per process, specifier via
  argv, cross-validated against `Intl.DateTimeFormat` (runtime timezone data, no moment involved).
  **Unreliable load probes — do not use:** `tz.zoneExists()` (deprecated, warns), `tz.names.length`
  (returns 0), `tz.zone(...).untils` (throws "Invalid time value"). The reusable 13-timestamp table
  and expected offsets from the retired local measurement record are preserved in
  `docs/TESTING_GUIDE.md` §5, "The date-library timezone and export oracle".
- **D2 ADDENDUM (2026-11-10) — the question moves upstream.** No application file imports
  `moment-timezone` any more, so the DECLINED build choice is no longer the application's: the remaining
  copy is `caldate`'s (see (d.1)), which needs a real zone database for holiday arithmetic, and its
  2.79 MB holiday chunk still ships. The 2126 default UNTIL now runs through `date-fns` `addYears` and is
  emitted as a date-only value, so the "trimmed build would shift 2126" argument no longer applies to
  client code. The declaration above still stands — the trimmed build stays declined, and no new
  evidence reopens it. The 13-timestamp table was re-measured in D2 in both images (150 offsets, 0
  `Intl` mismatches).

### (h.4) `date-holidays` and its catalogue remain eagerly loaded

Remediation: [KL16](#kl16), after explicit form/export state and holiday-backend outcomes.

- **WHAT.** Secondary-route lazy loading is complete, but holiday-data lazy loading is not.
  `app.routes.ts:21,40-44` keeps Creator eager; its recurrence component statically imports
  `date-holidays` and constructs `Holidays` (`recurring-settings.component.ts:22,100`).
  `HolidayCatalogService.ts:2,38` also imports/constructs it synchronously. The recorded production
  initial graph includes the catalogue; the retired reference's lazy "holiday catalogue" chunk label
  was misleading.
- **WHY ACCEPTED.** Phase 11.1 scoped lazy loading to route components. Service extraction in Phase
  11.2 changed construction ownership, not data loading. Making synchronous holiday consumers
  asynchronous is a separate behavioural/architectural change.
- **RISK.** Catalogue download/parse cost remains in the initial payload despite the smaller entry
  chunk; no new functional defect or measured runtime slowdown is established here. This differs
  from the instance-sharing decision in (h.1).
- **WHAT WOULD CHANGE THE DECISION.** A user-authorized asynchronous loading design with initial
  payload measurements and location/recurrence/collision regression coverage. The declined trimmed
  timezone build in (h.3) is not a substitute.

### (h.5) The integrated holiday upgrade pushes the initial bundle over budget — RESOLVED IN I2 (recorded 2026-11-10 by D3)

Remediation: [KL01](#kl01) preserves the repaired duplication record;
[KL14](#kl14)/[KL16](#kl16) guard the dependency/data graph without widening budgets.

**KL01 current classification:** repaired duplication/budget incident, not an outstanding budget
failure. D2 removed the application's direct Moment/timezone dependencies; the installed remaining
versions are transitive Moment 2.31.0 / moment-timezone 0.6.6. Fresh production initial size is
2,460,981 B with zero budget warnings. I2's direct-pin and 2.42 MB figures below remain historical.

- **WHAT.** In the D3 candidate the production initial bundle grows from **2.32 MB to 3.86 MB raw**
  (gzip 372.75 kB → 384.71 kB) and exceeds the configured **2.55 MB** initial budget by 1.31 MB, so
  `ng build --configuration production` emits an `initial exceeded maximum budget` **warning** and still
  exits 0. Measured cause: date-holidays 3.39.1's parser (3.7.0) and `caldate` (2.1.0) both require
  `moment-timezone ^0.6`, so npm installs nested `0.6.6` copies under each while the application's own
  direct dependency stays hoisted at `0.5.48`; webpack bundles two timezone databases. The holiday data
  itself only grew from 722,917 to 820,738 bytes, so the bulk of the increase is duplicated code, not
  extra catalogue rows.
- **WHY DEFERRED.** Resolving it means either a single `moment-timezone` version across the tree (an
  npm `overrides` dependency decision) or a budget change; both are outside D3's authorized scope and
  belong to I2. Nothing is repaired or silently widened yet — the warning is recorded as evidence.
- **RISK.** Until I2 decides, the shipped initial payload carries a duplicated timezone database, and a
  future budget enforcement change would turn the warning into a build failure.
- **RESOLVED IN I2 (approved Option 1, single version).** `moment-timezone` is now a direct pin at
  **0.6.6**, so the lock resolves exactly one entry (`node_modules/moment-timezone`) instead of the
  hoisted 0.5.48 plus two nested copies. 0.6.6 keeps the shape (h.3) depends on: CommonJS,
  `main: ./index.js`, full packed data (728,880 B against 0.5.48's 727,104 B). Measured on the combined
  tree, the production initial total is **2.42 MB / gzip 388.83 kB** with **zero** budget warnings in
  all four build logs, and the initial total stays below the unchanged 2.55 MB budget. The gzip figure
  remains 16 kB above A1's 372.75 kB because 0.6.6's packed data is slightly larger and (h.4) still
  ships it eagerly — that is the recorded (h.4) decision, not a new regression.
- **WHAT WOULD REOPEN IT.** A future dependency that reintroduces a second `moment-timezone` range
  (the lock review must keep resolving one entry), or a payload redesign under (h.4) that changes the
  initial graph. The 2126 default `UNTIL` behaviour is unchanged: the recurrence specs hold the same
  red/green set before and after (52F/74P, identical failure names), and the 2032 holiday fixture is
  verified in UTC and Europe/Berlin on the combined tree.

### (h.6) The Compose healthcheck could never pass in the shipped image — REPAIRED AND INTEGRATED IN I2

Remediation: [KL01](#kl01) preserves repaired history; [KL04](#kl04) retains the healthcheck negative control.

- **WHAT.** `docker-compose.yml` probed readiness with `curl -f http://127.0.0.1:8000/`, but the
  production stage installs neither `curl` nor `wget`; the command therefore exited **127** in every
  container, so the service could never become healthy. The C1 candidate replaces it with an explicit
  Node `fetch` probe, verified in a Compose override pinned to the prebuilt image (status `healthy`,
  `ExitCode 0`) and proven non-vacuous (a container with no server returns 1).
- **WHY ACCEPTED FOR NOW.** The candidate is frozen and not integrated; the accepted A1 tree still
  carries the broken command, so the limitation stays true of the working tree until I2 lands it.
- **RISK.** Any deployment that relies on the current health status observes a permanently unhealthy
  container; orchestrators that restart on unhealthy would loop.
- **I2 STATE.** The reviewed `docker-compose.yml` is now part of the working tree (one of C1's two
  integrated paths, unchanged by the merge), so the entry is historical rather than current. The probe
  behaviour itself keeps C1's measured evidence; I2 re-ran the container gates but did not repeat the
  Compose healthcheck experiment.
- **KL04 STATE (2026-11-27).** The negative control was re-run in the changed production image: the exact
  Compose command exits **0** with the server listening and **1** against the same container with the
  server stopped. Removing npm cannot break it — both the healthcheck and the probe use Node's bundled
  `fetch`, and the seven route records match the pre-change image. [KL04](#kl04-impl) records the run.

---

## (i) PRE-EXISTING UI DEFECTS AND USER-GATED FOLLOW-UPS

Logged by the Phase 5 Playwright browser pass and **accepted as pre-existing and out of scope** by
user decision D20 (2026-09-14). Every colour/contrast/visibility claim derives from `getComputedStyle`
and SVG source, **not** from pixels — that pass produced zero screenshots because `visibilityState`
stayed `hidden` (decision D21 accepted the computed-style evidence and left the visual claims
labelled unconfirmed-by-pixels). **`/legal`'s raw-i18n-keys-on-cold-load defect is NOT here** — it was
fixed by Phase 10.3. The observations below survive the retired task board; the later reduced
Phase 13 visual pass is preserved separately in `docs/TESTING_GUIDE.md` §4.

**Re-measured 2026-12-01 by [KL27](#kl27-impl).** Every item below that names KL27 as its remediation
was measured again against the built app — computed styles for all eight accents in both modes, plus
PNG pixel samples of the shell, card, toolbar and text field in one light and one dark capture. The
numbers quoted in (i.1)–(i.5) and (i.7) are the 2026-09-14 baseline and stay as history; each item now
carries its measured outcome.

- **(i.1) Dark theme only half-applies.** `body { background: #ddd }` and `.card { background:
  #ffffff }` are **hardcoded**, so the page background and cards never invert in dark mode. *Risk:*
  a light page shell around dark content. *Changes when:* the hardcoded hexes are replaced with
  `--mat-sys-*` tokens. Remediation: [KL27](#kl27). **UPDATE 2026-12-01 by [KL27](#kl27-impl):**
  repaired — `body` reads `--mat-sys-surface-container` and `.card` `--mat-sys-surface-container-lowest`,
  and both themes now paint from the same tokens (the light shell's #ddd is gone).
- **(i.2) 9 labels at contrast 1.29 in dark theme.** Nine Material radio/field labels land at
  contrast **1.29** once Recurrence is expanded with a Monthly/Yearly pattern. *Risk:* effectively
  illegible text. *Changes when:* the label colour is token-derived. Remediation: [KL27](#kl27).
  **UPDATE 2026-12-01 by [KL27](#kl27-impl):** repaired — the nine Recurrence radio labels measure
  **14.94:1** in dark mode; nothing recoloured them individually, Material's own `--mat-sys-on-surface`
  now reaches them.
- **(i.3) `on-primary` never accent-derived.** Filled-button labels and their icons land at
  **2.14–2.96** contrast because `--mat-sys-on-primary` is never re-derived per accent. *Risk:* low
  button-label contrast under some accents. *Changes when:* the theme emits a per-accent `on-primary`.
  Remediation: [KL27](#kl27). **UPDATE 2026-12-01 by [KL27](#kl27-impl):** repaired — `on-primary` is
  stamped per accent and mode, and the worst filled-button pair measures **6.44:1**.
- **(i.4) `color-scheme` never set to `dark`.** Native checkbox/time/select popups stay light in dark
  mode. *Risk:* jarring native widgets. *Changes when:* `color-scheme: dark` is emitted under
  `[data-theme='dark']`. Remediation: [KL27](#kl27). **UPDATE 2026-12-01 by [KL27](#kl27-impl):**
  repaired — `:root` emits `color-scheme: light`, `[data-theme='dark']` emits `dark`, and
  `index.html` declares `<meta name="color-scheme" content="light dark">`; the computed scheme matches
  the theme in **16/16** accent/mode combinations.
- **(i.5) White-on-white brand logo in the light theme.** `assets/duely_only_white.svg` is invisible
  against the default light toolbar (`color="primary"` is inert on `mat-toolbar` under Material 20 and
  `--mat-toolbar-container-background-color` is undefined). *Risk:* the brand mark disappears.
  *Changes when:* the toolbar container colour is defined or a theme-appropriate logo variant is used.
  Remediation: [KL27](#kl27). **UPDATE 2026-12-01 by [KL27](#kl27-impl):** repaired — the toolbar is a
  surface bar with a defined container colour, and the shell carries both logo assets while CSS shows
  exactly one (measured as exactly one visible mark in **16/16** combinations; the light-theme mark
  measures **6.12:1**).
- **(i.6) An 8 px horizontal scrollbar on every route at every viewport.** `html, body { width: 100% }`
  combined with the UA default `body { margin: 8px }` (never reset). *Risk:* a permanent spurious
  scrollbar. *Changes when:* the body margin is reset. Remediation: [KL34](#kl34), [KL36](#kl36).
  **UPDATE 2026-12-04 by [KL34](#kl34-impl):** measured, then repaired. On the pre-change production
  build `documentElement.scrollWidth` was **383** at a **375** viewport — exactly 8 px, the right
  margin only, since `body` measured 375 wide — on all twelve route/viewport combinations and all
  four dark-mode captures. With `body { margin: 0 }` the same measurement is **0** everywhere and the
  toolbar is flush at 1280. The fix is a margin reset, not `overflow-x: hidden`: a control rebuild
  with the 8 px margin restored fails the committed browser case **1/1**, and restoring it passes
  **1/1** again. The visual acceptance this left open was delivered by [KL36](#kl36-impl) on
  2026-12-04 with 63 cells, each measuring **0 px** overflow.
- **(i.7) Hardcoded `label-red` on the remove-appointment icon.** `creator.component.html` hardcodes
  `class="label-red"`, so the icon stays red even under a blue accent. *Risk:* accent-inconsistent
  icon. *Changes when:* the class is token-derived. Remediation: [KL27](#kl27), with destructive
  versus accent semantics explicitly decided rather than treating red as inherently defective.
  **UPDATE 2026-12-01 by [KL27](#kl27-impl):** decided by the gate — the icon follows the accent
  (`class="label-{{storage.getColor()}}"`), and red is the red accent rather than a reserved
  destructive colour.
- **(i.8) Dead `showWeekNumbers` markup.** `<mat-datepicker showWeekNumbers="true">` is dead markup —
  `MatDatepicker` has no such `@Input`. *Risk:* none functional (inert attribute); misleading intent.
  *Changes when:* the attribute is removed or week numbers are implemented properly.
  Remediation: [KL34](#kl34); a real week-number feature needs separate scope/approval.
  **UPDATE 2026-12-01:** the [UI5 migration](#ui5-picker-impl) removes this Material markup; the
  replacement shows UI5's built-in calendar week column. KL34's broader cleanup scope remains proposed.
  **UPDATE 2026-12-04 by [KL34](#kl34-impl):** closed as a markup defect, and the "or" branch measured.
  There is no dead attribute left to remove — the `showWeekNumbers` markup went with the Material
  picker in the UI5 migration — so nothing was deleted for this item. The measurement the concern was
  really about says the column already exists: with the date picker open, the shadow-root traversal
  records two `Week Number` column headers beside `Sun`…`Sat` across fourteen rows, and the screenshot
  shows weeks 49–52 in the left column. What the picker does **not** do is report the week number of
  the date currently in the field, which is a feature rather than a repair; it was proposed as
  [KL42](#kl42), implemented and then declined on 2026-12-04, so the column stands and nothing reports
  the field's week.

### (i.9) The missing `<base href="/">` (backlog item e / decision D20) — evaluated, SKIPPED, then RESOLVED by B12

Remediation: [KL01](#kl01) preserves repaired app://duely/base history;
[KL33](#kl33) and platform tasks retain that routing contract.

- **WHAT.** `client/index.html` has **no `<base href="/">`** and references its assets **relatively**.
  At a **multi-segment** bogus path the SPA history fallback serves `index.html` at the wrong
  directory depth, every relative asset resolves against the wrong directory, and the result is a
  **blank white page** with 404s instead of the app's not-found view. Single-segment bogus paths work
  (`/bogus` → wildcard → `/404`).
- **WHY ACCEPTED.** Task #35 (Phase 10) **evaluated and SKIPPED** the fix: **neither** mechanism is
  safe. A literal `<base href="/">` makes every relative asset URL resolve to the **filesystem root**
  under Electron's `file://` origin (`electron/main.ts` does `loadURL('file://…/index.html')`), which
  would blank the desktop window; `angular.json` `baseHref` carries the same `file://` hazard. The
  markup defect is pre-existing (the stale Webpack-era artefact had it too); Phase 5's SPA fallback
  only made it reachable.
- **RISK.** A blank page (not a friendly 404) when a user lands on a deep multi-segment URL. Users
  navigating in-app never hit it.
- **WHAT WOULD CHANGE THE DECISION.** An Electron-safe base mechanism — e.g. switching the desktop
  build to `HashLocationStrategy` (which needs no `<base>`) once `isElectron` can actually be turned
  on (see (f)), or a build-time `<base>` injection that differs per target.
- **B12 RESOLUTION (2026-11-10).** The second condition was met by a different mechanism than the one
  sketched above: the desktop no longer runs on `file://`. `electron/main.ts` serves the bundle from
  the fixed origin `app://duely` (a privileged *standard* scheme), where `/` **is** the application
  root, and `angular.json` now sets the shared, target-independent build option
  `baseHref: "/"`. The emitted document carries `<base href="/">` before every script and link in
  **both** builds (`dist/server/static/browser/index.html` and `dist/electron/static/browser/index.html`),
  so relative chunk URLs resolve from the origin root on `http(s)` and on `app://` alike. Verified by
  B12: the production image returns `/`, `/settings`, `/about`, `/legal`, `/404`,
  `/bogus/deep/path` and `/bogus/deep/path/with/many/segments` as byte-identical documents with the
  base tag first; the `server` Playwright project still loads `/settings` directly under Chromium
  (22/0 E2E, unchanged); the desktop window renders `/settings`, `/about`, `/legal`, `/404`, a deep
  unknown path (route fallback → `/404`) and the creator from `app://duely`; and the desktop build
  contains no `file://` load path any more. Evidence:
  `.git/duely-batch-20261110/b12/web.json`, `desktop.json` and `quality.json`.

### (i.10) Time-of-day entry is a UI5 picker; the native-input citation and the parked dependency are retired

Remediation: resolved by [KL30](#kl30-impl) on 2026-12-03 — retained, corrected and proved.

- **WHAT (historical).** This finding recorded appointment start/end as `<input matInput type="time">`
  at `appointment-form.component.html:51,72` and a user-selected, never-installed
  `ngx-mat-timepicker` as a future replacement. **Both halves are stale.** The separately approved
  [UI5 picker migration](#ui5-picker-impl) replaced those rows: each boundary is one
  `rac-ui5-date-picker`, binding `ui5-datetime-picker` when timed and `ui5-date-picker` with
  `dateOnly` when all-day, and no `type="time"` exists in `client/`. Alarms never had a time-of-day
  input — they carry a relative delay — so the "include alarms" half of the gate had nothing to
  attach to.
- **WHY ACCEPTED (then and now).** Native controls completed the Material form conversion at the time,
  and the timepicker task was parked pending a user request rather than folded into migration closure.
  KL30 compared the three options: repaired native inputs, the installed first-party
  `@angular/material/timepicker` export (present in 22.2.6, no new dependency) and the parked
  `ngx-mat-timepicker` (still not installed). The user chose to retain the approved UI5 control:
  replacing it would be a behaviour change, not a repair, and the retained control already meets the
  exit criteria.
- **RISK.** Time entry inherits UI5's popup behaviour and rendering rather than the app's; it is
  exercised in Chromium through the real element, and the cross-engine/locale matrix stays
  [KL36](#kl36)'s. The native dark-mode mismatch belongs to the separate theme finding (i.4) and is not
  a time-value defect. What is *not* measured here is a screen-reader walkthrough and a non-Chromium
  engine.
- **WHAT WOULD CHANGE THE DECISION.** A user decision to replace the control anyway; then adopt the
  first-party Material picker (no dependency) or `ngx-mat-timepicker`, rewrite the wall-clock listeners,
  the all-day switch, the picker specs and the browser cases, and re-run the same gates. The retention
  spec KL30 added would have to be replaced, not quietly deleted.

### (i.11) Icon-action help is deferred and accessible names are incomplete

Remediation: [KL28](#kl28) names, help, keyboard/focus and assistive-technology evidence.

- **WHAT.** `MatTooltip` was deferred, not rejected; no tooltip binding or import exists in the client.
  Icon-only buttons lack explicit accessible labels at `creator.component.html:14`,
  `alarm-settings.component.html:14-16,80-82` and `recurring-settings.component.html:19-22`; the
  latter alarm/recurrence icons are explicitly hidden from assistive technology. Other actions,
  including Settings, advanced settings and add/remove exclusion, already have `aria-label`s.
  The historical "six icon-only buttons" is not a verified current inventory.
- **WHY ACCEPTED.** The migration avoided adding unused Material modules and parked tooltip/help work
  as a separate follow-up. Removing copied "Left Align" labels did not complete an accessible-name
  audit; the accessibility lint tier also remains disabled, as recorded in (c.8).
- **RISK.** Some icon actions can be unclear visually and unnamed to assistive technology. Tooltips
  alone do not establish accessible names, keyboard usability or overall accessibility.
- **WHAT WOULD CHANGE THE DECISION.** A user-authorized accessibility/help pass that inventories all
  icon actions, supplies meaningful translated names and appropriate help, and verifies keyboard,
  focus and assistive-technology behaviour in a browser.

### (i.12) Three interactions the desktop run documented instead of changing

Remediation: (i.12.1) [KL26](#kl26-impl) live date locale, delivered 2026-12-02; (i.12.2)
[KL08](#kl08)/[KL11](#kl11)
named-zone contract/VTIMEZONE; (i.12.3) [KL29](#kl29-impl) removal propagation, delivered 2026-12-03.

**(i.12.1) resolution (2026-12-02).** The `MAT_DATE_LOCALE` half of this finding is historical: the
separately approved [UI5 migration](#ui5-picker-impl) replaced the Material adapter with a runtime
configuration boundary that `onLangChange` already re-applies. [KL26](#kl26-impl) closed the remaining
gap with the approved gate answer *reset from model*: a language change drops the uncommitted draft and
its stale parse error and re-renders the committed value in the new format, so the field can no longer
show a valid date beside an "invalid date" alert, and no typed value is reinterpreted under the old
format. Because Settings is still the only language control and the pickers live under `/`, the
mounted-switch guarantee is proven by unit specs and the app-level flow by a browser round trip through
Settings; an unsaved appointment does not survive that navigation (component-scoped
`AppointmentsService`, pre-existing). (i.12.2) stays as it is.

**(i.12.3) resolution (2026-12-03).** The finding described one click that did two things. The row is no
longer a click target ([KL28](#kl28-impl)), so the remove click cannot reach a toggle at all, and
[KL29](#kl29-impl) fixed what a removal leaves behind: a survivor keeps its own expansion and its own
model, and focus moves to the chevron of the card that took the freed position, or to the previous card
when the last one was removed. A browser case removes the middle of three filled cards and reads back
expansion, rendered text, focus and the downloaded calendar; the clickable row was re-introduced as a
negative control and the case failed, so the guard is proven to bite.

- **WHAT.** E1's 800×600 desktop interaction run recorded three pre-existing behaviours and left them
  alone. (1) `MAT_DATE_LOCALE` is resolved when the first date picker is created, so after a language
  change typed dates parse in the previous locale until the app is reloaded; the export proves the
  parsed day, so this is a locale-format mismatch, not a lost value. (2) A named-zone export
  emits `TZID` parameters without a `VTIMEZONE` block. (3) The remove button's click bubbles to the
  card-header toggle, so removing an appointment also collapses the survivor.
- **WHY ACCEPTED.** All three are pre-existing provider/template/export behaviour, not regressions from
  the cycle, and each fix is a behavioural change outside an upgrade's scope: (1) needs locale
  re-resolution on language change, (2) needs VTIMEZONE generation plus a decision about which payloads
  ship zone definitions, (3) needs event propagation stopped in the template.
- **RISK.** A user who switches language and immediately types a date can get a differently parsed day
  until reload; an ICS consumer without its own zone database cannot resolve a named `TZID` from the
  export alone. The removal half of (3) is closed: a removal now removes only its own card.
- **WHAT WOULD CHANGE THE DECISION.** A user-authorized UI/export pass that reproduces each behaviour in
  a browser or parser, fixes it with the semantics above, and updates the affected E2E assertions
  rather than deleting them.

### (i.13) The About page's brand marks: one theme swap, eight tiles, three dated logos

Recorded after commit `0dff9ef` (2026-12-01); no remediation is outstanding.

- **WHAT.** `about.component.html` rendered one Duely mark (`assets/duely.svg`, a black wordmark with a
  `#be1d3c` accent) on `--mat-sys-surface-container-lowest`, which dark mode resolves to
  `rgb(5.73%, 5.73%, 5.73%)` — about **1.06:1**, i.e. invisible. The page now carries both assets and
  lets CSS choose: `:host-context([data-theme='dark'])` shows `duely_only_white.svg`, the same rule the
  toolbar has used since [KL27](#kl27-impl). Measured in Chromium, light shows `logo-on-light` only and
  dark shows `logo-on-dark` only, with the mark **308.7 px** wide in both.
- The technology grid went from five tiles to eight (`repeat(4, 1fr)`, two rows at every width):
  Electron, Node, TypeScript, JavaScript, Angular, Angular Material, HTML5, Express. The three new files
  are 630×630 badges built like `javascript.svg`: `typescript.svg` uses the official `#3178C6` design,
  while `material.svg` (`#6750A4`, the Material 3 baseline purple, "MD") and `express.svg` (black on
  white, "ex") are **typographic stand-ins**, because neither project publishes a standalone mark. Every
  mark was halved at render time — the logo to **308.7 px**, each icon to **107.25 px** against a 944 px
  card — while the column tracks kept their width.
- **WHY ACCEPTED (the residual gap).** Three tiles still carry their projects' pre-rebrand artwork:
  Angular's 2016 shield (`#DD0031` / `#C3002F`), Electron's teal atom (`#47848F`, an Inkscape 0.92
  export) and Node's light green (`#8CC84B`). Replacing them is a branding decision that needs official
  artwork, not a defect repair; the JavaScript (`#F7DF1E`) and HTML5 (`#E44D26`) marks still match the
  projects' current use.
- **RISK.** A reader can take the MD and ex badges for official logos, and three tiles name their
  projects with artwork those projects no longer use. Nothing functional moves: export, routing and
  storage are untouched, and the relabelled "THEME MODE" toggle (now "Theme (light/dark)" /
  "Design (hell/dunkel)") still stores the literal `dark` / `light`.
- **WHAT WOULD CHANGE THE DECISION.** Official artwork is supplied, or the user decides to replace the
  three dated files or recolour the `ex` tile; then swap the assets, re-measure both themes, and update
  this item rather than opening a new one.

<a id="ui5-picker-impl"></a>
### (i.14) UI5 Basic DateTimePicker migration — verified, reviewed and accepted (2026-12-01)

- **WHAT.** The accepted start-field prototype was extended under the user's request to complete every
  date/time picker and review all changes. Timed start/end use the Basic UI5 `DateTimePicker`; all-day
  start/end, recurrence `UNTIL` and explicit exclusion dates use UI5 `DatePicker`. Settings and alarms
  have no rendered date/time picker to replace. No absolute-alarm editor was added. UI5 packages are
  pinned to **2.29.0**; the local Angular value-accessor boundary keeps strict template/type checks,
  without schema exemptions. The unused Material date adapter/provider was removed, not Material's
  remaining controls.
- **WHY ADOPTED.** The user selected the Basic UI5 control and accepted the contained prototype. The
  datetime-adapter package was not adopted because it is an adapter, not that picker. Timed model values
  still carry wall-clock digits in UTC fields; date-only controls still carry host-local picker days.
  Start edits preserve duration/seconds, end edits repair ordering, all-day end remains exclusive, and
  `UNTIL`/exclusions retain date-only storage. Active dates are required; inactive modes cannot block
  validity. A same-calendar-day timed event now becomes one included all-day date.
- **VERIFICATION/REVIEW.** All **12 offline Docker gates** pass: app/server/Electron/spec/E2E types,
  dependency tree, lint, **392/392 tests (26 files)** in UTC, Europe/Berlin and America/New_York, and
  Electron/server production builds. **29/29 Chromium E2E cases** pass, including EN/DE × light/dark ×
  desktop/375 px phone and six EN/DE/host-timezone cases for typed/popup DST gaps, repeated clocks,
  seconds, exports and date-only conversion. **28/28 additional repeated cases** pass with retries
  disabled: two further runs of the eight full-mode and six host-timezone cases. Existing
  export/collision assertions remain active. A shared German-locale startup race was repaired by
  serializing global configuration and preloading both local calendars. Review of the complete
  uncommitted migration found one significant issue: UI5 normalized a browser-host DST-gap clock
  before the Angular adapter saw it. Configuring UI5's
  internal timezone as UTC preserves those digits; event-zone resolution remains at export. The new
  regression fails against the retained pre-fix image with **02:30:15 → 03:30:15** and passes in all
  three browser host zones after repair. No other significant review findings were reported. Unit
  runtime tests use an injected loader because Angular's test bundler does not support relative-module
  Vitest mocks. Evidence is retained in `.git/duely-batch-20261201/ui5/`, particularly
  `complete-gates.json`, `complete-browser-reviewed.log`, `complete-browser-repeat.log` and
  `dst-negative.log`. The local preview was refreshed from the verified full-migration image.
- **RISK.** Only Chromium is verified; phone contexts emulate touch/mobile layout and are not Safari
  evidence. Electron production compilation/build is verified, not a new native desktop interaction
  run. Only local EN/DE CLDR/messages and Horizon light/dark assets are configured; no SAP font download
  or external request was observed in the full-mode cases. The pre-existing global body-margin overflow
  is unchanged. [KL26](#kl26-impl)'s broader live-language/draft-ambiguity acceptance is delivered and
  awaiting acceptance; this migration does not silently close it or launch any successor.
- **WHAT WOULD CHANGE THE DECISION.** Another browser engine, language/theme, or date-model contract is
  approved, or a reproducible UI5 regression appears; then update the adapter and its real-browser
  guards. At implementation handoff, the verified result remained uncommitted pending acceptance
  and separate Git authorization.

**Acceptance / Git checkpoint — 2026-12-01:** the user stated, "Please commit the current status."
This accepts the delivered full migration and authorizes one checkpoint containing its source,
tests, dependencies/configuration and this record, including the previously accepted prototype.
The checkpoint hash is recorded by the next register edit. Prior uncommitted statements describe
handoff history. No push, protected personal notes or successor task is authorized.

**Checkpoint completion:** committed as `137d86f` on `dev-v2` (23 files, 1399 insertions,
276 deletions); working tree clean immediately afterward, no push. The earlier next-edit hash
placeholder is historical and is resolved by this backfill.

---

## (j) i18n CARRY-FORWARD

Carried forward from `docs/2026_MIGRATION_BACKLOG.md` §3, which was itself the only surviving record
of the deleted `docs/TODO-untranslated-strings.md`. Losing an OPEN item here would be the worst
outcome of the consolidation, so all are preserved.

### (j.1) Three Settings labels with conflicting confirmation records — RESOLVED 2026-12-02 (§3(b))

Remediation: [KL24](#kl24) obtains explicit six-value/capitalization approval and preserves provenance.

- **WHAT.** The iCal-metadata pass (source U6, commit `dd11df7`) added three UI labels with
  agent-proposed values, still present in `client/assets/i18n/en.json:86-88` and `de.json:86-88`:

  | Key | EN | DE |
  |---|---|---|
  | `CALENDAR NAME` | Calendar name | Kalendername |
  | `CALENDAR PRODUCT ID` | Product ID | Produkt-ID |
  | `CALENDAR URL` | Calendar URL | Kalender-URL |

  **KL24 resolution (2026-12-02):** the user approved these six values exactly as they stand —
  sentence case in both locales, no rename. The conflict between the two historical claims is settled
  in favour of the shipped values rather than either claim, and `client/app/i18n-parity.spec.ts` now
  pins all six, so a future reword is a deliberate two-locale change that fails a test instead of
  silent drift.

  The retired execution plan's step 1.11 and assumption 9 explicitly called this wording
  **confirmed**, contradicting the carried-forward backlog's "never confirmed" claim. Step 1.11
  also prescribed lowercase EN initials (`calendar name`, `product ID`, `calendar URL`), unlike
  the unchanged current values. The plan's claim is preserved here, not treated as direct user
  confirmation or permission to change capitalization.
- **WHY ACCEPTED.** The documentation conflicts; matching source values or agent-authored plan prose
  alone cannot establish the user's intended wording. No locale values were changed by this review.
- **RISK.** A later rename now breaks the approved-copy guard, so it costs a deliberate edit in both
  locales; the provenance conflict below is preserved rather than erased.
- **WHAT WOULD CHANGE THE DECISION.** Satisfied 2026-12-02: the user confirmed the six current values
  as-is. A future replacement still means editing both locales together to preserve key parity.

### (j.2) Upgrade-sensitive locale verification — VERIFIED by P1W/D2 (2026-11-10)

Remediation: [KL26](#kl26-impl) live-locale gap, delivered 2026-12-02; [KL01](#kl01)/[KL39](#kl39)
preserve existing guards.

The remaining runtime checks were implemented rather than relocated: Settings metadata and Material
date labels run in EN and DE, and the exclusion reason with its `EXDATE` was verified through real
downloads and a bounded collision setup. The German Material day-label guard flipped green when D2
supplied `MAT_DATE_LOCALE` from the saved language, without editing the E2E spec. The one remaining
locale quirk is recorded in (i.12): `MAT_DATE_LOCALE` is resolved when the first picker is created, so
a language change needs one reload before typed dates use the new locale. Wording questions from
(j.1) and (j.4) remain untouched.

### (j.3) Five retained untranslated strings — U5 now translated by KL25

**KL01 current classification:** U1–U4 are conventional retention decisions; U5 is an unimplemented
feature, not an architectural impossibility. Angular's `Title.setTitle()` can update the document
title after bootstrap and on `TranslateService.onLangChange`. The current static English title
is retained pending KL25; no title service or translation change is implemented here. The original
table and "permanent" rationale below are preserved as superseded historical conclusions.

Remediation: U1–U4 conventional retention/copy decisions [KL24](#kl24); U5 runtime-title choice
[KL25](#kl25). The "permanent" wording below is preserved history, not a new feasibility conclusion.

**KL24 resolution (2026-12-02):** U1–U4 are retained exactly as they are — `Open Source` stays an
untranslated loan term beside the MPL 2.0 licence name, the developer names keep their spelling, and
`Deutsch`/`English` remain endonyms. No locale key was added. U5 is still [KL25](#kl25)'s choice.

**KL25 resolution (2026-12-02):** U5 is no longer a retained string. The document title is translated
at runtime from a `titleKey` declared per route, so the tab and the Electron window show
`Duely – Settings` / `Duely – Einstellungen` instead of one static English sentence. The static
`client/index.html` title survives only as the pre-bootstrap fallback. The "permanent architectural
gap" verdict in the table below was wrong: Angular's `Title` service can write the title after
bootstrap and `TranslateService.onLangChange` says when to rewrite it. U1–U4 are untouched.

- **WHAT.** Five user-visible strings are intentionally not translated:

  | # | String | Location | Reason |
  |---|---|---|---|
  | U1 | `Open Source` | `about.component.html:12` | loan term, identical in DE |
  | U2 | `Mozilla Public License v2.0` | `about.component.html:13` | proper licence name |
  | U3 | Developer names (Affeldt, Braun, Bernier, Kammer, Richard) | `about.component.html:22-26` | proper nouns, never translated |
  | U4 | `Deutsch` / `English` | `settings.component.ts:105,107` | language endonyms, shown in their own spelling |
  | U5 | `Duely - iCal generator` document title | `client/index.html:5` | **permanent architectural gap** — a static title outside the Angular app; `@ngx-translate` can never translate the browser tab title under the current mechanism |

- **WHY ACCEPTED.** U1–U4 are conventional non-translations. **U5 above all** is a permanent
  architectural gap, not a pending fix.
- **RISK.** The browser tab title is always English.
- **WHAT WOULD CHANGE THE DECISION.** For U5, a runtime `title` service driven by `translate.onLangChange`
  (a feature, not a migration item). U1–U4 need no change.

### (j.4) The stale `LEGAL EDIT HINT` path — CORRECTED 2026-12-02 (§3(e))

Remediation: [KL24](#kl24) accurate bilingual instructions; no current in-app legal editor exists.

- **WHAT.** The user-visible `LEGAL EDIT HINT` tells the reader to "edit the 'content' variable in
  **`static/main.bundle.js`**" in **both** locales (`en.json:11`, `de.json:11`). That path is a
  Webpack-era artefact: `find dist -name "*main.bundle*"` returns nothing, and Phase 6 retired the
  Webpack pipeline for `scripts/build.mjs` + esbuild with hashed asset names.
- **KL24 resolution (2026-12-02).** Both locales now name the shipped files and the key —
  `client/assets/i18n/en.json`, `client/assets/i18n/de.json`, `LEGAL DEFAULT MESSAGE` — and end with the
  rebuild step. The `KL24 approved copy` block in `client/app/i18n-parity.spec.ts` rejects
  `main.bundle`/`static/` returning, and a production-browser check loads `/legal` in EN and DE. An
  override that needs no rebuild is [KL41](#kl41), proposed and not started.
- **WHY ACCEPTED.** Correcting it is a content change to two locale values; the migration was
  documentation- and code-scoped, not copy-editing. Phase 10.3's `/legal` rebuild was the natural
  moment but did not touch the wording.
- **RISK (historical).** The old hint sent users to a file that no longer exists. The replacement is
  accurate but still developer-facing: a reader who cannot rebuild the app cannot change the notice.
- **WHAT WOULD CHANGE THE DECISION.** Satisfied 2026-12-02 by the approved source-key copy; the
  remaining gap — an operator route without a rebuild — is [KL41](#kl41).

### (j.5) Legal-key provenance — preserved answer (§3(e), former plan Correction 11)

Remediation: [KL01](#kl01), [KL24](#kl24) preserve repaired cold-load/provenance history.

`LEGAL DEFAULT MESSAGE` and `LEGAL EDIT HINT` were inside the deleted untranslated-strings
inventory: Section C, items C4/C5, commit `dd11df7`. Their EN values were the previously-hardcoded
strings, so the raw-key rendering was **not** a new translation gap. It resulted from the
`.instant()`-in-the-constructor decision and was **fixed by Phase 10.3** (rebuilt on
`translate.onLangChange`). The stale hint wording remains separately open in (j.4); this provenance
answer survives retirement of both the inventory and execution plan.

**KL24 (2026-12-02)** changed only the `LEGAL EDIT HINT` wording. The two keys, the `.instant()`
assembly and the `onLangChange` rebuild are untouched, so the cold-load provenance above still holds.

---

## (k) REMAINING VISUAL AND FUNCTIONAL VERIFICATION GAPS

### (k.1) Screenshot counts do not establish the full interaction / density matrix

**KL01 current classification:** broader visual/browser-support coverage remains incomplete in
KL02/KL36. B12/E1 already exercised the Linux desktop, including 800×600 interactions; the final
sentence of the historical RISK below is superseded. These bounded records do not establish the
full route/theme/accent/density matrix or macOS/Windows support.

Remediation: [KL36](#kl36-impl) truthful matrix and 800×600 interaction evidence, delivered 2026-12-04; [KL02](#kl02) support scope.

- **WHAT.** The original Phase 2.7/8 contract covered six route states at 375/800/1440 px, light/dark,
  at least two accents, and density evaluation at Electron's **800×600** window size. Pilot sign-off
  was recorded as approved, 72 after-shots were captured, and Phase 13 explicitly used a reduced
  10-shot pass at 1440×900. None of those records should be rewritten as "never attempted".
  However, `e2e/capture-after-shots.cjs:51` fixes height at **900**, and its empty-storage redirect
  branch (`:104-129`) never applies the named theme/accent: those filenames label the same default
  Settings state, not four different theme states. Static captures do not demonstrate dropdown,
  expanded-form or save/cancel interactions at 800×600.
- **WHY ACCEPTED.** The migration closed with recorded pilot approval and the user-approved reduced
  final pass. This is a remaining coverage gap, not a revoked sign-off or proof of a new UI defect.
- **RISK.** Compact-window usability and interactions may be missed even when every PNG exists;
  filename/count-based claims can overstate theme coverage. Accepted appearance defects remain in
  (i), and actual Electron launch / `file://` chunk loading remain unverified in (f).
- **WHAT WOULD CHANGE THE DECISION.** A dedicated browser pass covering the six route states and
  requested widths, light/dark and two accents where settings exist, plus actual 800×600
  interactions with expanded creator forms, dropdowns, persistence and cancel. Check the
  empty-storage redirect as the default state, not as falsely labelled theme/accent variants.

### (k.2) Vacuous timezone/collision/export checks — REPLACED by real guards (2026-11-10)

Remediation: [KL01](#kl01) preserves history; affected task gates and [KL39](#kl39) retain/extend guards.

P1W removed the conditional timezone bypass, replaced the assertion-free collision placeholder with a
bounded real exclusion setup (date and reason), and made the download assertions read the ICS content.
It also required real save/reload persistence and a fixed-date `DAILY COUNT 3` export, and verified
Settings metadata plus Material date labels in both locales. The guards are now 22 E2E executions on
both server projects, and the nine deliberate negative controls show they die when the behaviour they
describe is broken. Historical 16/0 is no longer cited as a gate. The broader visual matrix in (k.1)
and the audit in (k.3) remain separate follow-ups.

### (k.3) General test-coverage and dead-code audit remains parked

Remediation: [KL06](#kl06), [KL07](#kl07), with individually approved follow-ups for new findings.

**KL06 update — 2026-11-20:** bounded rendered positive/invalid export coverage is implemented and
verified and accepted. It is not a general coverage/dead-code audit; KL07 remains unapproved.
The historical option-C decision below is superseded only for KL06's named test scope.

- **WHAT.** The retired local handoff recorded a broader test-coverage/dead-code audit in addition to
  the individual red tests and E2E gaps above. No completed general audit is recorded. Phase 7's
  scoped deletion of known dead code is not evidence that the entire application has been audited.
- **WHY ACCEPTED.** The user must initiate and scope the coverage review. The `saveText` option C
  decision in (a.3) is one input, not authorization to delete tests or application code now; the user
  may reconsider option A or widen the review.
- **RISK.** Untested behaviour, vacuous assertions and unreachable code may remain outside the known
  findings. This is an outstanding review obligation, not a claim that unspecified code is defective.
- **WHAT WOULD CHANGE THE DECISION.** A user-authorized audit with non-vacuous behaviour coverage and
  evidence for each dead-code candidate. Any approved test changes must explicitly update the
  recorded baseline through Docker verification rather than silently dropping or skipping failures.

### (k.4) The Material 22 datepicker toggle icon rasterises differently (measured, not a defect)

Remediation: [KL36](#kl36-impl) preserved the bounded rendering interpretation without weakened assertions, delivered 2026-12-04.

- **WHAT.** The only artifact the A4 integration audit could not attribute to capture noise is
  `e2e-results/…-reason-and-EXDATE-in-de-server/exclusion-de.png`, 64,838 B under I2 and 64,475 B
  under Angular 22. A pixel diff of the two PNGs confines the whole difference to the **40×40 px
  Material datepicker toggle-icon box** at (1073,1063): **324 of 1,922,984 pixels** differ, the
  largest channel delta is **20/255**, and no pixel moves more than 32 levels. Field content, labels,
  dates, borders and layout are identical.
- **WHY ACCEPTED.** Each image is reproducible per image (`e2e-control-results` reproduces the A4
  bytes, `e2e-base-control-results` reproduces the I2 bytes), so this is a deterministic rendering
  change inside Material's own icon rasterisation, not a layout or data regression. The dev-page
  capture of the same test differs between two runs of the *same* image, which is why only the
  server-side capture is treated as layer-attributable.
- **RISK.** Byte-level screenshot comparison of Material datepicker captures will keep failing across
  this layer boundary. Do not treat a small PNG delta in that region as a functional regression, and
  do not "fix" it by loosening a capture assertion.
- **WHAT WOULD CHANGE THE DECISION.** A Material release that changes the icon again, or a capture
  whose diff leaves that box (size, position or text change indicates a real regression and must be
  investigated).

---

## (l) MACOS PACKAGING ACCEPTANCE — DEFERRED, RUNS INTERACTIVELY WITH THE USER

Remediation: [M1](#m1), retaining the existing identifier, deferral and separate native/user approval gate.

> **Relocated 2026-11-11** from the upgrade board's §4, where it was task **M1**, at the user's
> request to move it here and deal with it later. The board itself was retired the same day. The
> identifier **M1** is kept so the B12/E1/E2/R1/R2 records that name it stay readable in Git history
> and in `docs/TESTING_GUIDE.md` §4. Nothing about the task changed in the move, and no earlier
> approval carries over to it.

- **WHAT.** The macOS target of the electron manifest has never been built, installed or launched. B12
  covered Linux only, and `electron-builder`'s macOS targets need a macOS host, so this cannot be
  measured in the Linux arm64 container — the same reason Windows is unverified (see (d.6)). The
  unmeasured scope: build the manifest's macOS target (`dmg`, arm64 first; universal only if asked),
  install or mount the artifact, launch it, and confirm that `app://duely` serves the routes exactly as
  it does on Linux — the five route states plus the empty-storage redirect and both locales — together
  with the base resolution that closes (i.9). The sandbox/entitlement state, the code-signing and
  notarization status, and what Gatekeeper does with an unsigned build are all unrecorded.
- **WHY ACCEPTED.** macOS distribution is not a supported claim, so the missing evidence is not a
  contradiction in the record. No approval authorizes the work, and the Linux container is the wrong
  host: a cross-build would produce a weaker artifact and a weaker claim than running it properly later.
  This is a separate platform verification, not a closure gate, so E2 and the numbered upgrade sequence
  closed without it.
- **RISK.** The configuration can be read as support that has never been observed —
  `electron/package.json`'s target list, the `app://duely` protocol registration and the root base href
  all look complete. An unsigned build will very likely be refused by Gatekeeper, and macOS
  entitlements may behave differently from the Linux sandbox measured at `Seccomp: 2` /
  `NoNewPrivs: 1`. Those behaviours are unknown, not known-good.
- **WHAT WOULD CHANGE THE DECISION.** An explicit request to start, on the user's macOS machine with
  the user present: the user starts and observes each build and launch, and the coordinator records the
  output, step by step, in conversation. Capture `codesign --verify`, `spctl --assess` and the launch
  output verbatim; do not summarise them into a pass. **Exit:** either a launched macOS artifact with
  its limits recorded, or an explicit statement that macOS distribution stays unsupported. Do not claim
  macOS support from configuration alone, do not cross-build macOS artifacts in a Linux container, and
  do not let this task block anything else.

---

## (m) THE 2026-11-11 DEPENDENCY CYCLE — CLOSED, AND WHAT STAYS HELD

The Angular 20 → 22 cycle ran from P0 to R2 and closed on 2026-11-11. Its task board
(`docs/TODO_UPGRADES.md`) was retired with it; the measured gate record is in
`docs/TESTING_GUIDE.md` §4. The closing baseline is **16/16 gates at the expected status** — units
**2F/131P (133)** with exactly the two accepted names, Europe/Berlin **1F/23P (24)**, E2E **22/0**
twice, lint **0E/7W** — so the suite is *not* green and must not be described as such. The two names
are the 2032 holiday oracle in (a.2) and `CreatorComponent.saveText` under option C in (a.3).

**Superseding KL06 inventory — 2026-11-20 (verified and accepted):** the unchanged accepted-I3
baseline reproduced exactly at 2 failed/152 passed/154 total. Realistic rendered positive export now
passes, with one additional maxlength invalid test: **1 failed/154 passed/155 total**. The sole failure
is `client/app/DatesAndCollisions/CollisionDetector.spec.ts > CollisionDetector > should return all holidays of Lower Saxony and the city of Augsburg in Bavaria of the year 2032`.
The existing positive Creator test was repaired, not renamed, deleted or skipped. Lint stays at
**2 errors/7 warnings**, with App/Creator OnPush diagnostics still OPEN; the earlier 0E/7W above is the
dated dependency-closure measurement. [KL06 evidence](#kl06-evidence) owns the new measured gates;
no fresh Europe/Berlin, E2E, desktop or security verification is implied.

Everything else the cycle repaired is recorded in (a), (b.11), (d.1), (d.4), (j.2) and (k.2). The
date-model boundary it established is documented in the code: `Appointment.start`/`end` stay native
`Date`s whose **UTC fields** carry the picked wall clock, and `client/app/shared/wall-clock.ts` is the
only converter between the wall-clock and instant views.

### (m.1) The peer-gated TypeScript hold

Remediation: Electron [KL17](#kl17), Sass [KL18](#kl18), peer-gated TypeScript [KL19](#kl19);
registry facts are rechecked when individually approved, not assumed permanently current. All three
are closed: KL17 and KL18 applied, and KL19 recorded the TypeScript hold together with the two peer
ceilings that produce it.

- **WHAT.** At closure, 43 of the 46 root-manifest entries, both `server/` entries and the `electron/`
  entry were at the newest published version. Three were not pulled: `electron` **45.2.3** (45.3.0
  published the day before), `sass` **1.108.1** (1.108.2 published that morning) and `typescript`
  **6.0.3**, whose 7.0.2 release is excluded by `@angular/build` 22.2.6's peer range
  `typescript: ">=6.0 <6.1"`. `electron-builder` 26.18.1 sits on the `v26` dist-tag and is *ahead* of
  `latest` (26.18.0), not behind. Node 26.13.0 is Active LTS ("Lithium") and `npm ls --all` reports
  0 problems with no invalid peer.
- **WHY ACCEPTED.** Each is a compatibility or evidence decision, not an oversight: an Electron bump
  changes the shipped deb and invalidates the desktop launch/packaging measurements, a `sass` bump
  moves the CSS the production build is pinned to byte-for-byte, and TypeScript cannot move until the
  build peer range does. Pulling them inside a security-only refresh would have required rerunning
  desktop and packaging evidence that refresh did not own.
- **RISK.** Two patch-level bug-fix releases stay unapplied, and this record must not be read as
  "everything is current". A later Electron bump has to re-measure the desktop and packaging evidence
  rather than reuse the B12/E1/E2/I4/R2 numbers.
- **WHAT WOULD CHANGE THE DECISION.** An authorized task per package: Electron with a rebuilt image, a
  relaunched `app://duely` window, a re-measured deb and a re-scanned container; `sass` with a
  byte-comparison of the production stylesheet plus the build gates; TypeScript when `@angular/build`
  widens its peer range.
- **UPDATE 2026-11-30 by KL17.** `electron` is no longer unpulled: the pin moved 45.2.3 → 45.5.0 with
  rebuilt, installed and launched debs on both Linux targets ([record](#kl17-impl)). `sass` and
  `typescript` keep their entries above unchanged.
- **UPDATE 2026-11-30 by KL18.** `sass` is no longer unpulled either: the pin moved 1.108.1 → 1.108.2
  and the emitted production CSS is byte-identical under both compilers ([record](#kl18-impl)).
  `typescript` keeps its entry above unchanged; it moves only when `@angular/build` widens its peer
  range.
- **UPDATE 2026-11-30 by KL19.** `typescript` is resolved as a measured hold rather than an omission
  ([record](#kl19-impl)): 7.0.2 is stable and is npm's `latest`, but `@angular/build`
  (22.2.6 **and** 22.3.0) and `@angular/compiler-cli` declare `>=6.0 <6.1`, and typescript-eslint
  8.73.0 caps at `>=4.8.4 <6.1.0`. npm refuses the install with ERESOLVE; the override that would
  bypass it is exactly what KL19's gate forbids. Nothing in the tree changed.

### (m.2) Linux packaging scope is the deb only

Remediation: [KL38](#kl38-impl) kept the deb-only scope and re-verified the deb on 2026-12-04,
[M1](#m1) macOS, [KL37](#kl37-defer) Windows (deferred 2026-12-04); configuration and historical artifact
existence do not establish verified support.

- **WHAT.** `electron/package.json` declares `build.linux.target: ["deb"]`. B12 measured an `arm64`
  AppImage as part of its one-off acceptance evidence (127,595,082 B, verified by `--appimage-extract`
  and an unpacked-tree launch, never by a FUSE mount). The user decided on 2026-11-10 that the project
  does not need AppImage packaging, and E1a then reduced the target to the deb. macOS is recorded in
  (l); Windows was never built, installed or launched.
- **WHY ACCEPTED.** The deb is the artifact every measured build ships — installed, payload read back,
  `postinst`-verified and launched — while the AppImage was never executed in its normal mounted form.
  Shipping an artifact whose acceptance is weaker than the deb's would overstate support.
- **RISK.** Anyone reading the older B12 output finds an AppImage that no current build produces.
  Linux arm64 in the container images is the only measured platform; no claim about macOS or Windows
  follows from `electron-builder` configuration.
- **WHAT WOULD CHANGE THE DECISION.** An explicit, per-platform packaging request that rebuilds and
  actually installs or mounts each artifact and repeats the route, locale and sandbox checks the deb
  received.
- **UPDATE 2026-12-04.** [KL38](#kl38-impl) re-examined the deb-only scope instead of assuming it. The
  two facts that decide it were measured, not quoted: this environment has no `/dev/fuse` and no
  `fusermount`, so an AppImage here could only be extracted — exactly the weaker acceptance the paragraph
  above rejects — and the deb in `dist/` was from 2026-11-11, two runtimes and four accepted tasks behind
  the tree. The scope was retained, the artifact rebuilt from `ca947d2` (97,137,736 B, `c3a4b9f5…`) and
  installed, launched and saved through the real dialogue: 7 route states with their own titles, both
  locales, `Seccomp: 2` on native arm64, 36/36 requests on `app://`, and four dialogue cases including a
  refused write that rejects. No second format exists, and this paragraph's "what would change the
  decision" is unchanged: a format is added only when one can be accepted in its normal form.

---

<a id="remediation-plan"></a>
## (n) APPROVED REMEDIATION PLAN — INDIVIDUAL TASK APPROVAL REQUIRED

**Published:** 2026-11-11. **Owner:** coordinator. **Task status:** KL01 is `DONE`,
execution and recorded baseline accepted by the user on 2026-11-11; its Git step is included in
this documentation checkpoint under separate explicit approval.
KL03's assessment is `DONE`, individually approved and accepted on 2026-11-20
[below](#kl03-evidence); remedy selection remains pending. KL06 has separate approval below;
KL07 and KL08 are `DONE`, verified and accepted; [KL02](#kl02-impl), [KL04](#kl04-impl) and
[KL05](#kl05) are `DONE` with their records; KL09–KL48 are accepted, and the retained M1 identifier
remains `PROPOSED`. [KL39](#kl39-impl) ran the final battery on 2026-12-04 and was accepted the same
day; [KL46](#kl46-impl) was implemented and accepted on 2026-12-05. The two tasks it left `PROPOSED` —
[KL45](#kl45), the audit delta, and [KL47](#kl47), the base refresh — were merged into [KL48](#kl48) by
the user's instruction of 2026-12-05 and are superseded by it; [KL48](#kl48-impl) was implemented,
measured and accepted the same day. [KL49](#kl49) was diagnosed and implemented the same day: it traced
the browser gate's red case to a single race between the product's rewrite of a picker and the test's
bulk insert, and the gate answer — test-side synchronisation adopted, the upstream report drafted from
the same evidence, the wrapper remedy left as [KL51](#kl51), the dated tolerance refused — put one
helper and thirteen calls into `e2e/app.e2e.spec.ts`, against which the twelve wall-clock cases came
out 5 of 5 isolated runs green where the baseline lost 3, KL26's round trip 80 of 80 where it lost 1,
and two full suites exit 0; it was accepted the same day on *"I accept KL49, please commit and push"*.
[KL51](#kl51) is the one task AHEAD holds.
[KL50](#kl50) followed the same day
on *"Please implement Option D"* and was accepted on *"I accept KL50. Please commit and push"*: the base
digests left `docker-compose.yml` and the Dockerfile's tag defaults are now the bases.
The existing macOS acceptance remains deferred until separately approved.
The separately approved [KL03-L1](#kl03-l1) config repair is `DONE`: implemented, verified and accepted
on 2026-11-20, with six diagnostics OPEN at that checkpoint and no dependency or repair Git authority.
[KL03-L1-D1's assessment](#kl03-l1-d1-assessment) is DONE and accepted; the separately approved
[KL03-L1-D1-I1 implementation](#kl03-l1-d1-i1) is DONE and accepted for About/NotFound.
The authorized six-file checkpoint succeeded as `c77b853`, activating I2's separate approval.
[KL03-L1-D1-I2](#kl03-l1-d1-i2) is DONE and accepted.
[KL03-L1-D1-I3](#kl03-l1-d1-i3) is DONE and accepted for Settings.
[KL06](#kl06) and [KL03-L1-D1-I4](#kl03-l1-d1-i4) are DONE, verified and accepted.
The separately approved [KL03-L1-D1-I5](#kl03-l1-d1-i5) is DONE, verified and accepted.
Its measured App-only strategy change removes the last strategy lint error without a policy exception.
The accepted I2/I3/KL06/I4/I5 changes and KL07/KL08 records are included in the all-current-changes
checkpoint separately authorized below; no push or successor execution is authorized.
This section is the sole execution register for this remediation plan. Existing sections (a)–(m)
remain the historical/risk record, and their plan links do not declare an issue fixed.

### Authorization boundary and decisions already received

The original approval authorized documenting this plan **only**; publication did not start any
remediation task. On 2026-11-11 the user separately requested: "Please start working on KL01 or ask
me, if you need any decision beforehand." This authorized KL01's factual reconciliation and Docker
baseline acceptance workflow, without behavioral or dependency changes. It did not authorize a
successor, staging, commit or push. The published plan and KL01 documentation were held
uncommitted until the separate Git approval recorded below.

**KL01 acceptance — 2026-11-11:** the user stated, "I approve KL01." The factual reconciliation
and recorded expected-red baseline are accepted; KL01 is complete. This was not a new security
risk waiver or authority to stage, commit, push or start a successor. The Git step was initially deferred.

**Documentation Git checkpoint — 2026-11-11:** the user stated, "Please commit the current status."
This separately authorizes staging and committing only `docs/2026_KNOWN_LIMITATIONS.md` and
`docs/TESTING_GUIDE.md`, including the earlier plan publication, accepted KL01 record and audit-plan
amendment. This checkpoint closes KL01's deferred Git step. Local evidence under `.git` remains
preserved but outside the commit; the two documents carry the portable summary. No push, successor
execution, dependency change or new security risk waiver is authorized. Work remains paused.

**Audit-plan amendment — 2026-11-11:** the user requested explicit treatment of the 18 npm
package findings, including the 3 production findings, and closer examination of downgrade
consequences and alternatives. That request authorized the plan amendment and bounded read-only
planning checks only, not KL03/KL05/KL13/KL14 execution, candidate installs, dependency changes or
Git operations. The later Git checkpoint above includes this amendment. At amendment, KL01 was
ready for acceptance; it has since been accepted as recorded
above. Its baseline and earlier preservation checks describe the pre-amendment state, not
unchanged successor blocks after this authorized edit.

**KL03 assessment authorization — 2026-11-20:** after requesting continuation, the user selected
"KL03 assessment (Recommended)": refresh security findings in Docker, compare alternatives and
downgrade consequences, and document the assessment. Disposable candidate resolution/reproduction
is within KL03; main-tree dependency changes, implementation successors and Git operations are not.
At authorization, remedy recommendations, task acceptance and any residual-risk decisions remained
pending. Only this register is edited; new local evidence is retained under
`.git/duely-batch-20261120/kl03/`.

**KL03 assessment acceptance — 2026-11-20:** the user stated, "I do accept the KL03 assesment."
KL03's assessment is accepted and complete, including its documented verification limitations and
unresolved findings. This does not select or implement a remedy, accept residual security risk or
validate the mismatched scanner target. KL04/KL05, the Angular-lint follow-up and all other successors
remained separately gated at assessment acceptance. That acceptance authorized no staging, commit,
push or successor work; the later independent approvals below supersede only their named scopes.

**KL03 documentation Git checkpoint — 2026-11-20:** the user stated, "Commit the accepted KL03
documentation only; do not push." Only `docs/2026_KNOWN_LIMITATIONS.md` was staged and committed as
`48f11f7` (`docs: record accepted KL03 security assessment`), before the lint repair began. The
checkpoint changed one tracked file, preserved hooks and local evidence, and was not pushed. It
includes the accepted assessment and its limitations, not the subsequent KL03-L1 work.

**KL03-L1 authorization — 2026-11-20:** the user stated, "Approve KL03-L1 Angular lint repair,
without dependency changes or Git operations." This separately approves restoring the intended
recommended rule maps, Docker verification and its durable result record. It does not authorize
application change-detection changes, rule suppression, dependency upgrades, staging or committing
the repair. Those config/documentation changes remain unstaged and uncommitted; no successor starts.

**KL03-L1 acceptance — 2026-11-20:** in response to the config-only repair acceptance question,
the user stated, "I do accept." KL03-L1 is accepted and complete, with the six Eager-strategy
diagnostics explicitly left OPEN for a separate decision. This does not make repository lint green,
authorize change-detection edits or rule suppression, select a dependency remedy, grant a security
risk waiver or authorize any repair Git step. Work remained paused until the separate assessment
approval below; no diagnostic-remediation successor was authorized by config acceptance.

**KL03-L1-D1 assessment authorization — 2026-11-20:** the user stated, "Approve the read-only KL03-L1-D1 assessment and documentation. No application, lint-policy, dependency or Git changes."
This authorizes source/history/published-source inspection and this durable assessment only. It does
not select OnPush migration, an Eager exception, dependency changes, staging, commit or push.
All six findings were OPEN while the assessment awaited acceptance; approval is not result acceptance.
The subsequent D1 acceptance and bounded I1 authorization are recorded next.
New evidence is exclusively written under `.git/duely-batch-20261120/kl03-l1-d1/`.

**D1 acceptance and I1 authorization — 2026-11-20:** the user stated, "I accept this assessment and approve KL03-L1-D1-I1".
The read-only D1 assessment is accepted and complete. This separately authorizes explicit OnPush
for About and NotFound, targeted rendered translation/navigation regression tests, isolated Docker
gates/negative controls and the durable result record. It does not authorize changing App, Creator,
Legal or Settings, dependencies, lint policy or date/form contracts. No staging, commit or push is
authorized for I1; acceptance of a task does not grant its Git step. New evidence is exclusively
written under `.git/duely-batch-20261120/kl03-l1-d1-i1/`; older evidence remains preserved.

**I1 acceptance, checkpoint and conditional I2 authorization — 2026-11-20:** the user stated,
"I accept KL03-L1-D1-I1. Please commit your changes. After that commit, I approve KL03-L1-D1-I2."
I1 is accepted and complete. The authorized six-file checkpoint includes the previously accepted
`eslint.config.js` repair, About/NotFound component/spec changes and this accepted result record.
No push is requested. I2 starts only after the checkpoint succeeds, and authorizes Legal source/spec,
notification-aware OnPush, mounted translation/load/teardown tests, isolated Docker gates/negative
controls and documentation. Other components, dependencies, lint policy and date/form/export
contracts remain outside its scope. No commit or push is authorized for subsequent I2 changes.

**Checkpoint completion / active I2 authorization — 2026-11-20:** the six-file checkpoint succeeded as
`c77b8539913179fef583bd2ced35ec246bb64648`
(`fix: repair Angular lint presets and migrate presentational pages`). The tracked worktree was clean
immediately afterward; no push occurred. This satisfies the user's condition before I2 began.
Earlier unstaged/uncommitted KL03-L1 and I1 statements describe their original checkpoints, not the
current Git state. I2's Legal-only implementation and result record below remain unstaged/uncommitted;
no staging, commit, push or successor execution follows from verification or acceptance alone.

**I2 acceptance / I3 authorization — 2026-11-20:** the user stated,
"I accept KL03-L1-D1-I2 and approve accept KL03-L1-D1-I3."
I2 is accepted and complete. This separately approves I3's existing Settings-only characterization,
OnPush/necessary notifications, rendered cascade/persistence guards, isolated Docker gates/controls
and durable result record. The extra word "accept" does not declare the not-yet-executed I3 result
accepted. Preserve current cascade, storage, translation, theme and navigation contracts; stop on
behavior-contract conflicts. No holiday-backend/cascade cleanup, other component, dependency,
lint-policy, date/form/export or Git change is authorized. I4/I5 and KL06 remain separately gated;
KL06 must precede I4. New evidence is exclusively written under
`.git/duely-batch-20261120/kl03-l1-d1-i3/`, preserving accepted I2 sources and prior evidence.

**I3 acceptance / KL06 authorization — 2026-11-20:** the user stated,
"I accept KL03-L1-D1-I3 and I approve KL06."
I3 is accepted and complete. This separately approves KL06's existing realistic positive export-test
scope: drive the actual rendered form through validation/generation/saving, retain invalid coverage,
use the component's injector, assert filename/MIME/content at their real boundaries, and run isolated
Docker gates/negative controls with this durable record. No production revalidation or fixture-versus-
product contract change is authorized; stop and ask if one is necessary. I4/I5, KL07 and other successors
remain unapproved. No staging, commit or push is authorized for KL06 or the accepted I2/I3 changes.
New evidence is exclusively written under `.git/duely-batch-20261120/kl06/`; previous evidence and
accepted source changes remain preserved.

**KL06 acceptance / I4 authorization — 2026-11-20:** the user stated,
"I accept KL06 and approve KL03-L1-D1-I4."
KL06 is accepted and complete. This separately approves I4's Creator source/spec characterization,
explicit OnPush with necessary async-initialization notification, real routed startup and child-flow
regression guards, Docker gates/negative controls and this durable record. Retain KL06's existing
realistic export/invalid guards and the current shared arrays, forms, visibility, collision, translation
and date/export contracts. No production revalidation, dual-binding removal, child-component repair,
zone-provider change, dependency/lint-policy change, staging, commit or push is authorized. Stop and
ask on a behavior-contract conflict. I5, KL07/KL12 and other successors remain unapproved.
New evidence uses exclusive writes under `.git/duely-batch-20261120/kl03-l1-d1-i4/`; accepted I2/I3/KL06
sources and all earlier evidence are protected. Entry capture passed with **12,042** protected hashes,
original Creator source/spec and the pre-acceptance KL06 document, before any I4 edits.

**KL08 acceptance / all-current-changes Git checkpoint — 2026-11-20:** the user stated,
"I accept KL08. Please commit all current changes." KL08's D1–D16 decision record is accepted and
complete. This separately authorizes staging and committing the nine current tracked changes:
App, Creator, Legal and Settings component/source-spec pairs, plus this register. The checkpoint
includes the accepted I2/I3/KL06/I4/I5 implementations/tests, KL07 audit and KL08 contract decisions;
it is not date/recurrence implementation. Earlier unstaged/uncommitted and Git-unapproved statements
describe their historical task checkpoints and are superseded only for these nine files.
The sealed pre-acceptance KL08 evidence remains immutable under `.git/duely-batch-20261120/kl08/`;
new `acceptance-commit-*.json` records distinguish acceptance/documentation and authorized index/HEAD
transitions from preservation drift. Normal Git hooks remain enabled. Personal notes, unrelated
files, dependencies/configuration and prior evidence remain untouched and outside staging. No push,
KL09-A1 or KL09/KL10/KL11 execution, export backend or VTIMEZONE selection is authorized.

Motto: **Keep stability, currency, and security in balance.** Severity, exposure, user-visible
correctness and dependency impact precede cosmetic modernization or chasing the newest version.

- The planning direction selected realistic positive CreatorComponent export coverage, not deletion
  under old option C. KL06's separately approved implementation is now verified and accepted;
  that bounded result does not authorize a general coverage audit.
- Keep Electron. A Tauri comparison or migration is outside this plan unless the user reopens it.
- Present concrete timezone/collision examples before asking for the replacement time contract.
- UNTIL-day behavior was chosen in KL08 (D5/D15); implementation remains separately gated.
- Other behavior, dependency, branding, platform and acceptance-policy choices remain explicit
  task gates. Recommendations are not approvals.

### Execution, attention and commit contract

Each task has a status, owner, dependencies, sources, decision gate, scope, exit/evidence, attention
trigger and commit step. The coordinator owns approvals, integration, manifests and provisioning.
An approved task includes only its named scope and acceptance workflow. Nothing starts because it
is next in the register. Every task-ending response recommends a concrete next step, clearly
separated from authorized execution, as requested by the user on 2026-11-20. After completion,
stop and request approval for any successor.

Independent read-only investigations or disjoint source candidates may run in parallel only in a
named, approved batch. Shared-source changes and provisioning stay serialized. Any separately
defined integration task requires separate approval. Agents do not launch successors.

All installation, tests, lint, type checks, builds, audits, scanners and automated browser/desktop
checks run in approved Docker containers. A missing daemon is a blocker, not permission for a host
fallback. M1 and Windows work need an explicit native-platform execution exception or remain
blocked; user-operated native acceptance is distinguished from automated Docker evidence. Audio
notification, source editing and ordinary Git inspection are not build execution.

The **Attention** field in every task means: play `afplay /Users/heg20/Downloads/icq-message.wav`
when approval, a decision or help with a blocker is actually required, and explain the needed
response. Routine progress and completion alone remain silent. If that sound is unavailable, use a
system sound and report the missing configured path.

The **Commit** field in every task is conditional on explicit approval including that Git step and
accepted task gates. Commit only the task's resulting source, tests, configuration and durable
summary; preserve unrelated work and hooks, and do not push. Decision-only, accepted or deferred
outcomes commit their documentation changes, not an empty implementation commit. If approval
excludes or leaves Git authority unclear, ask before staging or committing.

Preserve captures, earlier evidence and historical measurements. Record observations separately
from hypotheses and new decisions. Do not skip failing tests, rewrite fixtures to match the
implementation, suppress diagnostics, widen budgets or weaken assertions merely to pass a gate.

### Why these things come first

1. **Trustworthy facts and safety nets:** separate repaired history from current limitations and
   restore positive export coverage before behavioral refactors.
2. **Security triage and bounded mitigation:** assess runtime-image exposure early; findings are
   not automatically harmless because they are outside the application's npm tree.
3. **Date contracts:** collision meaning, event versus host timezone, UNTIL, all-day boundaries and
   recurrence/exclusion horizons govern multiple UI and export fixes.
4. **Holiday backend:** decide the backend before optimizing its Moment/deepmerge/CJS footprint,
   construction ownership, loading and timezone data.
5. **Forms and async boundaries:** explicit state/validation ownership precedes asynchronous
   holiday loading and native save completion.
6. **Browser, accessibility and theme policy:** targets and standards determine picker, contrast
   and verification choices.
7. **Final packaging evidence:** package updates receive immediate acceptance; final platform
   checks follow relevant client/storage changes. Optional platforms do not block web/Linux fixes.

Task IDs are stable references, not a mandatory execution sequence. Independent low-risk scopes
may proceed early only after their own approval and focused verification.

<a id="audit-remediation"></a>
### Explicit npm audit remediation and downgrade assessment

**Required outcome:** address every one of KL01's **18 package findings: 15 moderate development
findings and 3 low production findings**. The production three are included in the 18, not three
additional vulnerabilities. npm propagates the two root advisories through dependent packages;
remediating a root must account for every affected instance and propagated finding, not just totals.
This is remediation work with explicit owners and approval gates, not automatic acceptance of the
residual findings or a promise that a safe zero-finding solution already exists.

**Current-count qualification — KL03, 2026-11-20:** 18 is the preserved KL01 package-finding
baseline, not the current audit total. Its [18-row disposition ledger](#kl03-evidence) accounts for
four registry/advisory-only removals and fourteen findings still reported in the unchanged tree.
Withdrawn advisory identities are recorded as withdrawn, not silently repaired or deferred. The
requirements below continue to govern every still-active finding and any proposed dependency change.

| Root advisory and baseline package findings | Assessment and implementation ownership |
|---|---|
| `minimatch`, `GHSA-g3hv-75wg-m249`, globparts-amplification denial of service: `@electron/universal`, `@eslint/config-array`, `@eslint/js`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript-eslint/type-utils`, `@typescript-eslint/typescript-estree`, `@typescript-eslint/utils`, `app-builder-lib`, `dmg-builder`, `electron-builder`, `electron-builder-squirrel-windows`, `eslint`, `minimatch`, `typescript-eslint` (15 moderate, development scope). | [KL03](#kl03) maps versions, callers and input trust; [KL05](#kl05) implements approved tooling remedies. [KL19](#kl19) supplies compatibility constraints, not an automatic framework rollback. Packager changes need renewed Linux package evidence; [KL17](#kl17) applies only if an Electron runtime change is separately selected. |
| `deepmerge`, `GHSA-gcqx-w48m-w2h4`, prototype poisoning of returned objects: `date-holidays`, `date-holidays-parser`, `deepmerge` (3 low, present in full and production audits). | [KL03](#kl03) assesses reachability and remedy choices; [KL13](#kl13) selects the holiday-chain remedy; [KL14](#kl14) implements it. [KL04](#kl04) may reduce unnecessary server-installed dependencies, but must not mislabel their removal from an image as a browser/Electron holiday-backend fix. |

**Current-count qualification — KL05, 2026-11-27:** both audits now report zero findings
(`{"info":0,"low":0,"moderate":0,"high":0,"critical":0}`), production scope included. Of the fifteen
moderate rows, eight closed with the lint pair and six with two scoped packager overrides; the fifteenth,
`@eslint/js`, was not reported in the tree measured before either change. The three low `deepmerge` rows
were withdrawn rather than repaired. This is a measured count of one tree, not a claim that the advisory
class is gone everywhere.

**Current-count qualification — KL39, 2026-12-04:** the same tree reports **four** findings again, none
of them a reversal of the eighteen rows. The full-scope audit returns
`{"info":0,"low":0,"moderate":1,"high":2,"critical":1}` and `--omit=dev` returns zero. Every
package named below holds the version it held at [KL05](#kl05)'s closure: five later lockfile commits
(`30e498e`, `3ee00e1`, `137d86f`, `76be4a6`, `efbc5b4`) do not move one of them, so this is the registry
publishing new advisories against an unchanged tree, not a later change reopening a closed row.

| Package | Version | Severity | Affected range measured | Parent routes |
| --- | --- | --- | --- | --- |
| `cross-spawn` | 7.0.6 | critical, with two further high advisories | `7.0.0 - 7.1.0` | `builder-util`, `eslint`, `@malept/cross-spawn-promise` |
| `glob` | 14.0.4 | moderate | `13.0.5 - 14.0.5` | `@electron/asar`, `@electron/universal`'s asar, `rimraf` |
| `minimatch` (under `glob`) | 11.0.5 | high, with two further moderate advisories | `7.4.0 - 11.0.7` | `glob` |
| `tar` | 7.5.22 | high, across 20 advisories | `<= 8.0.1` at package level; no advisory is fixed below 8.0.2 | `app-builder-lib` 26.18.1, `node-gyp` |

Two of the four sit inside this register's own remedy: the `overrides` that closed KL05 pin
`glob ^14.0.4` and `tar ^7.5.22`, and both pins are now inside an advisory range. That is why KL05's
stated revisit trigger — a parent release whose own range is `^11` — never fired while the finding
returned: the trigger watched for a better parent, and the advisory database did the changing. The
effective baseline identity moved with the tree and is now root manifest `64ffb0fc…` and root lock
`8c9e3dc7…`, replacing the `79c5d95a…`/`b1ba0291…` pair KL03 recorded; ownership of the active advisory
class moves to [KL45](#kl45), while the eighteen rows keep their authors as provenance.

**What the standard remedy does, measured rather than assumed.** In a copy of the tree,
`npm audit fix` takes the count from **4 to 7**: it lifts `cross-spawn`, `glob` and `tar` within their
ranges, leaves `glob`'s nested `minimatch` at 11.0.5, and re-resolves the packaging parents onto a `tar`
that is still below 8.0.0, which is what promotes `app-builder-lib`, `dmg-builder`, `electron-builder` and
`electron-builder-squirrel-windows` to findings of their own. Its proposed repair for that chain is
`electron-builder` 26.18.1 → 26.18.0 — a downgrade to the registry's `latest` tag from a pin that is one
release ahead of it. A blind fix is therefore not a remedy here; it is a larger finding set plus a
downgrade, and both are exactly what this section forbids without comparison.

**Two candidates, measured in resolution only.** C = `cross-spawn ^7.1.2`, `glob ^14.0.7`, one global
`minimatch 11.0.9` and `tar` unchanged, resolves cleanly and leaves **1** finding (`tar`). D = C plus
`tar ^8.1.2` resolves cleanly and leaves **0**, but 8.x is outside every parent's declared `^7.5.7` and no
packaging run has been made with it, so its effect on electron-builder is unknown. Neither is applied:
D is a global major override, which this section permits only after the compared consequences the
[KL05](#kl05) gate requires, and the gate answer was to open a task instead.

**Disposition — pending, not closed.** The four identities are owned by [KL45](#kl45) under
coordinator ownership, with the same alternatives comparison this section requires before any override,
major bump or downgrade. **The audit remediation is not complete while they stand**, and this register
records that here rather than in a footnote: the eighteen original rows are accounted for, the new
identities are not, and a lower count on one scope does not offset a higher one on another.

**Standing watch item for the eighteen rows.** None of the eighteen is reopened by this measurement, and
none needs a new disposition. Their watch item is dated: re-read this section **before the next
release-packaging run** and **whenever an advisory names a version this project holds by override**,
because that second condition is what produced this qualification. Owner: coordinator, who must present
the two candidates above and the `npm audit fix` measurement before any change is proposed. The row
owner of record stays KL05 for provenance; the active decision owner is KL45.

**Alternatives comparison required for each root advisory:** evaluate a fixed upstream release or
compatible parent upgrade; any verified supported backport; a narrowly scoped transitive override;
an owned reproducible security patch/fork; dependency replacement or removal where behavior permits;
and, only after comparing these, a supported older release. Assess security, compatibility, upkeep,
licences, release availability, migration cost and rollback for each candidate. Explain rejected or
unavailable choices with evidence. Monitoring/containment is a residual-risk option requiring explicit
user acceptance, not a repaired dependency. No blind `npm audit fix --force`, global major override,
audit suppression or unapproved downgrade is permitted.

**User hypothesis (unverified):** "If a downgrade is the only viable solution". npm's
`fixAvailable` proposals do not establish this. Before recommending a downgrade, demonstrate why
non-downgrade options are unavailable or less safe and present its complete consequences:

- Exact proposed versions across the affected parent/subpackages, supported engines/peers and
  support/deprecation status. Older-version selection must use current registry/advisory data.
- Lost features, bug/security fixes and data updates; API/configuration changes; additional
  transitive advisories and supply-chain/maintenance burden, not just removal of the target advisory.
- Tooling effects on Angular 22/TypeScript 6, flat-config loading, typed/template lint behavior and
  diagnostics. No ignored peers, weakened rules or compiler/framework cascade without a new decision.
- Packager effects on current Electron 45, Node 26, Linux arm64, configuration, bundled files,
  installer behavior, licences and app:// routing. Packager and embedded Electron versions are
  separate choices; macOS/Windows support cannot be inferred from Linux and remains separately gated.
- Holiday-library effects on APIs/types, country/state/region and multilingual coverage, corrected
  historical/future rules, required timezone/DST coverage, recurrence and EXDATE. Do not settle
  unresolved collision/UNTIL semantics or rewrite the independent 2032 data oracle as a side effect.
- Candidate-versus-baseline clean-install, full/production/image audits and behavioral evidence,
  new/removed findings by identity, a costed recommendation and a reproducible rollback path.

**Bounded planning observations — 2026-11-11, not candidate acceptance:** Docker-only `npm view`
metadata and the unchanged lock show:

- The minimatch advisory range is `>=7.0.0 <11.0.1`; affected lock instances are 9.0.9 and 10.2.6.
  Registry latest is 11.0.8, outside that range. The existing glob subtree already uses 11.0.5;
  that does not repair the other instances. Their parents declare `^9.0.3` or `^10.2.x`, so a
  lock-only update within those ranges cannot select 11.x. A parent upgrade, compatible narrow
  override or patch is a candidate for evaluation, not a proven drop-in solution or blanket safe pin.
- npm proposes ESLint/@eslint/js 9.39.5, typescript-eslint 8.36.0 and electron-builder 25.1.0.
  ESLint 9.39.5 is registry-deprecated as unsupported. typescript-eslint 8.36.0 peers require
  ESLint 8/9 and TypeScript `>=4.8.4 <5.9.0`, incompatible with current ESLint 10/TypeScript 6;
  the Angular build peer is `>=6.0 <6.1`, so there is no shared compiler range. angular-eslint
  22.6.0 itself permits ESLint 9 or 10; do not invent an Angular peer conflict for ESLint alone.
  The old packager's Node engine range alone does not establish Electron 45/package compatibility.
- Latest deepmerge remains 4.3.1, within the reported affected range; date-holidays 3.39.1 and
  parser 3.7.0 remain latest and the parser requires `deepmerge ^4.3.1`. No fixed simple upgrade
  was found in these metadata checks. npm's date-holidays 1.8.4 proposal changes the parser from
  3.x to `^1.5.0` and js-yaml from `^5.5.0` to `^3.14.0`; the resulting resolved tree, advisories,
  API/rule/data regressions and patch/replacement alternatives still need investigation.

The metadata check does not prove exploitability, patch/backport availability, equivalent behavior,
or that a proposed downgrade clears the complete resolved tree. Evidence is retained under
`.git/duely-batch-20261111/audit-plan/remedy-metadata.json`; advisory identities/counts come from
KL01's retained `final-run/audit-facts.json`. Recheck before execution; registry state can change.
No package was installed or changed, and no new audit/scanner or candidate build/test was run.

**Completion rule:** KL03 produces an 18-finding disposition ledger with installed/resolved paths,
root advisory, exposure, candidate comparison, selected remedy, implementation owner/task and
verification gates. Each entry stays open until its approved implementation is verified, or the
user explicitly accepts a documented deferral with mitigation and owner/revisit trigger. KL05 and
KL14 reconcile that ledger using before/after full, production-scope and actual-image audits plus
relevant emitted browser/Electron inventories. Patched-but-still-reported findings need the exact
patch hash, reproducible advisory regression/negative control and explicit user disposition; never
hide them or call an audit green. KL39 checks the complete ledger at closure. OS/base-image and
Electron embedded-runtime findings are separate KL03/KL04/KL17 surfaces, not part of these 18.

This amendment supersedes historical wording that treats npm's offered downgrade as the only
possible remedy, or categorically excludes examining a downgrade. It permits investigation and
recommendation under approved tasks, not automatic installation or a new risk waiver.

### Foundation and security

<a id="kl01"></a>
#### KL01 — Reconcile current facts and establish the execution baseline
- **Status:** DONE; execution and recorded baseline accepted 2026-11-11 ("I approve KL01."); Git step included in this separately authorized documentation checkpoint. **Owner:** coordinator. **Needs:** none. No successors authorized.
- **Sources:** Entire document, especially (a), (b.3/b.12–14), (d.1–6), (e), (f), (h.3–6), (i.9), (k.1), (m).
- **Decision gate:** Approve the baseline/factual-reconciliation scope; pause for unexplained differences.
- **Scope:** Label original descriptions and superseding addenda as repaired, current, decision-gated or conditional. Recheck source/configuration and gate procedures; reproduce the approved Docker baseline without behavioral changes. Assess old never-launched/file:// blockers, removed app Moment imports, R2's repaired Moment advisory, current ESLint-10 manifest versus old ESLint-9 wording, title feasibility, drifted line numbers and warning totals.
- **Exit/evidence:** Record revision/image identities, failing names, warnings, dependency tree, sizes and platform evidence. The recorded 2F/131P baseline is historical until reproduced. Preserve earlier evidence and explain discrepancies; plan links alone are not completed reconciliation.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or unexplained baseline discrepancies; explain the needed response.
- **Commit:** Included in this documentation checkpoint, separately authorized 2026-11-11 ("Please commit the current status."). Scope: this register and Testing Guide, including prior publication and audit-plan amendments. Preserve hooks and local evidence; no push or successor.

<a id="kl01-evidence"></a>
##### KL01 execution record — 2026-11-11

**Outcome:** DONE; factual reconciliation and the recorded baseline accepted by the user on
2026-11-11 ("I approve KL01."). Its separately approved Git step is included in this documentation
checkpoint; work remains paused without push or successor approval.
No behavior, dependency, manifest, configuration or test changed. Old measurements, repaired
history, prior publication and stopped attempts are retained. No successor started; baseline
acceptance does not resolve the remaining test failures or grant a new security risk waiver.

**Current classification and precedence.** The classifications below supersede live-sounding old
prose; the linked original/addendum records retain their dates and measurements. "Repaired" means
previous approved work, not a repair performed in KL01. "Current" does not imply a new risk waiver.
The issue-coverage ledger continues to map every entry to its separately approved follow-up.

| Record family | Current classification |
|---|---|
| (a.1), representation/hydration/start repairs in (a.4–8), (b.11), (d.4), (e) | Repaired/closed by earlier approved cycles; type, unit, build and E2E baseline reproduced. |
| (a.2), remaining UNTIL/all-day/horizon semantics in (a.4)/(h.3), (i.12.2) | Current, decision-gated contracts; raw holiday identity and occurrence timestamps are distinct. No policy or fixture changes. |
| (a.3), (k.3) | Current coverage debt; realistic positive export coverage selected for planning, not old option-C deletion. |
| (a.9–10), (b.1–10), (c), (d.2–3), (g), (h.1–4), (i) except (i.9), (j.1/3–4), (k.1/3) | Current limitations or retained choices; ownership/behavior/modernization/support decisions remain individually gated. Repaired subclaims take precedence as noted here and in their addenda. |
| (d.1) application imports, (d.6) R2 npm highs/Moment advisory | Repaired; zero application Moment imports. The upstream holiday Moment/CJS footprint and remaining advisories are current, not repaired by import removal. |
| (b.12–14) | Supported current configuration plus conditional upstream constraints; ESLint 10 already installed, Node-side resolution is node16, mock-hoisting workaround remains. No new upstream-fix probe was run. |
| (d.5–6), (m.1) | Current dependency/image risk or compatibility holds; npm audits refreshed, old container scan/registry currency retained as historical. KL03–KL05/KL17–KL19 own fresh decisions. |
| (f), (i.9), (m.2) | Linux app://duely launch/base/deb evidence already exists; old installer/never-launched/file:// blockers are superseded. Native save remains unimplemented and decision-gated. |
| (h.5–6), (j.2/5), (k.2) | Prior duplication/healthcheck/cold-load/guard repairs retained. The live locale change in (i.12.1) is delivered by [KL26](#kl26-impl). |
| (j.3 U5) | Feasible runtime title feature, delivered by [KL25](#kl25-impl); no longer a retention case. |
| (k.4) | Bounded historical Material rasterization evidence, not a layout defect or new full visual pass. |
| (f) Windows prerequisite, (l), (m.2) optional formats | Conditional/deferred platform work; configuration does not establish support. No native exception approved. |

**Fresh identity.** Revision `d47b59e2ac059d0c96250d07d491ba519677703d` on `dev-v2` (ahead one at
entry), with the earlier Known Limitations publication already unstaged. Docker 29.9.3; Node
26.13.0 / npm 11.20.0 on Linux arm64. Pinned development image:
`sha256:49ff3eb6511d27a8d7cfdcdab6754dbdd6c0ba584641714897dfcbf0224b9f8d`;
production image: `sha256:8097c30bb0c7395c08ea91825298887d528eb023fb358e3367b61db59ff17bf4`.
Workspace and both image locks have SHA-256
`b1ba02913604cca0838e4def31ce27e4223cb1b3b86eca0cc6611a1d38fd9c68`; root package.json is
`79c5d95a7e27fca8fb9b71e9517666ab559bc47eb77c2b9ae5c9ccd53becbe12`.
Retained direct installations match the lock. No install, image rebuild or host build/test execution occurred.

**Gates:** all sixteen reproduced R2's expected status: dependency tree 0/zero problems; app,
server, Electron, spec and E2E types 0; isolated server negative control 2/TS2322; lint 0/0E/7W;
UTC units 1/2F/131P (133, 18 files); focused Europe/Berlin 1/1F/23P (24); development/production
probes and distributions 0; Chromium dev/server E2E 0/22 passed twice (no skipped/flaky/failed).
This is an expected-red baseline, **not a green suite**. Full audit is exit 1/0C/0H/15M/3L = 18;
production scope and production image each exit 1/0C/0H/0M/3L = 3. The remaining lows are
`date-holidays` → parser → `deepmerge`; development moderates remain tooling-chain findings.
No new acceptance policy, downgrade, override or security remedy was applied.

The two exact failing names remain:

```
client/app/DatesAndCollisions/CollisionDetector.spec.ts > CollisionDetector > should return all holidays of Lower Saxony and the city of Augsburg in Bavaria of the year 2032
client/app/creator/creator.component.spec.ts > CreatorComponent > should call saveText and getICalString if input is valid
```

Canonical sorted newline-terminated SHA-256:
`18a9e5f4b3a02bc697f265cc14e2629f289c7abf79debe832d41ae2b73427b30`.
The holiday catalogue union passes; its collision-time comparison remains incompatible with the
retained host-local policy. The Creator test does not drive settled form validation after its model
edit and spies on a different service scope. No failing expectation or production behavior changed.

**Warning identities/current locations:** RouterTestingModule in About spec `13:34`, App spec
`27:17`, NotFound spec `13:37`, Settings spec `15:58`; `provideAnimationsAsync` at
`app.config.ts:59:5`; deprecated `saveAs` argument at `storage/electron-storage.service.ts:35:16`
and `storage/web-storage.service.ts:34:15`. Units emit 74 missing-icon messages, matching R2,
zero experimental storage warnings and zero NG0xxx/NG8xxx diagnostics. Production CommonJS
specifiers are `deepmerge`, `file-saver`, `moment-timezone`; development has none.

**Source/configuration reconciliation:** 65 TypeScript sources scanned, zero Moment imports,
18 client specs (seven with vi.spyOn), 127 EN/127 DE keys. Framework 22.2.5; build/CLI/Material/CDK
22.2.6; TypeScript 6.0.3; ESLint 10.14.0 / angular-eslint 22.6.0; Vitest 5.1.0 / jsdom 31.0.0;
Playwright 1.65.0 (browser metadata: Chromium revision 1254 / Chrome for Testing 158.0.8127.18);
Electron 45.2.3 (Node 24.22.2 / Chromium 156.0.8078.80). The TypeScript build peer remains `>=6.0 <6.1`. Angular's installed Title declaration exposes `setTitle()`; no runtime
title implementation was added. Current Holidays constructors are Settings `:62`, recurrence
settings `:103`, HolidayCatalogService `:38`; five HolidaysCountry aliases remain. Current
`MAT_DATE_LOCALE` factory is `app.config.ts:66–70`; native save IPC is `electron/main.ts:271–273`.
Other repaired date/form/public-method citations are reconciled in (a.3/9/10). Historical source
comments were not edited; they are not authoritative for the current lint/runtime configuration.

**Sizes and explained deltas:** development initial 5.54 MB; production initial **2,460,981 B**
(displayed 2.46 MB), zero budget warnings. Isolated transfer estimate is 399.78 kB versus R2's
399.85 kB. Both frozen-image and current-input `/app` controls reproduce R2's assets/index exactly;
the `/tmp`/symlink context changes generated names/symbols, not the total bytes or stylesheet.
The image differs from the workspace only in the wall-clock documentation comment and Apple's
`.gitignore` exclusions among selected non-Markdown inputs; transpilation and current-input `/app`
controls prove no executable delta. CSS SHA-256 remains
`0c637f9dd39bc30784b8c5ad15e0c60e1121d2d6a1e8bd36e2c8680ac58340da` (`styles-TLKQQXXL.css`).
Isolated server distribution: 2,739,779 B/29 files; Electron: 2,768,243 B/31 files. Server and
Electron Node bundles: 1,212 B/2,874 B. No new deb/package size is claimed.

**Production/platform limits:** a separate default-user control proves uid/gid 1000, HTTP 200 and
negative/positive readiness exits 1/0. Writable-evidence routes/audit inspection ran as root and
is not that non-root proof. Root, settings, bogus deep path, missing asset and license URL all
return the same 10,933 B index.html/200 with root base href. Actual parent-root license artifact:
56,795 B; HTTP fallback is not license delivery. Electron's Node-mode version probe is not a
GUI launch. Linux launch/deb evidence remains B12/E1/E2/R2 history; no new packaging, native
macOS/Windows, full visual/browser matrix or container scanner run occurred. Production base
layers 1–5 match E2; scanner databases can change, so historical rows are not newly measured or
a new risk waiver. KL03/KL04 own reassessment. M1/Windows remain conditional and separately gated.

**Evidence/preservation:** `.git/duely-batch-20261111/kl01/` retains identities, initial input
inventory/publication diff, all stopped attempts, `final-run/summary.json`, gate logs/codes,
normalized failure captures, audits, distribution inventory and both E2E trace trees;
`source-facts.json`, `asset-facts.json`, production audit/routes and default-user controls;
`build-input-discrepancy.json`, `build-context-input-control.json`, frozen/current `/app` build
controls/logs and `final-verification.json` / `final-document-verification.json`. Initial harness
stops (npm's symlink extraneous
classification, ANSI/soft-assert/project-prefix extraction) are explained and retained, not test
regressions. Completed gates were reused only after unchanged input-hash checks. Evidence under
`.git` is local/uncommitted; this durable summary and
[Testing Guide's KL01 record](TESTING_GUIDE.md#kl01-baseline) carry the portable result.
The workspace was read-only during baseline execution, preserving existing distributions/captures;
only the two scoped documentation files changed. At KL01 verification, the prior publication's
successor blocks were preserved; the subsequently authorized audit-plan amendment is recorded
separately above. Nothing was staged during baseline verification, and unrelated containers were
left running. No unexplained baseline delta remains. User acceptance and separate Git authority
have since been received; this documentation checkpoint closes the deferred Git step. No gate rerun
or successor was triggered by acceptance or this documentation-only commit.

<a id="kl02"></a>
#### KL02 — Decide browser and platform support, then encode the approved policy
- **Status:** DONE 2026-11-30 and committed with its [record](#kl02-impl); the Linux x64 commitment
  it recorded has its own [evidence record](#kl02-x64). **Owner:** coordinator.
  **Needs:** KL01's current evidence — satisfied.
- **Sources:** (b.6), (d.4/d.6), (f) Windows prerequisite, (l), (m.2); package.json, angular.json, playwright.config.ts, .gitignore.
- **Decision gate:** Ask which browser families/versions and desktop OS/architectures are commitments versus experimental targets. Separately ask about native exceptions for M1/Windows. Do not infer Safari support from Linux Playwright WebKit or Windows support from targets.
- **Scope:** Encode the approved tracked browser policy, inspect effective Angular targets, and provision approved Docker browser projects. Chromium-only and broader support are both valid choices.
- **Exit/evidence:** Separate support intent from verified support; record effective targets, actual tested matrix, unsupported environments and revisit triggers.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval, policy or environment decisions; explain the needed response.
- **Commit:** After approval and acceptance, commit approved targets, test configuration and support records under the commit contract.

<a id="kl02-impl"></a>
#### KL02 — A tracked browser policy, and what is actually verified (2026-11-30)

- **Status:** DONE 2026-11-30 and committed with this record. **Owner:** coordinator.
- **Authorization:** 2026-11-30 — "Please work on KL02." The entry's decision gate then took three
  selections: "Baseline target, Chromium verified (Recommended)", "Add Linux x64 as a commitment",
  and "Keep both deferred (Recommended)" for the M1/Windows native exceptions.
- **Decision taken:** the browser build target is the tracked Baseline query below, which is the set
  Angular already substituted; the only verified engine is Chromium; Linux x64 joins the committed
  desktop targets and stays explicitly unverified until an amd64 artifact is built, installed and
  launched; macOS and Windows keep their own gates.

**Measured before any change** (offline, `duely-kl12-gates:20261127`; `.git/duely-batch-20261130/kl02/`)

| Fact | Value |
| --- | --- |
| Tracked policy | none — `browserslist.findConfig` returns `undefined`, no manifest key, and `.browserslistrc` is gitignored |
| Effective build target | Angular 22.2.6 substitutes its own default: **164 entries** from `baseline widely available on 2026-05-07` |
| Resolved esbuild targets | `chrome119.0, edge119.0, firefox119.0, ios17.0, safari17.0` |
| Engines the lock pins | Playwright 1.65.0 — chromium 158.0.8127.18 (rev 1254), firefox 159.0 (rev 1572), webkit 27.2 (rev 2388) |
| Engines actually provisioned | Chromium only (`Dockerfile:110`), used by the two Chromium projects |
| Desktop runtime | Electron 45.2.3 embeds Chromium 156.0.8078.80; only a Linux arm64 deb was ever built |

**Product change**

- `package.json` gains `"browserslist": ["baseline widely available on 2026-05-07"]`. The tracked
  policy names the set the builder already computed, so it records the intent instead of moving it.
- `.gitignore` still ignores `.browserslistrc`, now with a comment saying why: a second, untracked
  source for the same policy is a trap, and the manifest is the one place to edit.
- `playwright.config.ts` keeps its two Chromium projects; its header now states the policy — build
  target versus verified engines, and that a Linux WebKit run would not be Safari evidence.
- **Unchanged:** dependencies, `package-lock.json`, the Dockerfile, the provisioned browsers and the
  project list. No browser was installed or removed.

**Verification** (one container, `--network none --pull never`; three runs of
`scripts/build.mjs --mode production --target server`)

| Build | `package.json` | Files | Total | Result |
| --- | --- | --- | --- | --- |
| `head` | as committed before this task | 31 | 2,748,695 B | baseline |
| `policy` | with the tracked query | 31 | 2,748,695 B | **0 files differ from `head`** |
| `head2` | `head` again | 31 | 2,748,695 B | **0 files differ from `head`** — the build is reproducible here |

- **The key reaches esbuild.** With `["safari 12"]` in the same place, the production build fails
  inside `zone.js`: `Transforming destructuring to the configured target environment ("safari12.0")
  is not supported yet`. A policy the builder ignored could not produce that error.
- **A correction to this task's own gate statement.** The gate said a narrower Chromium-only policy
  would change the emitted bytes and re-open the budgets. Measured: `["last 2 Chrome versions"]`
  resolves to `chrome156.0` and emits **the same 31 files, byte for byte**. Nothing in this tree needs
  downleveling between chrome 119 and chrome 156, so the choice was about intent and compatibility,
  not about the bundle. The measured result stands in place of the assumption.
- **Gates:** `eslint playwright.config.ts` exits 0; `npm ci --dry-run --omit=dev` against the
  untouched lock exits 0 after resolving 117 packages, so the new key does not desynchronise the
  lock, and `package-lock.json` has no diff. The root `tsconfig.json` is not a gate project — running
  it sweeps `*.spec.ts` without test types and reports pre-existing errors — so it was not used as one.

**Support intent versus verified support**

| Target | Status | Evidence |
| --- | --- | --- |
| Chromium, web build | verified engine | Playwright 1.65.0 Chromium 158.0.8127.18, the only engine any recorded E2E gate ran |
| Chromium, desktop | verified engine | Electron 45.2.3, Chromium 156.0.8078.80 |
| Linux arm64 deb | verified platform | B12/E1/E2/R2 built, installed, read back and launched it; not re-run here |
| Linux x64 deb | committed and verified under emulation | the [x64 record](#kl02-x64) built, installed, launched and read back an `amd64` deb under Rosetta on 2026-11-30; no native x64 machine was used |
| macOS | unsupported | [M1](#m1) stays deferred behind its own native, user-operated gate |
| Windows | unsupported | [KL37](#kl37-defer) closed as an explicit deferral on 2026-12-04, with a written trigger; no artifact exists |
| Firefox 119+ | build target only | pinned by the lock, never provisioned or run |
| Safari 17+ / iOS 17+ | build target only | no Apple engine was ever run; Linux WebKit would not be evidence |
| Edge 119+ | build target only | Chromium-based, but never run as Edge |

**Residual and required evidence, not a support claim**

- **Linux x64 is committed and has no evidence.** What it needs, under its own approval: an `amd64`
  deb built from this tree, `dpkg -i` in an amd64 environment, a launch under Xvfb, the five route
  states plus the empty-storage redirect and both locales, and the sandbox/entitlement read-back —
  with any CPU emulation named. Until then no Linux x64 claim is made anywhere.
- **Firefox and WebKit stay pinned but uninstalled.** Enabling them is a provisioning change with a
  measured cost, and it belongs to whoever needs engine evidence, not to a policy edit.
- **Not claimed:** no browser run, no E2E run, no dev-image rebuild, no deb, no macOS or Windows work.

**Revisit triggers**

- Angular's own baseline date advancing: the build would then warn that the configured browsers fall
  outside Angular's support, so the date here moves in the same change as the Angular upgrade.
- Any request for a browser family beyond Chromium: provisioning, projects and a measured matrix.
- Any Linux x64 artifact work: it replaces the "unverified" row with evidence.
- [KL36](#kl36) owns the visual and interaction matrix; this record defines support scope, not coverage.

<a id="kl02-x64"></a>
#### KL02 — Linux x64: an amd64 deb built, installed and launched under emulation (2026-11-30)

- **Status:** DONE 2026-11-30 and committed with this record. **Owner:** coordinator.
- **Authorization:** 2026-11-30 — "Proceed as recommended", where the recommendation was the Linux
  x64 evidence the [record above](#kl02-impl) names as residual, with any CPU emulation named.
- **Environment:** the only amd64 machine this project has is emulated. `uname -m` reports `x86_64`
  and `/proc/cpuinfo` reports `VirtualApple @ 2.50GHz` with `sse4_2` — **Rosetta for Linux on an
  Apple Silicon host** — on kernel `7.0.14-linuxkit`, with Node 26.13.1, npm 11.20.0, Electron
  45.2.3, electron-builder 26.18.1, from tree `9a94bc9` with 0 modified files.

**The artifact** (`.git/duely-batch-20261130/kl02-x64/`; images `duely-x64-evidence:20261130` and
`duely-x64-installed:20261130`)

| Fact | Value |
| --- | --- |
| Package | `duely_2.0.0_amd64.deb`, **102,434,016 B**, `sha256 0ab75db6…` |
| Control | `Architecture: amd64`, `Version: 2.0.0`, `License: MPL-2.0`, `Installed-Size: 283,177`; Depends `libgtk-3-0, libnotify4, libnss3, libxss1, libxtst6, xdg-utils, libatspi2.0-0, libuuid1, libsecret-1-0` |
| Launcher | `ELF 64-bit LSB pie executable, x86-64`, 234,904,904 B — the packaged Electron 45.2.3 binary |
| Client payload | 27 files, 2,686,125 B; every hash equals this tree's `scripts/build.mjs --mode production --target electron` output |
| Main bundle | `sha256 be1c2841…`, identical to the build |
| postinst | 2,855 B, both branches present (unshare probe, `4755` setuid, `0755` namespace) |

**Install and launch** (`dpkg -i`, then `/opt/Duely/duely` as uid 1000 under Xvfb, `--network none`)

- `dpkg -i` exits 0: 144 files, `/opt/Duely`, `/usr/bin/duely` via `update-alternatives`,
  `/usr/share/applications/duely.desktop`; the postinst chose the **namespace branch** (`0755`,
  root:root) because `unshare --user true` succeeds in this container.
- The runtime identifies itself as `Duely/2.0.0 Chrome/156.0.8078.80 Electron/45.2.3` on
  `X11; Linux x86_64`; the window is 800×600 and titled "Duely - iCal generator".
- Seven route states pass: the empty-storage redirect to `/settings`, `settings`, `about`, `legal`,
  `404`, a deep unknown path, and the seeded creator at `/`. Both locales render from the i18n
  asset: "Timezone/Language" in English and "Zeitzone/Sprache" in German, including the German
  label for the floating time zone.
- 25 of 25 requests stayed on `app://`; 0 console errors, 0 page exceptions, 0 failed requests. A
  root launch without `--no-sandbox` is still refused by Electron's own policy.

**Sandbox: what this run proves, and the one layer it cannot**

The renderer — identified by the browser's own `SystemInfo.getProcessInfo`, not by argv — runs as
uid 1000 with `NoNewPrivs: 1`, and no process carries `--no-sandbox`. Its **`Seccomp` field is 0**,
and Chromium states why in its own verbose log: `Lacking support for seccomp-bpf sandbox.` The
kernel offers seccomp (`kill_process kill_thread trap errno user_notif trace log allow`) and
`unshare --user true` succeeds, so this is neither the image nor the container profile: the
*translated* x64 process cannot use the filter under Rosetta. The `Seccomp: 2` renderer measured on
arm64 (B12/E1) therefore remains the only proof of the BPF layer. This record proves the privilege
guard and the launch policy on x64 and claims nothing about the filter.

**Environment facts worth keeping**

- **Electron 45 has no install script.** Its published manifest has no `scripts.postinstall`; the
  archive is fetched on first use or by electron-builder, so `node_modules/electron/dist` does not
  exist after `npm ci`, and anything that assumes it does is wrong.
- **npm 11.20 skips install scripts it was not told to allow** — `@parcel/watcher`, `lmdb`,
  `msgpackr-extract`, `esbuild`, `electron-winstaller`. The production build is unaffected (esbuild
  resolves its platform package), but a native-module consumer would not be.
- **Process identity needs the browser, not `ps`.** `ps -eo args` truncates Chromium's command line,
  `/proc/PID/exe` is `EACCES` across uids without `CAP_SYS_PTRACE`, and Rosetta prefixes every argv
  with `/run/rosetta/rosetta`, so `--type=renderer` never appears. The two failed attempts are kept
  as `installed-attempt1.json` and `diag*/`.

**Support ledger**

| Target | Before | Now |
| --- | --- | --- |
| Linux x64 deb | committed, unverified | **verified under emulation**: build, install, launch, routes, locales, offline; the BPF layer unverified on x64 |
| Linux x64 on native hardware | — | still unverified; nothing is claimed beyond the emulated run |
| Linux arm64 deb | verified (B12/E1) | unchanged |

**Not claimed:** no native amd64 run, no physical CPU, no arm64 parity of the archive (the trees
behind them differ), no signing, no CI, no AppImage, no macOS or Windows work.

**Revisit triggers**

- Native amd64 hardware or an amd64 CI runner: one run replaces the emulation caveat.
- Rosetta gaining seccomp-bpf support: the filter check becomes assertable here.
- Any decision to publish the amd64 deb: its own approval, and the signing question with it.

<a id="kl03"></a>
#### KL03 — Assess all audit findings and select evidence-based remediation
- **Status:** DONE; assessment approved and accepted 2026-11-20. Remedy selection and implementation remain separately gated; no residual-risk acceptance or successors authorized by that assessment approval. KL03-L1 has separate approval below. **Owner:** coordinator. **Needs:** KL01, satisfied.
- **Sources:** (d.2/d.5/d.6), (b.3), (m.1); manifests, lockfile, Dockerfile and [explicit 18-finding audit scope](#audit-remediation).
- **Decision gate:** Present current advisory/CVE identities, affected versions, reachability and a costed alternatives/downgrade-impact comparison for both root npm advisories; ask which remedy to implement and about urgency or any residual-risk acceptance. npm fixAvailable is not proof that downgrades are necessary or compatible. Scanner totals alone do not prove exploitability; base-image findings are not all noise.
- **Scope:** Map all 15 moderate tooling and 3 low holiday-chain package findings to affected instances/parents and implementation tasks. Compare upstream/parent upgrades, supported backports, narrow overrides, owned patches/forks, replacement/removal and older releases using the shared assessment requirements. Candidate resolution/reproductions occur only in disposable Docker task areas after task approval; no main-tree install/change. Separate development, installed production dependencies, emitted browser code, Electron's embedded runtime, and OS/npm components; develop choices for KL04/KL05/KL13/KL14/KL17.
- **Exit/evidence:** Complete 18-finding disposition ledger, baseline/candidate dependency and audit identities, documented compatibility/security/data/support consequences and rejected alternatives, recommended implementation/gates and approved decisions. Unselected/blocked entries stay open with owner/mitigation/revisit trigger; assessment completion does not mean remediation completion.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval, risk acceptance or remedy choices; explain the needed response.
- **Commit:** Accepted assessment committed as `48f11f7` under separate explicit documentation-only approval on 2026-11-20. No push; the approval excludes subsequent KL03-L1 config/documentation work.

<a id="kl03-evidence"></a>
##### KL03 assessment record — 2026-11-20, accepted; remedy choices pending

**Outcome:** DONE; assessment accepted by the user on 2026-11-20, not remediation acceptance.
Four historical findings have
registry/advisory-only dispositions; fourteen remain reported in the main tree. A supported lint
upgrade candidate removes eight of those fourteen in isolation, leaving six packager-chain findings.
No application source, manifest, lock, configuration, test, distribution or capture was changed.
No successor, staging, commit, push, external issue or risk waiver was performed.

**Identity and execution boundary.** Source revision `17812707d7f4db62eb1dda62251e81dea88180a5`
on `dev-v2`, clean at entry. The previously measured Duely images are absent locally; they were not
rebuilt or replaced. Assessments ran in one-shot Linux arm64 containers from
`node:26-slim@sha256:e6bedef217677b276c591795e169840edd9096dbf13f29df8ef8d1856b8820bc`
(Node **26.13.1**, npm **11.20.0**, Debian **13.7**), with the workspace mounted read-only and
candidates under disposable `/tmp` paths. Root manifest SHA-256 remains
`79c5d95a7e27fca8fb9b71e9517666ab559bc47eb77c2b9ae5c9ccd53becbe12`; root lock remains
`b1ba02913604cca0838e4def31ce27e4223cb1b3b86eca0cc6611a1d38fd9c68`. Secondary manifests,
Docker configuration and lint configuration hashes are also unchanged.

**Fresh audit reconciliation.** Copied-lock and freshly installed baseline controls agree:
`npm audit --json` exits **1**, **0C/0H/14M/0L**; `npm audit --omit=dev --json` exits **0**, zero.
A separate `npm ci --omit=dev --ignore-scripts --strict-peer-deps --engine-strict` installation,
its production audit and `npm ls --omit=dev --all --json` all exit **0**, with zero audit findings
and no tree problems. These are current npm results, not fresh production-image or browser acceptance.

- `GHSA-g3hv-75wg-m249` / **CVE-2026-118764** remains active: minimatch `>=7.0.0 <11.0.1`,
  first patched release **11.0.1**, current latest **11.0.9**. Affected instances remain **9.0.9**
  and **10.2.6**; existing glob's **11.0.5** does not repair them.
- `GHSA-gcqx-w48m-w2h4` / **CVE-2026-93753** was withdrawn at
  **2026-11-16T18:55:38Z**. GitHub's current explanation is: "This advisory has been withdrawn
  because it does not describe a security vulnerability." All three propagated holiday findings
  disappear without changing `date-holidays` **3.39.1**, parser **3.7.0** or deepmerge **4.3.1**.
- `@eslint/js` **10.0.1** is no longer propagated in the current registry audit. Its ESLint peer
  range `^10.0.0` admits the newly fixed ESLint release, but the installed ESLint **10.14.0** still
  has its own finding. No source repair or removal of that actual affected instance is inferred.
  This accounts for **18 → 14**, with no new npm finding identity and no lock delta.

**All eighteen original package findings.** Paths below are relative to `node_modules/`; the
exceptional nested minimatch path is explicit. The portable table records immediate parent routes;
`decision-support.json` retains every resolved instance, dependency/peer range and parent path.
All moderate rows share the active minimatch advisory above; all low rows share the withdrawn
identity. **U** = open in the main tree, absent only in the supported-upgrade candidate; **O** =
open in both main tree and that candidate; **N** = unchanged package, no longer propagated by npm;
**W** = advisory withdrawn, no security repair required for this identity. None is a new risk waiver.

| Original package finding | Installed path / version | Parent route | Current disposition / owner |
|---|---|---|---|
| `@electron/universal` | `@electron/universal` 2.0.3 | app-builder-lib 26.18.1 | O; KL05 |
| `@eslint/config-array` | `@eslint/config-array` 0.23.5 | eslint 10.14.0 | U; KL05 |
| `@eslint/js` | `@eslint/js` 10.0.1 | root (its peer is eslint) | N; KL03 observation, KL05 guards the actual ESLint instance |
| `@typescript-eslint/eslint-plugin` | `@typescript-eslint/eslint-plugin` 8.72.2 | typescript-eslint | U; KL05 |
| `@typescript-eslint/parser` | `@typescript-eslint/parser` 8.72.2 | typescript-eslint | U; KL05 |
| `@typescript-eslint/type-utils` | `@typescript-eslint/type-utils` 8.72.2 | eslint-plugin | U; KL05 |
| `@typescript-eslint/typescript-estree` | `@typescript-eslint/typescript-estree` 8.72.2 | parser / utils / typescript-eslint | U; KL05 |
| `@typescript-eslint/utils` | `@typescript-eslint/utils` 8.72.2 | typescript-eslint / angular-eslint family | U; KL05 |
| `app-builder-lib` | `app-builder-lib` 26.18.1 | electron-builder / dmg / squirrel peer cycle | O; KL05 |
| `date-holidays` | `date-holidays` 3.39.1 | root | W; KL03 records withdrawal; unrelated KL13 scope remains gated |
| `date-holidays-parser` | `date-holidays-parser` 3.7.0 | date-holidays | W; same boundary |
| `deepmerge` | `deepmerge` 4.3.1 | date-holidays-parser | W; same boundary |
| `dmg-builder` | `dmg-builder` 26.18.1 | electron-builder / app-builder-lib peer | O; KL05 |
| `electron-builder` | `electron-builder` 26.18.1 | root | O; KL05 |
| `electron-builder-squirrel-windows` | `electron-builder-squirrel-windows` 26.18.1 | app-builder-lib peer | O; KL05 |
| `eslint` | `eslint` 10.14.0 | root; tooling peers | U; KL05 |
| `minimatch` | `minimatch` 10.2.6; `@electron/universal/node_modules/minimatch` 9.0.9 | app-builder-lib / eslint / config-array / typescript-estree; universal | O; lint callers repaired only in candidate, both packager instances remain; KL05 |
| `typescript-eslint` | `typescript-eslint` 8.72.2 | root / angular-eslint peer | U; KL05 |

**Open-finding ownership and revisit.** All U/O rows remain OPEN under coordinator/KL05 ownership;
no containment or deferral policy is accepted here. Proposed interim mitigation is to exclude
untrusted checkouts/configurations/plugins from privileged and release jobs while retaining strict
locks and visible findings. Recheck compatible parent releases before any approved KL05 or release
packaging run; obtain explicit user approval before recording DEFERRED or accepting residual risk.

**Reconciled 2026-12-04 by [KL39](#kl39-impl).** The U/O dispositions in the table above were KL03's
state on 2026-11-20, not a current one: [KL05](#kl05) closed every U and O row on 2026-11-27, so "remain
OPEN" describes that assessment and is kept as provenance rather than rewritten. What is open now is not
a row of this table — it is four newly published advisories against unchanged versions, recorded in the
[KL39 qualification](#audit-remediation) and owned by [KL45](#kl45). The ownership pointer is reconciled
the same way: KL05 keeps the rows, KL45 holds the decision.

**Reachability and surface separation.** Source traces show minimatch used for repository-controlled
ESLint/configuration/TypeScript file globs and packager include/exclude/architecture patterns, not a
Duely browser/server endpoint accepting glob patterns. Inspected packager calls use `{ dot: true }`
or `{ matchBase: true }`, not the advisory's `optimizationLevel >= 2`. Universal's route is macOS
packaging, not a proven Linux runtime exploit. Untrusted checkouts/configurations/plugins remain a
build-environment risk; this bounded reachability assessment is not an advisory waiver.

The holiday parser's `Data.getRules()` resolves bundled rules and names; `utils.merge()` delegates
to `deepmerge.all()`. Duely's `HolidayCatalogService.getPublicHolidays()` supplies locations,
language and year, not custom rule datasets. The shipped browser/desktop frontend still imports
date-holidays; advisory withdrawal does not remove its Moment/timezone/CJS footprint. Express's
server code needs express/compression and built-ins, while the root production install includes the
broader frontend tree. Removing unused server dependencies in KL04 would not change emitted
browser/Electron code. Electron **45.2.3** is unchanged; its previously measured embedded Node
**24.22.2** / Chromium **156.0.8078.80** are historical, not newly probed or certified by an npm audit.

**Compared tooling alternatives and consequences.** Effort below is a planning estimate in
coordinator days, not measured implementation time; acceptance work is included where stated.

| Alternative | Verified evidence / trade-off | Recommendation and estimated effort |
|---|---|---|
| Supported lint parent upgrades | ESLint **10.15.0** requires minimatch `^11.0.5` and config-array `^0.23.6`; typescript-eslint **8.73.0** coherently moves its subpackages and typescript-estree to minimatch `^11.0.1`. Node 26, ESLint 10, TypeScript 6.0.3 and Angular 22 remain supported by the checked ranges. | Recommend for separately approved KL05; 0.5–1 day with strict lifecycle installs, broader gates and baseline comparison. Eight current package findings removed, six still open. |
| Simple packager parent upgrade / supported backport | electron-builder's `v26` remains **26.18.1**, ahead of `latest` **26.18.0**; its next major is alpha. It pins universal **2.0.3**. Universal **3.0.6** removes minimatch but is outside the pinned major and is not a verified drop-in. The checked minimatch legacy-v9 **9.0.9** and 10.x releases are still affected; no supported fixed in-range backport was identified. | No compatible stable packager fix established. Recheck parent releases before KL05; do not downgrade to the misleading `latest` tag or infer platform support. |
| Scoped minimatch 11.0.9 overrides | Two version-scoped parent overrides were tested for app-builder-lib 26.18.1 and universal 2.0.3. Resolution/ci exited 0, but the installed tree exited **1/ELSPROBLEMS**: universal's 9.0.9 and dir-compare's 3.1.5 were invalid. Six findings survived. Subtree scope also disturbed unaffected old minimatch consumers. | Reject this candidate as an implementation remedy. A genuinely controlled edge/owned-parent approach needs further assessment and package acceptance, estimated 1–2+ days; no global major override. |
| Fresh npm-generated override tree | Strict resolution without reusing the lock failed **1/ERESOLVE** on an unrelated optional OXC chain: `@emnapi/core` **2.0.0-alpha.6** versus wasm-runtime **1.2.7**'s peer `^1.7.1 || 2.0.0-beta.2 || 2.0.0-beta.3`. No valid candidate lock was produced. | Do not force peers, hand-edit optional nodes or blame this separate resolution conflict on the minimatch API. Preserve the accepted lock and the failed attempt. |
| Owned v9/v10 security backport or parent fork | Would need upstream patch provenance, exact hashes, both resolved edges, retained APIs/glob semantics, reproducible installation and a meaningful advisory regression/negative control. No owned patch was built or verified. Audit may still report a patched version. | Possible further assessment, not an accepted fix; 2–4+ days plus release tracking/upkeep. Explicit patch/licence and still-reported-finding disposition required. |
| Tool replacement/removal | Lint removal loses typed diagnostics; replacing ESLint/angular-eslint is a migration. Packager removal loses the measured deb workflow; swapping it requires installer/payload/licence/route/sandbox evidence and does not imply changing Electron. | Not a security-only shortcut; multi-day migration with a separately approved scope. |
| npm's historical downgrades | ESLint **9.39.5** is explicitly registry-deprecated/unsupported. typescript-eslint **8.36.0** requires ESLint 8/9 and TypeScript `>=4.8.4 <5.9.0`, disjoint from Angular build's `>=6.0 <6.1`; its family would lose current compiler support. ESLint 9 alone is allowed by angular-eslint 22, so no fictitious Angular peer conflict is claimed. electron-builder **25.1.0**'s `node >=14` engine and `^25` parent ranges do not prove a fixed resolved tree, current Electron 45 compatibility, retained 26.x fixes or equivalent deb behavior. | Reject as the recommendation: supported lint fixes now exist, and no compatible net-security case establishes a necessary downgrade. Old candidates were metadata comparisons, not installed/accepted artifacts. A later downgrade recommendation would require the full lost-fix/API/platform/security inventory and acceptance specified above. |
| Containment / wait for upstream | Keep untrusted build inputs out of privileged/release jobs, retain strict locks and visible advisories, and recheck compatible packager releases. This changes exposure policy, not vulnerable package versions. | Six packager findings may remain **OPEN** with coordinator/KL05 ownership. Any DEFERRED/residual-risk acceptance needs an explicit user decision and dated revisit trigger; none was granted here. |

**Superseded for the packager chain, 2026-11-27.** This supersedes the six still-open rows of the
observation table above and the "simple parent upgrade", "scoped overrides" and "containment" rows of
the alternatives table, all measured before [KL05's packager half](#kl05-packager) probed the tree with
all three candidates. The scoped-override rejection does not carry over to the accepted change: that probe
kept `@electron/universal` at 2.0.3 while forcing minimatch 11 beneath it, which left universal's own
9.0.9 invalid. Moving universal to 3.0.6 *and* scoping minimatch 11.0.9 to `app-builder-lib@26.18.1`
installs clean, audits 0/0 and produces a payload-identical deb. The parent-upgrade and containment rows
stay accurate as statements about released parents: none widens `minimatch` on its own, which is why an
override was needed at all.

ESLint/typescript-eslint are MIT-licensed; minimatch 11.0.9 declares **BlueOak-1.0.0**, already
present through glob. Candidate licence/provenance inventories still belong to implementation
acceptance, especially for an owned patch or newly selected package edge. Rollback means restoring
both pre-task manifest and lock from the preserved approved input pair, then strict reinstalling and
rerunning affected gates; do not splice lock entries or reuse packaging evidence after packager changes.

**Holiday alternatives after withdrawal.** Upstream remains date-holidays **3.39.1**, parser
**3.7.0**, deepmerge **4.3.1**. For this withdrawn identity, retaining those packages requires no
new vulnerability waiver. A patch/backport/override/fork offers no established security benefit now
and introduces merge-semantics, provenance and maintenance obligations. Replacement/removal would
still need country/state/region and locale parity, historical/future/DST coverage, recurrence/EXDATE
and the independent 2032 data oracle. npm's historical **1.8.4** proposal switches parser to `^1.5.0`
and js-yaml to `^3.14.0`; it was not installed or declared equivalent, supported or safe. Lost rule/data
updates and its resolved advisories/API changes are unmeasured, with no current security reason to
incur that investigation. Recommend **no security-driven holiday change** (zero implementation
cost for this identity); backend/performance decisions stay with separately approved KL13/KL14.

**Candidate gates and limitations.** Baseline and supported-upgrade installs used
`npm ci --ignore-scripts --strict-peer-deps --engine-strict --no-audit --no-fund`; each exited 0,
as did its full installed-tree check and all four `tsc --noEmit` projects (app, spec, server, Electron).
Lifecycle scripts/downloads were intentionally disabled for assessment, so these are not full
provisioning or packager acceptance. Both lint runs exit **0/0E/7W**, with the same seven warning
paths/rules/positions; type-aware unsafe-access probes exit **1** in baseline and candidates.
The supported candidate changes **17 lock locations** (14 existing-version changes and three
new nested minimatch 11.0.9 locations); lock SHA-256 is
`a79df5bd723b882cddde41c5aa7da43bdff1bd1884da867935ce37cdb8b744b1`.

The rejected override candidate's four type checks/lint pass do **not** override its red dependency
tree or six-finding audit. Its 1,386-case app-builder matching sample had no differences; the
universal sample still resolved 9.0.9 on both sides and is **not** fixed-version parity evidence.
Initial repeated `**/../` probes did not reproduce amplification. Instrumented standalone v9/v10/v11
probes later observed **32,768 pre-second-phase entries** for eight `{a,b}/**/../` repeats, including
v11; bounded timings alone do not validate a security fix. No unambiguous advisory pass/fail
regression was established. KL05 must use the upstream regression plus deliberate failure control;
an audit's version-range exclusion is not substitute exploit/parity evidence.

**KL03 discovery — KL03-L1, OPEN at assessment; superseded by the [config repair](#kl03-l1).**
Baseline and supported
candidate both show angular-eslint **22.6.0**'s `configs.tsRecommended` and
`configs.templateRecommended` as arrays. `eslint.config.js` reads `.rules` from the arrays rather
than merging their entries; both maps are undefined and spreading them silently adds no rules.
`ESLint.calculateConfigForFile()` confirms an empty template rule map. Invalid equality,
reversed banana binding and negated-async probes all return zero errors. Ordinary type-aware
TypeScript rules still operate, but the recorded 0E/7W result does not prove Angular-specific lint
coverage. This predates the candidate upgrade and was not repaired in KL03. Coordinator owns a
separately approved follow-up: merge only the intended Angular recommended rule maps, retain the
explicit prefer-inject/accessibility decisions, measure every newly active diagnostic and prove
real TypeScript/template negative controls. Keep open until approved and verified; revisit before
claiming complete KL05 lint acceptance. No new implementation task is authorized by this observation.

**OS/npm image assessment, separate from the eighteen.** The retained report identifies Trivy
**0.76.2** (scanner image
`sha256:8f6bb947dbc528902e11f2f5be52f7b519f6a39d5d148f41166f2040499768fb`) and creation time
**2026-11-20T15:37:19Z**. Its requested artifact name references the pinned Node base above, but
`Metadata.ImageConfig.architecture` is **amd64** and `Metadata.ImageID` is
`sha256:bd57e13a3a218d2cdb81fa50f845db04886f1225c81cb5bba6431de7ba86ba84`.
Local Docker inspection instead identifies the pinned base as **arm64**, image ID
`sha256:e6bedef217677b276c591795e169840edd9096dbf13f29df8ef8d1856b8820bc`.
This unresolved target identity/architecture mismatch prevents accepting the report as a scan of
the assessed arm64 base. Preserve it; KL04 must reconcile the exact platform/image identity and
scan the actual approved production image before acceptance. No matching arm64 scan is claimed.

The report contains **0 critical / 53 high / 118 medium / 68 low / 9 unknown** package/CVE rows.
Highs are **47 Debian + 6 npm-bundled**, with fixed versions listed for **7** high rows. The arm64
runtime inventory independently confirms npm bundles undici **6.28.0** and brace-expansion **5.0.9**;
the report lists four high undici identities:
CVE-2026-109383, CVE-2026-109869, CVE-2026-19534, CVE-2026-87018, and two brace-expansion
identities, CVE-2026-102276 and CVE-2026-102278. The remaining fixed high row is zlib1g
CVE-2026-85091. These are not the root application's npm findings, not necessarily distinct CVEs,
and scanner exit **0** is its default reporting policy, not a clean security gate.

This report does not establish the refreshed arm64 base's vulnerability totals or a measured
exposure reduction. After resolving the target mismatch, recommend KL04 compare a supported
base/npm refresh and a runtime without unused package-manager/root frontend dependencies,
with CA certificates, non-root execution, compression, licences and Node healthcheck preserved.
Estimated 1–2+ days with clean image builds, same-database before/after inventories/scans and runtime
acceptance. No alternative image was declared available/compatible or selected. Historical Duely
production-image 54-high evidence and this **unverified-target base report** with 53 highs differ
in target/platform/date;
no measured one-row production-image improvement or fresh deployed-image acceptance is claimed.
KL04 owns the actual production image; KL17 owns any separately selected Electron runtime change.
No native macOS/Windows work, new image build or embedded-runtime acceptance occurred.

**Evidence and decisions still needed.** New evidence lives only in
`.git/duely-batch-20261120/kl03/`: baseline/candidate scripts and command stdout/stderr, advisory
responses/registry metadata, exact disposable manifests/locks, caller sources/hashes,
`candidate-summary.json`, per-baseline/upstream probe summaries, `glob-probes-summary.json`,
`node26-base-trivy.json` and `decision-support.json` with the full instance/parent ledger.
The fresh-tree experiment's final missing-lock harness exception is retained; its two completed
probe summaries remain usable, and no fresh-scoped candidate or successful run is invented.
Earlier evidence was not rewritten. Unit/build/E2E/GUI/deb gates were not run: KL03 changes only
documentation and presents resolution/type/lint assessment evidence, while implementation acceptance
remains gated and needs provisioning. The historical expected-red unit baseline is unchanged as a
record, not freshly reproduced or called green.

Pending separate user decisions: whether to select the recommended supported lint upgrades for a
**separately approved KL05**, keeping six packager findings OPEN rather than silently deferred;
choose further packager assessment or explicit containment/deferral with owner and revisit date;
and decide whether to separately authorize KL04 image work. The Angular-lint follow-up now has its
own approval/result [below](#kl03-l1); that does not select a KL05 dependency remedy.
No recommended follow-up begins automatically. Only the accepted KL03 documentation received the
separate Git checkpoint recorded above; no repair Git step is authorized.

**Documentation verification.** `final-document-verification.json` retains 149 passing Docker-only
checks of the pre-acceptance record: the eighteen ledger rows and dispositions, audit/candidate totals,
strict-install/tree/type results, warning parity, failed Angular-template controls, scan-report
counts/platform discrepancy, local anchors and unchanged selected input hashes.
`acceptance-verification.json` records the acceptance-status update and unchanged selected inputs;
earlier evidence is preserved. These validate documentation against retained evidence, not
implementation, exploit-regression, image or full application acceptance.

<a id="kl03-l1"></a>
#### KL03-L1 — Restore the intended Angular recommended lint tiers
- **Status:** DONE; config-only repair approved, implemented, verified and accepted 2026-11-20. Six newly exposed diagnostics remain OPEN, not suppressed or behaviorally repaired. **Owner:** coordinator. **Needs:** accepted KL03, satisfied.
- **Sources:** KL03-L1 discovery, (b.12), (c.6/c.8); `eslint.config.js`, published angular-eslint 22.6.0 presets and the new task-specific evidence below.
- **Decision gate:** Accept the config-only repair independently from deciding how to handle the six Eager-strategy diagnostics. No OnPush migration, changed rule policy, dependency update or inherited green-lint claim is approved.
- **Scope:** Merge only `configs.tsRecommended` and `configs.templateRecommended` through the existing helper; preserve parsers, plugin registrations, globs, typed rules, prefer-inject off and accessibility excluded. Application sources and manifests remain unchanged.
- **Exit/evidence:** Verify effective published rule maps, baseline versus repaired diagnostics, real TypeScript/template controls, existing warning parity, strict installation/tree and four type projects in Docker; retain exact config snapshots, input hashes and every new diagnostic.
- **Attention:** Play the configured attention sound for acceptance or a separately requested behavior/policy decision, not routine verification progress.
- **Commit:** Not authorized. The earlier documentation-only `48f11f7` checkpoint excludes this config repair and its result record. No staging, commit or push for KL03-L1.

##### KL03-L1 execution record — 2026-11-20, accepted

**Outcome:** DONE; config-only repair accepted by the user ("I do accept."), with all six
Eager-strategy diagnostics remaining OPEN. Acceptance does not authorize their remediation or Git work.

**Verified repair, not a green repository lint gate.** Only the two Angular preset expressions in
`eslint.config.js` changed: both array presets are reduced by `mergePresetRules()`. The reconstructed
pre-repair config matches KL03's exact SHA-256
`50362c539edb6e0ed4bb80b4b017bceaeecc8d2c19eb1c465d9344014ae5cf47`.
The published TypeScript map has **13** Angular rules; **12** remain active after prefer-inject is
explicitly kept off, including the published lifecycle-interface warning. All **4** recommended
template rules are active: banana-in-box, eqeqeq, no-negated-async and prefer-control-flow.
The **11** accessibility rules stay absent. Historical 12/3 code-comment counts were not used as
an acceptance oracle; effective maps were compared with the installed published presets.

**Docker gates:** one disposable Linux arm64 container from the previously pinned Node base
(Node **26.13.1**), with read-only workspace and isolated `/tmp/kl03-l1` source/dependencies.
`npm ci --ignore-scripts --strict-peer-deps --engine-strict --no-audit --no-fund` and the full installed
tree each exit **0**; no tree problems. All four `tsc --noEmit` projects (app, spec, server, Electron)
exit **0**. Lifecycle scripts were unnecessary for config verification and deliberately disabled;
no full binary provisioning, unit/build/E2E/browser/GUI/deb or fresh security scan is claimed.

The exact pre-repair config reproduces lint **exit 0 / 0E / 7W**. The repaired config reports
**exit 1 / 6E / 7W**; all six new errors are
`@angular-eslint/prefer-on-push-component-change-detection`. The seven existing deprecation
warnings retain their paths, rule identities, messages and positions. Ordinary type-aware maps and
parser options are unchanged; Angular rules remain excluded from non-client TypeScript.

**Non-vacuous controls:** an aliased Angular `@Input` fails under no-input-rename only after the
repair. Invalid equality, reversed banana binding and negated-async templates now fail under their
actual recommended rules, without parser failures; the broken config misses all four targeted
violations. Valid TypeScript/template counterparts pass. Unsafe member access fails under the
ordinary typed rule before and after repair; a missing-alt template still passes because the
accessibility tier remains deliberately excluded. All **73** configuration-verification assertions
pass. This does not reinterpret the repaired repository lint's exit **1** as a passing lint gate.

**KL03-L1-D1 — Eager-strategy diagnostics, OPEN.** All six diagnostics point to existing
`changeDetection: ChangeDetectionStrategy.Eager` metadata, severity **error**, column **44**:

| Component source | Line | Disposition |
|---|---:|---|
| `client/app/about/about.component.ts` | 24 | OPEN |
| `client/app/app.component.ts` | 35 | OPEN |
| `client/app/creator/creator.component.ts` | 35 | OPEN |
| `client/app/legal/legal.component.ts` | 22 | OPEN |
| `client/app/notFound/notFound.component.ts` | 23 | OPEN |
| `client/app/settings/settings.component.ts` | 42 | OPEN |

Coordinator owns the diagnostic inventory; revisit before claiming green lint or complete KL05
acceptance. Keep the published rule and current application behavior unchanged pending a separate
user decision. Retaining visible errors is not a risk waiver or rule suppression. A future OnPush
change needs its own approved behavioral/safety-net scope; config repair does not establish that
forms, programmatic updates or asynchronous notifications are safe under a different strategy.
No application-source edits or blanket disable/inline suppression were made.

**Evidence/preservation:** `.git/duely-batch-20261120/kl03-l1/` retains the verification harness,
exact baseline/repaired config snapshots, strict-install/tree/lint/type stdout/stderr, effective
rule/control JSON and `verification-summary.json` with all new diagnostics and 73 assertions.
`final-document-verification.json` retains 69 passing checks of the pre-acceptance summary and
unchanged dependency/config inputs other than the approved ESLint repair.
`acceptance-verification.json` records the subsequent acceptance-status update and unchanged inputs;
earlier verification remains preserved. Root/secondary manifests, lock and Docker configuration
remain byte-identical; older KL03 evidence, captures and distributions were not rewritten.
Only `eslint.config.js` and this result record changed after the documentation checkpoint; both
remain unstaged/uncommitted. Config-only acceptance is recorded; KL05/KL04 and diagnostic-remediation
work have not started. No successor or further Git action follows automatically.

<a id="kl03-l1-d1-assessment"></a>
##### KL03-L1-D1 — Read-only Eager-strategy assessment, 2026-11-20

- **Status:** DONE; read-only assessment verified and accepted 2026-11-20. KL03-L1's six
  diagnostic findings were OPEN at assessment completion; the separately approved I1 supersedes
  only its named About/NotFound scope after verification, not assessment history.
- **Owner/needs:** coordinator; accepted KL03-L1 and the separate D1 assessment approval above.
- **Scope:** assess provenance, notification ownership, existing coverage and per-component
  alternatives; document recommendations. No application, lint-policy, dependency or Git changes.
- **Decision gate:** assessment accepted; I1 separately approved for About/NotFound. Other
  implementations or justified exceptions need separate approval. No lint exception has been selected.
- **Exit/evidence:** source/history and lock-integrity package inspection; unchanged-input and
  documentation verification. This is not a fresh lint/test/build run or an OnPush prototype.
- **Attention:** configured sound when acceptance, a remedy decision or help is needed; every
  task-ending response suggests how to proceed. Routine progress alone is silent.
- **Commit:** not authorized. No staging, commit or push; earlier KL03-L1 edits remain uncommitted.

**Provenance and semantics.** `git show 4e34d98 --` the six component sources shows the explicit
Eager metadata and imports added in the 2026-11-11 Angular upgrade, replacing implicit strategies.
The same commit adds the explicitly retained zone-based provider in `app.config.ts:54`; its header
explains preservation of promise-driven rendering. This is consistent with Angular 22's compatibility
migration, not evidence that somebody selected Eager for each component on performance grounds.
No separate per-component design decision is established by that combined commit.

Exact published sources from the unchanged lock were inspected **without installation** in Docker:
Angular core/router **22.2.5**, ngx-translate core **18.1.0**, angular-eslint plugin **22.6.0**.
All four archives match their lockfile SHA-512 integrity. Retained core declarations state that OnPush
is the default and that Eager and deprecated Default have the same enum value. **Deleting Eager
metadata is an OnPush behavioral change, not a no-op or an acceptable shortcut.** The actual lint
rule is `meta.type: 'suggestion'`; its rationale says the v22 migration adds Eager to preserve earlier
behavior and explicitly warns that adopting OnPush needs deliberate verification. Error severity
reflects current lint policy, not a demonstrated application defect or measured performance problem.

New inputs, Angular-handled subtree events, template-read signals and explicit marks are relevant
OnPush notification paths. A zone-driven traversal alone does not make an unmarked OnPush view
refresh. In-place mutation in a handled click is **not**, by itself, proof that Eager is required.
Conversely, a plain promise/subscription assignment does not, by itself, notify an OnPush view.

The pinned ngx-translate pipe reads a cached `translate() signal` during template evaluation
(`ngx-translate-core-ngx-translate-core.mjs.txt:1290–1303`, service computed signal `:808–813`);
do not carry forward old pipe-subscription/markForCheck explanations from other versions.
Pinned RouterOutlet activation explicitly marks for check
(`angular-router-_router-chunk.mjs.txt:1532–1549`). These are notification mechanisms, not observed
proof that every Duely route or asynchronous load passes under an altered strategy.

**Per-component recommendation.** Paths below are under `client/app/`; effort is a relative,
unmeasured estimate including regression coverage, not a performance claim or implementation approval.

| Component | Current update boundary and source | Coverage gap | Recommended direction / effort |
|---|---|---|---|
| About | `about/about.component.ts:19–29`: no local mutable template fields; `about/about.component.html:10,20,33,44` uses TranslatePipe and Back RouterLink. | Spec `:25–28` only checks creation; no mounted locale/loader or navigation assertion. | Explicit OnPush candidate after rendered translation/navigation guards. Low. |
| NotFound | `notFound/notFound.component.ts:18–28`: no local mutable fields; template `:3–7` uses TranslatePipe and root RouterLink. | Spec `:25–28` only checks creation; no route or live-translation assertion. | Explicit OnPush candidate with actual unknown-route and Back guards. Low. |
| App | `app.component.ts:44–49` starts translation loading and applies theme; shell template `:3–15` uses RouterOutlet, links and TranslatePipe. Theme writes document-root attributes (`theme/theme.service.ts:31–34`), not shell-bound state. | `app.component.spec.ts:42–55` constructs App without rendering its fixture; its navigation assertion calls Settings.goHome, not shell links/outlet activation. | Separate root-level OnPush candidate: verify Eager descendants' async startup as well as routes, cold/warm translations and settings-driven locale/theme changes. Keep Eager if that contract is unproven. Medium. |
| Legal | `legal/legal.component.ts:27–46`: onLangChange subscribes and rebuilds a plain string with instant(); template `:3` binds innerHTML, with no TranslatePipe/signal or explicit mark. | Spec `:25–27` only checks creation; no delayed-load, mounted language-change or subscription-teardown test. | Do not metadata-only migrate. Proposed explicit OnPush plus notification after content rebuilding, retaining instant() and unsubscribe. Medium. |
| Settings | `settings/settings.component.ts:62–98,159–239`: synchronous form initialization, plain lists/visibility flags, programmatic control resets; template `:14,43,51,115–116` binds submit/change/cancel events. No valueChanges subscriptions are present here. | Spec `:27–30` only checks creation. Existing E2E has timezone persistence and locale labels, not complete country/state/region, save/cancel or eventless-update coverage. | Characterize actual UI and programmatic paths before explicit OnPush; add notifications only where needed. Reactive forms alone do not justify Eager. Medium. |
| Creator | `creator/creator.component.ts:49–55` assigns appointments in a promise callback without a mark; service `:74–95` resolves the shared events array and mutates it via push/splice. Template `:3–32,38–65` renders forms, visibility, collision rows and debug JSON; child forms remain OnPush. | Spec `:39–54` checks the array, not no-click rendered initialization; positive export remains historically red and spies on a different service injector. Existing E2E already checks real ICS downloads/recurrence/exclusions; coverage is not wholly absent. | Preserve Eager for now; KL06 safety net first, then separately scoped explicit-notification/OnPush work. High. |

**Tests required before any future migration acceptance.** First characterize Eager behavior, then
verify the selected candidate using real application scheduling. Creation truthiness, a model-only
assertion, a test-only strategy override or forced `fixture.detectChanges()` after the assessed async
write cannot establish notification correctness. Initial rendering may be explicit in unit setup;
subsequent updates must be observed without a compensating click or manual refresh. Use actual
zone-based configuration and a rendered host/root where needed; keep broader baseline failures named.

- About/NotFound: non-key translated text in EN/DE, loader completing after first paint, language
  switching on the same mounted view, Back reaching the intended root/redirect. Initial route visibility
  alone cannot test live translations.
- App: actual shell rendering, empty/populated-storage redirect, lazy Settings/About/Legal/NotFound
  activation via shell links and programmatic router navigation, translation completion/live language
  changes and persisted theme application. An OnPush root test also checks Eager descendants'
  promise-driven startup, so this task is not inferred safe from absent local fields alone.
- Legal: deferred translation load and live language switching update rendered innerHTML without
  user events; switching again after destroy must not rebuild content. A notification-removal negative
  control must fail the mounted-view assertion, without incidental ancestor updates masking it.
- Settings: persisted country/state/region initialization; real native changes through each cascade,
  no-state/no-region branches, retained/reset control values and visibility; form-driven save/reopen
  preserves timezone, language, theme/debug and calendar metadata, while cancel preserves storage.
  Exercise only supported programmatic paths, including control resets; do not assume every bare
  setValue requires a new contract. Preserve present cascade behavior, even if a separate defect is
  discovered; pause rather than fold a holiday-data/form redesign into this migration.
- Creator: settle translations **before** route activation as well as testing cold loading, and verify
  the first form appears after its promise resolves **without any click**. A language-signal refresh
  must not accidentally mask a missing promise notification. Also test add/remove/collapse/reopen,
  shared-array/service consistency, child validation, recurrence/UNTIL/alarms, debug and collision
  presentation, plus actual exported model values. Preserve the independent 2032 oracle and existing
  time/EXDATE/all-day contracts; no date-semantic or form-binding change is included.

**Alternatives and successor scopes — assessment proposals.** At assessment completion, I1 had
separate user authorization and I2–I5 were UNAPPROVED. Later bounded approvals/results supersede
only the named task rows below; I4 is now separately approved and I5 remains unapproved. Prefer explicit OnPush where
safe: the active rule permits it (`allowExplicitOnPush: true`) and intent stays visible. Omitting
metadata has the same current behavior but obscures the chosen migration. Retaining Eager with a
component-specific justified lint exception is an alternative **policy decision**, not a fix performed
here. If selected later, record the exact component, notification reason, tests, owner and revisit
trigger; never globally disable the rule, lower all findings to warnings or evade its selector merely
to obtain green lint. Leaving all six visible errors OPEN was the assessment-time disposition;
the separately verified I1 result below supersedes About/NotFound only.

| Proposed task | Dependencies / bounded implementation and exit | Approval/commit boundary |
|---|---|---|
| KL03-L1-D1-I1 — Presentational pages | Accepted D1 assessment; About and NotFound only, their rendered translation/navigation guards. App/Creator/Legal/Settings metadata unchanged. Measured lint delta: 6 errors to 4, same seven prior warnings; see result below. | DONE, verified and accepted 2026-11-20; coordinator-owned. Included in the subsequently authorized six-file checkpoint, not inherited Git authority. |
| KL03-L1-D1-I2 — Legal notification ownership | Accepted D1 assessment and successful `c77b853` checkpoint; Legal source/spec only, explicit mark after content rebuild and OnPush, preserving translation/string/teardown semantics. Mounted language/load/teardown tests and notification/unsubscribe controls verified; see result below. | DONE, verified and accepted 2026-11-20; coordinator-owned. No global policy or DI/signals modernization; its Git step remains separately gated. |
| KL03-L1-D1-I3 — Settings change-detection safety | Accepted D1 assessment/I2; Settings source/spec and targeted UI guards only. Original Eager characterization and metadata-only OnPush candidate both pass 9/9; cascades and persistence preserved. No holiday-backend/cascade cleanup. | DONE, verified and accepted 2026-11-20; coordinator-owned. No dependency, lint-policy or Git authority inherited. |
| KL03-L1-D1-I4 — Creator notification-aware migration | Accepted KL06 safety net and D1 assessment, satisfied. Original Eager characterization and final notification-aware OnPush both pass 14/14. One Promise-completion mark is necessary; shared model/form/export behavior preserved. Lint 2E to 1E, same seven warnings. KL12 refactor not included. | DONE, verified and accepted 2026-11-20; coordinator-owned. Creator source/spec and result record only. No production revalidation, dual-binding removal, zoneless migration or Git step. |
| KL03-L1-D1-I5 — Application-shell strategy | Accepted D1/I4; original Eager and App-only explicit OnPush both pass 11/11 actual-root routing/translation/theme guards, including accepted Creator's Promise startup with settled translations. No additional notification or descendant repair needed. Lint 1E to 0E, exact seven warnings retained; 64/64 Docker gate checks. | DONE, verified and accepted 2026-11-20; coordinator-owned. No descendant patch, zone-provider change, dependency or Git authority. |

I1 is separately approved, not an approved parallel batch or authority for an automatic successor.
I2/I3/KL06/I4/I5 are now accepted; KL07 has separate read-only audit approval.
I4 supersedes Creator's OPEN finding; I5 verifies App's bounded strategy repair and removes the final
strategy lint error. The six original diagnostics remain historical evidence, not suppressed findings.
Priority security work still requires its own approval. I5 verifies current accepted descendants;
the assessment-time Eager Creator description is historical, not authority to alter descendants.
KL05 need not silently take ownership of these behavioral changes: any continued lint baseline must
retain precise OPEN diagnostics and cannot be described as green or as full diagnostic remediation.

**Assessment-only evidence and limits (historical).** New records under `.git/duely-batch-20261120/kl03-l1-d1/` include
`assess.mjs`, `entry-snapshot.json`, the pre-assessment document snapshot, `source-findings.json`,
`package-source-inspection.json`, retained published declarations/runtime/rule source and
`document-verification.json`. The unchanged-input inventory covers **11,679 files**, including
application/test/configuration sources, prior KL01/KL03/KL03-L1 evidence, captures/distributions and
Git HEAD/index/ref/log state; the explicitly protected personal notes are excluded and never read.
The four archive-integrity checks pass; no main-tree dependencies are installed or changed.
Docker uses the previously pinned arm64 Node base, Node **26.13.1**, with read-only workspace and
only this task's evidence mount writable; records use exclusive writes. Earlier evidence is preserved.

This assessment identifies static notification mechanisms and coverage gaps, **not reproduced
OnPush regressions**, a performance measurement, a new green gate or security-risk acceptance.
At assessment completion, KL03-L1's last measured lint was **exit 1 / 6E / 7W**. No npm install/resolution, fresh lint,
type/unit/build/E2E/browser/desktop/audit/scanner run or application behavior change is claimed.
Only this document changed in the tracked worktree during D1; the existing ESLint repair is unchanged.

**Assessment-time suggested next step (satisfied for I1):** accept this assessment, then separately
approve **KL03-L1-D1-I1** for the smallest incremental migration scope. The user did both above.
Keep App/Legal/Settings/Creator findings OPEN pending their own gates; prioritize **KL06 before I4**.
A narrowly documented Eager-policy exception remains an alternative separately approved decision.
Assessment acceptance alone authorizes no remedy, security/dependency successor or Git operation.

<a id="kl03-l1-d1-i1"></a>
##### KL03-L1-D1-I1 — About/NotFound OnPush implementation, 2026-11-20

- **Status:** DONE; implementation verified and accepted 2026-11-20.
- **Owner/needs:** coordinator; accepted D1 assessment and the explicit I1 approval above, satisfied.
- **Scope:** About/NotFound metadata, their existing spec files, isolated Docker gates/controls and
  this result record only. No application-shell, Creator, Legal, Settings, dependency or lint-policy edit.
- **Decision gate:** implementation accepted by the user. Four other findings were OPEN at I1's
  checkpoint; accepted I2 supersedes Legal, and accepted I3 supersedes Settings.
- **Attention:** configured sound accompanied the acceptance request; acceptance is now recorded.
- **Commit:** the subsequently authorized six-file checkpoint succeeded as `c77b853`, including
  accepted ESLint, About/NotFound and documentation changes. No push or subsequent I2 commit is authorized.

**Implemented change.** Each component changes only explicit `ChangeDetectionStrategy.Eager` to
`ChangeDetectionStrategy.OnPush`. Constructors, imports, templates, styles, routes and production
providers are unchanged. No manual marks, signals/DI rewrite or metadata omission were needed.
The existing creation tests are retained, including the historical NotFound suite name.

Each existing spec adds **four** rendered tests (**eight** new tests total): deferred EN loading after
first paint followed by DE loading; mounted EN → DE → EN switching; and Back reaching either the real
Settings redirect with empty storage or the rendered Creator with persisted settings. NotFound also
exercises actual wildcard → `/404` routing. Tests use real dictionaries, `RouterTestingHarness`, actual
routes/guard/storage, the zone-based provider and production icon/native-date-adapter wiring.
They restore the settings key after each test. Destination assertions require a real native control;
selectors do not depend on the expected link URL. After asynchronous writes, tests await scheduling,
without a compensating click, fixture refresh or strategy override.

**Measured final-source Docker gates.** Verification uses Linux arm64, Node **26.13.1**, from the
unchanged pinned `node:26-slim@sha256:e6bedef217677b276c591795e169840edd9096dbf13f29df8ef8d1856b8820bc`.
Workspace is read-only; source/dependencies and build output are disposable container paths, with only
this task's evidence mount writable. Initial and final-source runs each use an isolated strict install;
no host Node/npm execution, dependency installation or distribution replacement occurred.

| Gate | Measured result |
|---|---|
| `npm ci --ignore-scripts --strict-peer-deps --engine-strict --no-audit --no-fund`; `npm ls --all --json` | Both exit **0**, initial and final-source runs |
| Original Eager/source-spec baseline lint | **exit 1 / 6E / 7W** |
| Final OnPush candidate lint | **exit 1 / 4E / 7W**; original warning paths/rules/messages retained |
| Original full unit baseline | **exit 1 / 2 failed / 131 passed / 133 total** |
| Final full unit candidate | **exit 1 / 2 failed / 139 passed / 141 total**, same two named failing tests |
| New targeted tests, actual OnPush sources | **exit 0 / 10 passed / 10 total** |
| Same new tests with disposable Eager metadata | **exit 0 / 10 passed / 10 total** |
| App/spec/server/Electron `tsc --noEmit` projects | All four exit **0** |
| Angular development and production builds | Both exit **0**, output only under `/tmp` |
| Recovery after template controls | **exit 0 / 10 passed / 10 total** |

The unchanged full-unit failures are CollisionDetector's **2032 Lower Saxony/Augsburg raw-instant
assertion** and CreatorComponent's **positive saveText/getICalString assertion**. Exact test identities
are compared, not just failure totals. They are not fixed, skipped or reinterpreted as passing.
Creator's existing mixed ngModel/reactive-form warning remains visible. Production builds retain
CommonJS warnings for file-saver, deepmerge and moment-timezone. Repository lint and full units
remain red; passing bounded verification is not a green-repository claim.

**Non-vacuous isolated controls.** Removing About's LICENSE pipe or NotFound's 404MESSAGE pipe
causes exactly the two translation tests in that page to fail rendered-text assertions. Redirecting
About's Back to `/legal` or NotFound's Back to `/about` causes exactly the two navigation tests to fail
at the actual `Router.url` destination assertion, not a missing-link or setup error. Each control reports
**exit 1 / 2 failed / 3 passed / 5 total**. Templates are restored before the passing recovery run.

Additionally, a disposable impure snapshot pipe uses `untracked(() => translate.instant(key))` instead
of the real pipe's reactive signal read. Under OnPush, deferred loading and mounted locale switching
fail with stale text (**2 failed / 3 passed** per page). Under Eager, the identical snapshot-pipe tests
pass (**5/5** per page). This demonstrates that auto-detection/zone traversal does not mask an
unnotified OnPush child. Restoring the actual pipe/spec/source passes **5/5** per page again.
These negative-control overrides exist only in disposable copies, never in application sources.

**I1-checkpoint diagnostic disposition.** The earlier six-row KL03-L1 inventory is preserved as history.
About and NotFound are resolved by the verified and accepted explicit-OnPush implementation.
At this I1 checkpoint, App, Creator, Legal and Settings remained OPEN; I2 below supersedes Legal only.
The historical four-row inventory retains
`@angular-eslint/prefer-on-push-component-change-detection`, severity error, column **44**:

| Unchanged component source | Line | Disposition |
|---|---:|---|
| `client/app/app.component.ts` | 35 | OPEN |
| `client/app/creator/creator.component.ts` | 35 | OPEN |
| `client/app/legal/legal.component.ts` | 22 | OPEN |
| `client/app/settings/settings.component.ts` | 42 | OPEN |

**Retained failures and evidence.** `.git/duely-batch-20261120/kl03-l1-d1-i1/` preserves entry hashes,
exact source/document snapshots, original attempt logs and verification scripts. The first targeted
attempt failed two Creator-destination tests because test setup lacked the production date adapter;
adding that provider repaired setup without mocking Creator or weakening the destination assertion.
The original attempt-2 summary is not the final oracle: its failed-name parser returned empty arrays,
and destination assertions were subsequently tightened. `final-run/runner.mjs` fails closed on two
named baseline failures; `final-run/gate-summary.json` records **61 passing checks** on the final sources.

The supplemental run's two reporting-count checks initially counted **40** polling assertion log
entries as failed tests, instead of the **two** final failed-test reports. Runtime controls behaved as
expected. The failed report is retained unchanged; `verify-controls.mjs` replays the same logs and
corrects only those counts, adding exact navigation-test identities and input hashes.
`final-run/corrected-supplemental-verification.json` records **54 passing checks** with that correction's
provenance. No test assertion, runtime log or previous evidence was rewritten to obtain that result.
`document-verification.json` binds the final source/gate hashes, acceptance status and unchanged
nonapproved inputs/prior evidence; KL04 and the remaining register are preserved.

Only the four approved component/spec files and this document changed during I1. The existing
ESLint repair, manifests/lock, configuration, other components, date/form/export contracts, prior
captures/distributions and Git HEAD/index/ref/log inputs are preserved. Personal notes remain
excluded and untouched. Lifecycle scripts remain disabled; no browser/E2E, desktop/binary package,
fresh audit/scanner, container-security improvement or performance benchmark is claimed.

**Acceptance/checkpoint record:** the user accepted I1 and authorized the six-file commit above.
`acceptance-precommit-verification.json` preserves the accepted document/source hashes and confirms
unchanged nonapproved inputs; the earlier pre-acceptance verification remains preserved. The checkpoint
succeeded as `c77b8539913179fef583bd2ced35ec246bb64648`, with a clean tracked worktree and no push.

**Next-step disposition:** the authorized checkpoint completed before the separately approved
**KL03-L1-D1-I2** began. Its accepted result follows. I3 now has separate approval; I4/I5 remain
unapproved, and **KL06 must precede I4**.
Subsequent Git checkpoints, dependency remedies and security successors require separate explicit
authorization. No unapproved successor starts automatically.

<a id="kl03-l1-d1-i2"></a>
##### KL03-L1-D1-I2 — Legal notification-aware OnPush implementation, 2026-11-20

- **Status:** DONE; implementation verified and accepted 2026-11-20.
- **Owner/needs:** coordinator; accepted D1/I1 and the explicit conditional I2 approval above.
  The successful `c77b853` checkpoint satisfied that condition before I2 execution.
- **Scope:** Legal component and its existing spec, isolated Docker gates/controls and this record.
  No App, Creator, Settings, dependency, lint-policy or date/form/export change.
- **Decision gate:** Legal-only result accepted; App, Creator and Settings were OPEN at this checkpoint.
  I3 is separately approved for Settings, without App/Creator or Git authority.
- **Attention:** configured sound accompanied the acceptance question; acceptance is now recorded.
- **Commit:** No staging, commit or push is authorized for I2. Source/spec/document changes remain
  unstaged/uncommitted. The earlier six-file checkpoint does not grant this Git step.

**Implemented change.** Legal explicitly selects `ChangeDetectionStrategy.OnPush`, constructor-injects
`ChangeDetectorRef`, and calls `markForCheck()` immediately after the existing `buildContent()` string
assignment. Its three `instant()` calls, synchronous string assembly, `onLangChange` subscription and
`ngOnDestroy()` unsubscribe are preserved verbatim. Template, styles, dictionaries, routes and
production providers are unchanged; no signals/DI modernization or translation-policy change.
Legal binds plain `content` through `innerHTML`, not TranslatePipe, so subscription-driven writes own
an explicit view notification. The pinned ngx-translate implementation emits `onLangChange` from
`changeLang()` synchronously for preloaded data or after the deferred loader's successful observable
emission; this implementation does not rely on an assumed Promise-based event schedule.

The existing creation suite is retained. **Five new tests** cover exact settled EN string/rendered HTML;
deferred EN then DE loading after initial paint; mounted EN → DE → EN switching; and route destruction
with either loaded translations or an outstanding load. They use real EN/DE dictionaries, actual
`/legal` and `/about` routes, `RouterTestingHarness`, and the existing zone-based mode. Test-owned
loader subjects simulate delayed completion. Initial auto-detection is established before assessed
updates; afterward tests only await scheduling, without a click, manual fixture refresh or strategy
override. Teardown tests prove the replacement route is mounted and the live translation service
really emits after Legal destruction; the old content remains unchanged and Legal's three translation
keys are not requested. Test-owned event subscriptions and spies are restored.

**Measured Docker gates.** Linux arm64, Node **26.13.1**, unchanged pinned
`node:26-slim@sha256:e6bedef217677b276c591795e169840edd9096dbf13f29df8ef8d1856b8820bc`.
The workspace is read-only; one isolated strict installation/dependency tree is retained across two
candidate attempts. Only new I2 evidence is writable; source copies and build output are disposable
container paths. No host Node/npm execution or distribution replacement occurred.

| Gate | Measured result |
|---|---|
| Strict `npm ci --ignore-scripts --strict-peer-deps --engine-strict --no-audit --no-fund`; `npm ls --all --json` | Both exit **0** |
| Original Legal source/spec, accepted-I1 baseline lint | **exit 1 / 4E / 7W** |
| Final Legal OnPush candidate lint | **exit 1 / 3E / 7W**; exact baseline warning paths/rules/messages/positions retained |
| Original full unit baseline | **exit 1 / 2 failed / 139 passed / 141 total** |
| Final full unit candidate | **exit 1 / 2 failed / 144 passed / 146 total**, exact same two failing test identities |
| Final new spec with original Eager Legal source | **exit 0 / 6 passed / 6 total** |
| Final spec with notification-aware OnPush Legal | **exit 0 / 6 passed / 6 total** |
| App/spec/server/Electron `tsc --noEmit` projects | All four exit **0** |
| Angular development and production builds | Both exit **0**, output only under `/tmp` |
| Restored-source recovery after both controls | **exit 0 / 6 passed / 6 total** |

Repository lint and full units remain red. Exact retained failures are:

- `client/app/DatesAndCollisions/CollisionDetector.spec.ts > CollisionDetector > should return all holidays of Lower Saxony and the city of Augsburg in Bavaria of the year 2032`
- `client/app/creator/creator.component.spec.ts > CreatorComponent > should call saveText and getICalString if input is valid`

Neither failure was fixed, skipped or reinterpreted as passing. Creator's mixed ngModel/reactive-form
warning remains. Production builds retain file-saver, deepmerge and moment-timezone CommonJS warnings.

**Non-vacuous isolated controls.** Removing only `markForCheck()` makes exactly the deferred-load and
mounted-language tests fail rendered `innerHTML` assertions while raw `content` has rebuilt correctly:
the view retains translation keys or English text. Zone traversal/auto-detection does not mask the
unnotified OnPush child. Removing only `unsubscribe()` makes exactly the two teardown tests fail
because the destroyed component's content changes after a real language event. Each control reports
**exit 1 / 2 failed / 4 passed / 6 total**, exact expected failure names and **two** final assertion-error
reports, not setup failures. Source is restored in `finally` after each control; recovery passes all six.
No negative-control mutation reaches application sources.

**Superseding diagnostic disposition.** Original six-row and I1 four-row inventories remain history.
About/NotFound remain accepted and committed. Legal's diagnostic is resolved by this verified explicit
OnPush/notification implementation, accepted 2026-11-20. At the I2 checkpoint, App, Creator and Settings remained OPEN
under `@angular-eslint/prefer-on-push-component-change-detection`, severity error, column **44**:

| Unchanged component source | Line | Disposition |
|---|---:|---|
| `client/app/app.component.ts` | 35 | OPEN |
| `client/app/creator/creator.component.ts` | 35 | OPEN |
| `client/app/settings/settings.component.ts` | 42 | OPEN |

**Retained evidence and preservation.** `.git/duely-batch-20261120/kl03-l1-d1-i2/` retains the successful
postcommit entry capture (**11,833** protected-input files), exact original Legal source/spec/document,
strict-install/tree logs, baseline and both candidate attempts. The first attempt failed both teardown
tests under original Eager and candidate OnPush: its service-wide `instant()` no-call assertion also
caught About's legitimate LICENSE/DEVELOPER/ARCHITECTURE USED/BACK translations after navigation.
The final assertion scopes calls to Legal's exact three keys, retains unchanged-content and real-event
checks, and strengthens native mounted/destination checks. No other view is mocked or modified.
The failed attempt and request markers remain unchanged; no reinstall or evidence overwrite occurred.

`gate-summary.json` records **46 passing checks** for final attempt 2, exact baseline failure/warning
parity, type/build exits, control failures, recovery and source/lock/config hashes. Failed attempt 1
commands remain in its chronological command inventory and `attempt-1-stopped.json`; they are not
misrepresented as passing.

The initial `document-verification.json` passed **13/14** checks but failed byte-for-byte preservation
solely for `.git/index`: its binary hash changed from
`0ea0a9adce2d67c87a79ce664d469f4e41ac076beec2fd9ac78d9836d72e6813` to
`8e2be06cb51570ba7f32bc8ad044c0fa289b3e424a4a2eec934ea9b26614d6bf`.
That failed report is preserved, not reclassified as passing. Read-only Git diagnostics confirm an
empty staged diff against `c77b853` and only the three approved unstaged paths. A Docker index parser
verifies the index checksum and all **134** stage-zero path/mode/blob entries, reconstructing exactly
checkpoint tree `c8bf7946240e716e64817d1b7d895ef7b4fdc4d7` (**9 passing validation checks**).
This establishes tracked-tree preservation despite binary index-cache drift; the exact metadata bytes
were not preserved, and no index restoration or other Git mutation was performed to hide that fact.

`index-recovery-validation.json` retains both index hashes, parsed entries, tree equality and the
original failed-report hash. `verify-index-recovery.mjs` preserves the original verifier and writes its
bounded generated successor; only the index byte-equality assertion is superseded by validated
semantic equivalence. Final `document-index-recovery-verification.json` binds the current index to
that validation, preserves the failed report, and checks all **11,830** other nonapproved-input/prior-evidence
hashes plus current source/document/gate hashes, exact bounded Legal transformation, retained creation
suite and accepted I1. KL04 and the remaining register are preserved. No install, application test or
source rerun was needed for this evidence-only recovery.

At I2 verification, only Legal source/spec and this document had content changes after the checkpoint.
App/Creator/Settings and all other sources, manifests/lock, lint/configuration, date/form/export contracts, previous captures
and distributions, I1/D1 evidence and Git HEAD/ref/log inputs are byte-preserved; the index's tracked
tree is preserved with the explicit binary-cache exception above. Personal notes remain excluded and
untouched. No browser/E2E, desktop/binary packaging, fresh security scan, image improvement, performance
benchmark, dependency remedy or broader security acceptance is claimed.

**Acceptance / next-step disposition:** I2 is accepted and complete under the user's exact statement
above; no I2 staging, commit or push is authorized. I3 has separate explicit approval and begins only
within its existing bounded Settings scope. I4/I5 and Git steps remain unapproved; **KL06 must precede I4**.
Earlier verification hashes bind the pre-acceptance document; those reports remain unchanged.

<a id="kl03-l1-d1-i3"></a>
##### KL03-L1-D1-I3 — Settings change-detection safety, 2026-11-20

- **Status:** DONE; implementation verified and accepted 2026-11-20.
- **Owner/needs:** coordinator; accepted D1/I2 and explicit I3 authorization above, satisfied.
- **Scope:** Settings component and existing spec, rendered UI guards, Docker gates/controls and this record.
- **Characterization first:** original Eager behavior passed the new guards before metadata migration;
  the exact final spec was subsequently recharacterized under original Eager and passed again.
- **Stop:** any behavior-contract conflict; no holiday-backend/cascade cleanup or other-source repair.
  No reproduced conflict required scope expansion.
- **Decision gate:** I3 result accepted; App and Creator remain OPEN.
- **Attention:** configured sound accompanied the acceptance question; acceptance is now recorded.
- **Commit:** No staging, commit or push is authorized for I3 or the accepted uncommitted I2 changes.

**Execution entry and bounded change.** Docker capture verifies the accepted I2 source/document hashes
and final preservation report, then records **11,893** input/prior-evidence hashes plus original Settings
source/spec and the I2 pre-acceptance document. Git remains at `c77b853`; only existing Legal
source/spec/document changes were present at entry, unstaged. Settings production source changes only
`ChangeDetectionStrategy.Eager` to explicit `ChangeDetectionStrategy.OnPush`. Imports, constructor,
methods, comments, template/styles, dictionaries, routes and production providers remain unchanged.
No explicit marks, subscription, signal/DI rewrite or metadata omission was added.

**Notification ownership and characterized behavior.** Initialization builds the form, lists and
visibility synchronously in `ngOnInit()`. Real native country/state changes invoke Angular-bound
handlers; their list/visibility assignments and programmatic control resets occur within those events.
Material selections/toggle and input edits use the actual rendered controls. The pinned ngx-translate
18.1.0 TranslatePipe reads reactive signals for mounted/deferred language updates. Theme writes root
attributes synchronously; save and cancel navigate through actual routes/guard. These supported paths
pass without an extra mark. This does not promise rendering for arbitrary eventless calls to every
public method or bare `setValue()`, nor attribute an implicit NgModel mark to FormControlName.

The actual pinned date-holidays **3.39.1** catalogue establishes `DE/BY/A` for Stadt Augsburg, no states
for `SG`, and no regions for `DE/NI`. The initial speculative `AU` fixture was corrected to measured
`A` before test execution; no catalogue fixture was changed to avoid a failing behavior. Under both
strategies, choosing NI hides regions and clears the region control. Choosing SG hides state/region
and clears state, but **retains the hidden region value**; returning to DE then BY restores that region
selection. This existing behavior is preserved, not cleaned up, declared a newly repaired defect or
accepted as a broader product contract. Settings' Holidays instance is unchanged; no collision-path
HolidayCatalogService consolidation or backend change occurred.

Save still persists the complete assembled settings, applies language, applies theme, then navigates
home in the original order. The theme control remains boolean with light/dark conversion at storage.
Cancel never persists unsaved edits: populated storage reaches actual Creator and reopens persisted
Settings; empty storage remains empty and the real home guard redirects to Settings. The latter does
not assert that the guard must recreate/reset the existing Settings form.

**Rendered safety net.** The original creation suite is retained; **eight new tests** cover:

- Empty-storage initialization through the real root-to-Settings redirect.
- Persisted fields and initial country/state/region controls, including dark theme.
- Native cascade visibility, no-state/no-region resets and retained hidden values.
- Deferred EN then DE loading after first paint on the same mounted view.
- Settled mounted EN → DE → EN translation changes.
- Every edited field saved, language/theme applied, storage reloaded and Settings reopened.
- Unsaved cancel preserving the existing blob, language/theme and reopened values.
- Empty-storage cancel preserving no blob, language/theme and the actual Settings redirect.

Tests use real EN/DE dictionaries, test-owned delayed loader subjects, actual native/Material controls,
`RouterTestingHarness`, real routes/guard/storage/theme, zone-based scheduling and production icon/date
adapter providers for the actual Creator destination. Settings storage and root theme attributes are
restored after each test. Native assertions reject missing controls; action selectors are scoped to
`.actions` and require the actual translated Back/Save labels. Initial auto-detection is established
before assessed updates. Later asynchronous updates only await scheduling: no compensating click,
manual fixture refresh, test-only strategy override or mocked destination makes stale content pass.
New route activation is the legitimate rendering of a new view, not a refresh of the assessed view.

**Measured final-source Docker gates.** Linux arm64, Node **26.13.1**, pinned
`node:26-slim@sha256:e6bedef217677b276c591795e169840edd9096dbf13f29df8ef8d1856b8820bc`.
The workspace is read-only; one strict installation is retained across characterization and both
candidate attempts, with source/dependencies/build output only in disposable container paths.
Only I3 evidence is writable; no host Node/npm execution or distribution replacement occurred.

| Gate | Measured result |
|---|---|
| Strict `npm ci --ignore-scripts --strict-peer-deps --engine-strict --no-audit --no-fund`; `npm ls --all --json` | Both exit **0** |
| Original Settings source/spec, accepted-I2 baseline lint | **exit 1 / 3E / 7W** |
| Final Settings OnPush candidate lint | **exit 1 / 2E / 7W**, only App/Creator errors; exact baseline warning paths/rules/messages retained |
| Original full unit baseline | **exit 1 / 2 failed / 144 passed / 146 total** |
| Final full unit candidate | **exit 1 / 2 failed / 152 passed / 154 total**, exact same two failing identities |
| New guards on original Eager before migration | **exit 0 / 9 passed / 9 total**, characterization attempt 2 |
| Exact final spec on original Eager | **exit 0 / 9 passed / 9 total**, `final-spec-eager.json` |
| Exact final spec on metadata-only OnPush | **exit 0 / 9 passed / 9 total**, candidate attempt 2 |
| App/spec/server/Electron `tsc --noEmit` projects | All four exit **0** |
| Angular development and production builds | Both exit **0**, output only under `/tmp` |
| Restored-source/template recovery after all controls | **exit 0 / 9 passed / 9 total** |

The exact unchanged full-unit failures are:

- `client/app/DatesAndCollisions/CollisionDetector.spec.ts > CollisionDetector > should return all holidays of Lower Saxony and the city of Augsburg in Bavaria of the year 2032`
- `client/app/creator/creator.component.spec.ts > CreatorComponent > should call saveText and getICalString if input is valid`

They remain red, not skipped, fixed or reclassified. The retained Settings RouterTestingModule warning
moves from line **15** to **26** because of added imports; its path/rule/message is unchanged. The other
six warning identities remain, as does Creator's mixed ngModel/reactive-form warning. Production builds
retain file-saver, deepmerge and moment-timezone CommonJS warnings. This bounded verification is not
a green-repository, new security-risk acceptance or performance claim.

**Non-vacuous isolated controls.** Each mutation is unique, disposable and restored in `finally`;
exact named test failures and final assertion reports are required, not only a nonzero exit.

| Deliberate break | Exact failing guards | Measured result |
|---|---|---|
| Remove country `(change)="showStates()"` binding | Native cascade; save/reload | **exit 1 / 2 failed / 7 passed / 9 total**, two final assertion reports |
| Remove `storage.saveSettings(settings)` | Save/reload | **exit 1 / 1 failed / 8 passed / 9 total**, one final assertion report |
| Make cancel call save instead of goHome | Populated-storage cancel; empty-storage cancel | **exit 1 / 2 failed / 7 passed / 9 total**, two final assertion reports |
| Remove TIMEZONE TranslatePipe binding | Deferred translation; mounted language changes | **exit 1 / 2 failed / 7 passed / 9 total**, two final assertion reports |

The cascade control's save guard rejects a missing rendered state control caused by the deliberately
absent handler, not a DI/setup failure. No TypeError, ReferenceError or NullInjectorError substitutes
for the expected assertion failures. These controls prove observable cascade/persistence/cancel/pipe
regressions are detected; they do not invent a notification-removal control for a mark not needed here.
Restoration passes all nine tests and matches the original template and final source hashes.

**Superseding diagnostic disposition.** Original six-row, I1 four-row and I2 three-row inventories
remain historical. Accepted About/NotFound and Legal results are preserved. Settings' diagnostic is
resolved by this verified explicit-OnPush implementation, accepted 2026-11-20. App and Creator
remain OPEN under `@angular-eslint/prefer-on-push-component-change-detection`, severity error,
column **44**:

| Unchanged component source | Line | Disposition |
|---|---:|---|
| `client/app/app.component.ts` | 35 | OPEN |
| `client/app/creator/creator.component.ts` | 35 | OPEN |

**Retained attempts and evidence.** `.git/duely-batch-20261120/kl03-l1-d1-i3/` retains entry hashes,
original source/spec/document snapshots, catalogue query, runner/verifier, request markers and all
stdout/stderr. Characterization attempt 1 was **1 failed / 8 passed / 9 total** under Eager: a generic
`button[type=button]` selected Material's internal toggle instead of Back. Its empty-cancel pass was
not non-vacuous Back evidence. Scoping to `.actions` and asserting real labels repaired only the tests;
characterization attempt 2 passed **9/9** before metadata migration. Original failed logs remain intact.

Candidate attempt 1 passed behavior, full-unit parity, types, builds, all controls and recovery, but
failed its overall gate: lint was **3E/7W**, including one new
`@typescript-eslint/no-unnecessary-type-assertion` at spec `115:71`. Removing only the redundant value
cast in attribute restoration repaired lint without weakening runtime assertions. The exact final spec
was recharacterized **9/9** with original Eager source while the runner waited, restoring OnPush in
`finally`. `final-spec-eager.json` binds final spec SHA-256
`496d8cd5cd5f636f1e8a8068baa4e7ac41fc2e0d4cb5ef3935a9e3ed60f51113`, original Eager source
`379c513f073086ce9a8ac296de314abaf25b014a893a5ee1fd6e3ce08ea0dbe6` and restored/final OnPush source
`d80a86a599fefc5bffcf6db1894d0fefb29d3ee313c3b23c3f4d574ba03a5641`.

`attempt-1-summary.json` remains failed, not an acceptance oracle. `gate-summary.json` and
`attempt-2-summary.json` record **53 passing checks**, exact baseline/candidate identities, type/build
exits, four control outcomes, recovery and config/lock/template/source parity. Chronological commands
retain failed earlier attempts; no reinstall, suppression or evidence overwrite obtained the final pass.

**Preservation and limits.** Final `document-verification.json` binds the final source/document/gate
hashes, exact metadata-only production change, retained creation suite, accepted I2 sources/evidence,
nonapproved input hashes and KL04 onward. I3's entry capture refreshes the current index hash after I2's
explicit historical cache exception; I3 requires exact index-byte preservation, not another semantic
exception. Read-only Git diagnostics with optional locks disabled show only five approved modified
paths: accepted Legal source/spec, Settings source/spec and this document; staged diff is empty and
HEAD remains `c77b853`. Personal notes remain excluded and untouched. Other sources/configuration,
manifests/lock, date/form/export contracts, older evidence and existing captures/distributions are
preserved. Lifecycle scripts stay disabled; no browser/E2E, desktop/binary packaging, fresh audit/scan,
image-security improvement, dependency remedy or full root/Creator OnPush acceptance is claimed.

**Acceptance / next-step disposition:** I3 is accepted and complete under the user's exact statement
above. The recommended **KL06 realistic positive export coverage before I4** now has separate approval.
I4 now has separate approval after KL06 acceptance. I5, KL07, dependency/security successors and
subsequent Git work remain unapproved; nothing starts automatically. Accepted I2/I3 remain
unstaged/uncommitted, with no push. I3's final preservation verifier
passed **17 checks**, preserving **11,891** nonapproved input/prior-evidence files, including index bytes.
Earlier verification binds the pre-acceptance document and remains unchanged.

<a id="kl03-l1-d1-i4"></a>
##### KL03-L1-D1-I4 — Creator notification-aware migration, 2026-11-20

- **Status:** DONE; implementation verified and accepted 2026-11-20.
- **Authorization:** "I accept KL06 and approve KL03-L1-D1-I4." KL06 is accepted and complete;
  that implementation approval did not accept I4's then-unexecuted result in advance.
- **Acceptance:** "I accept KL03-L1-D1-I4 and approve KL03-L1-D1-I5". I4 is accepted and complete;
  I5 has separate named approval. No Git authority or other successor follows.
- **Owner/needs:** coordinator; accepted D1 assessment and KL06 safety net, both satisfied.
- **Boundary:** only Creator source/spec and this record changed. Child sources/templates, service,
  storage, routes, production providers, dependencies and lint policy remain unchanged. No production
  revalidation, dual-binding removal, child-component repair, zone-provider change or date/form/export
  semantic change is included. App remains Eager; personal notes are excluded and untouched.
- **Entry:** Docker capture passed with **12,042** input/prior-evidence hashes, original Creator source,
  accepted KL06 spec and pre-acceptance document. Older evidence, accepted Legal/Settings sources,
  manifests/lock/config, captures/distributions and index bytes are protected.
- **Commit/successors:** No staging, commit or push is authorized for I4 or accepted I2/I3/KL06 work.
  I5 is separately approved below; KL07/KL12 and dependency/security successors remain unapproved.

**Implemented notification and retained contracts**

Creator explicitly selects OnPush, imports/injects ChangeDetectorRef through its existing constructor,
and calls `markForCheck()` once after the appointment Promise assigns the shared events array and
seeds its default appointment if empty. There is no array copy, revalidation, new rejection handling,
signal/DI modernization or additional mark in handled event paths. The component-local service
provider, push/splice semantics, visibility array, bubbling header clicks and index tracking are retained.

The no-click load guards demonstrate that RouterOutlet activation and zone traversal are insufficient
for this later plain Promise write. Settled translations isolate it from unrelated signal refreshes.
Handled subtree events continue to render add/remove/visibility/collision/debug changes; the pinned
TranslatePipe's template-read signals support cold/live translations. Existing child notifications and
dual ngModel/reactive/CVA scheduling are preserved, including recurrence labels and parent-adjusted
UNTIL controls. This is not a claim that FormControlName marks like NgModel or that every programmatic
form/storage mutation is now guaranteed to notify. Debug is enabled before real form events in its guard.

**Real rendered characterization and preservation**

The five accepted KL06 tests, helpers, names and assertions are retained byte-for-byte; nine tests are
added in the existing spec, with actual child forms and Creator-local service identity assertions.
No strategy override, skipped test, all-true validity assignment, direct child repair call or forced
fixture refresh is used. After async writes, guards await actual scheduling without a compensating click.

- Real root routing with settled translations: immediate default form, About navigation and a new
  Creator/local service on return. Delayed empty and existing loads resolve only after initial empty
  rendering; the first actual form appears without a click and retains the shared events array.
- Cold EN loading followed by DE and preloaded EN switching on the same mounted Creator, with the
  first form required before translation completion can mask a missing appointment notification.
- Actual add/remove/collapse/reopen: shared array and first model retained, child recreated, edited
  title retained, rendered form count/headings/remove visibility correct, and real export preserved.
- Actual monthly recurrence labels update after start-date edits. DAILY/UNTIL and an end-date change
  preserve model `2032-04-08`, rendered `4/8/2032` and the real picker Date without changing child code.
- Actual alarm add/edit/reopen/remove, shared alarm array and real export. The 15-minute alarm is the
  existing Date `2032-04-05T08:45:00.000Z`, exported as
  `TRIGGER;VALUE=DATE-TIME:20320405T084500Z`, not a new numeric/relative-trigger contract.
- Real DAILY/COUNT=3, a date exclusion, EXDATE `20320406T090000`, real collision array/table reason and
  date, updated debug JSON, then NEVER/regeneration removing the collision table.
- Real advanced tentative status/Europe-Berlin timezone export, return to floating, all-day dates
  `DTSTART;VALUE=DATE:20320405` / `DTEND;VALUE=DATE:20320406`, hidden times and retained time on return.
- KL06's real valid/required/maxlength guards still drive DOM controls and validation into the actual
  generator/saveText/File boundary: `duely.ics`, `text/calendar`, meaningful ICS payload and no invalid
  generation/saving/download. Only the external FileSaver boundary is mocked.

All of these expectations passed the original Eager source before the exact final spec was used for
OnPush. An initial speculative relative alarm assertion was corrected from inspected production code
before execution, not by changing the product contract.

**Measured Docker gates — final candidate attempt 1**

All execution used Linux arm64 Node **v26.13.1**, `TZ=UTC`, the unchanged pinned image
`node:26-slim@sha256:e6bedef217677b276c591795e169840edd9096dbf13f29df8ef8d1856b8820bc`,
a read-only workspace and disposable installation/build outputs. One strict installation was retained
for baseline, characterization, supplemental metadata control and candidate; lifecycle scripts remained
disabled. The main runner exited 0 with **67/67 checks passing**. Expected-red gates and deliberate
controls are not a claim that repository lint/full units are green.

| Gate | Measured result |
| --- | --- |
| Strict `npm ci --ignore-scripts --strict-peer-deps --engine-strict --no-audit --no-fund`; installed tree | Both exit 0 |
| Accepted-KL06 full baseline | 1 failed/154 passed/155 total; exact independent holiday name |
| Original Eager final-spec characterization, attempt 2 | 14 passed/14 total; exact 2 errors/7 warnings lint identities retained |
| Final OnPush Creator spec | 14 passed/14 total |
| Full candidate units | 1 failed/163 passed/164 total; exact same holiday name |
| Final lint | Exit 1, 1 error/7 warnings; only Creator's strategy error removed |
| Client app/spec, server and Electron `tsc --noEmit` | All four exit 0 |
| Angular development and production builds | Both exit 0; existing file-saver/deepmerge/moment-timezone CommonJS warnings retained |
| Restored candidate control recovery | 14 passed/14 total |
| Protected isolated inputs and final source/spec parity | All hashes match |

**Remaining independent failure:**
`client/app/DatesAndCollisions/CollisionDetector.spec.ts > CollisionDetector > should return all holidays of Lower Saxony and the city of Augsburg in Bavaria of the year 2032`.
KL08/KL09 retain the fixture/time-policy decision boundary. No oracle, failure identity or assertion
was changed. The sole lint error is `client/app/app.component.ts:35`,
`@angular-eslint/prefer-on-push-component-change-detection`; all seven previous warning identities
remain. Creator's finding is verified repaired and I4 is accepted; App remains OPEN, not suppressed.

**Non-vacuous controls and retained failed evidence**

Each candidate mutation is unique, disposable, restored in `finally`, and requires exit 1, exact
predeclared failing identities/counts and final AssertionError reports, without setup-error substitutes.

| Deliberate break | Exact measured result / final assertion reports |
| --- | --- |
| Remove Promise-completion mark | All 13 tests except creation truthiness fail; 13 failed/1 passed/14 total, 11 grouped assertions |
| Remove service removal call | Shared list/add/remove/collapse/reopen test only; 1 failed/13 passed/14, one assertion |
| Remove collision assignment | Real collision/debug/export test only; 1 failed/13 passed/14, one assertion |
| Substitute empty calendar for generation | Five positive export flows: original KL06 positive, list, alarms, collision/debug and advanced; 5 failed/9 passed/14, five assertions |
| Remove saving but retain generation | Same five positive flows; 5 failed/9 passed/14, three grouped assertions |
| Remove external download call | Same five positive flows; 5 failed/9 passed/14, three grouped assertions |
| Remove invalid-input return | Both required/maxlength invalid flows; 2 failed/12 passed/14, two assertions |

Two pre-candidate harness failures remain visible and immutable:

1. Characterization attempt 1 passed 14/14 behavior but added a `no-this-alias` lint error in the delayed
   load spy. The test-only alias was removed; the actual local service is retrieved from the routed
   injector and asserted against the spy context. Attempt 2 recharacterized all 14 and retained exact
   baseline lint identities, without a suppression. Both attempts and request markers are retained.
2. `metadata-control-summary.json` remains **failed**: its anticipated set omitted the immediate-load
   and cold-translation startup tests. Actual metadata-only OnPush produced 13 failed/1 passed/14,
   all missing-rendered-form assertions, followed by restored Eager 14/14. Vitest groups the two invalid
   tests and the two delayed tests, giving 11 final assertion reports for 13 identities. A separately
   named `metadata-reconciliation.json` independently parses/binds the retained logs, records the
   discrepancy and passes 11 checks; it is reconciliation, not a new test run or overwritten pass.
   The candidate's predeclared notification-removal control then reproduces the exact 13 names and
   11 assertions, and candidate recovery passes 14/14. No assertions or independent oracle changed.

The accepted KL06 payload-emission control and all its evidence remain protected; no fresh event-emission
control or browser acceptance is invented here. The five unchanged KL06 payload guards also remain
bound to both strategies' successful final-spec runs.

**Evidence, source bounds and preservation**

Evidence root: `.git/duely-batch-20261120/kl03-l1-d1-i4/`. Entry snapshots, strict-install/tree/baseline
logs, both characterization attempts, original failed metadata control, separate reconciliation,
predeclared candidate marker, seven controls, recovery and passed `gate-summary.json` are retained
with exclusive report writes. The final spec exactly matches successful original-Eager characterization.

- Original Eager source SHA-256: `95853e0b3a39a3a16996af213e7d3d24a61bc9712ce6f5d28c80e0e917f8ef1d`.
- Final Creator source SHA-256: `56557dcebdbbd97f213c82452f41b28c922a6e2af080545271b8edbab509572c`.
- Final Creator spec SHA-256: `6886671522818987c7b8f38ffb9e3cb8023cdbc22cbbd203c5063cb8d2c4ab7a`.
- Pre-record Docker preservation passed **24 checks**, retaining **12,040** nonapproved
  input/prior-evidence files, including exact index bytes. It also verifies the precise four production
  edits and byte-identical retained KL06 coverage. `source-verification.json` binds all existing I4
  evidence. Final pre-acceptance `document-verification.json` passed **37 checks**, retaining **12,040**
  protected files and binding that record, source/spec, gate/reconciliation reports, prior evidence
  and unchanged KL07 onward. It remains immutable; I5's entry captures this accepted state.
- Read-only Git diagnostics with optional locks disabled show only seven expected modified paths:
  Creator source/spec, accepted Legal source/spec, accepted Settings source/spec and this document.
  Staged diff is empty; HEAD remains `c77b853`. No staging, commit, push or index restoration occurred.
- No fresh E2E/browser screenshots, desktop/package acceptance, dependency/security scan/audit,
  performance result, zone-provider change or application-shell OnPush acceptance is claimed.
  Existing captures/distributions, configuration, child/service/storage sources and older evidence
  remain byte-protected; no unrelated work was consolidated.

**Acceptance / next step:** I4's bounded Creator result is accepted and complete under the exact statement
above. The recommended I5 application-shell scope now has separate approval; its result is not accepted
in advance. KL07/KL12, dependency/security remedies and Git work do not start automatically.

<a id="kl03-l1-d1-i5"></a>
##### KL03-L1-D1-I5 — Application-shell strategy, 2026-11-20

- **Status:** DONE; implementation verified and accepted 2026-11-20.
- **Authorization:** "I accept KL03-L1-D1-I4 and approve KL03-L1-D1-I5". I4 is accepted and complete;
  I5 has separate named approval, without Git authority or approval of other successors.
- **Acceptance:** "I accept KL03-L1-D1-I5 and approve KL07." I5 is accepted and complete;
  KL07 has separate read-only audit approval, without repair, deletion or Git authority.
- **Owner/needs:** coordinator; accepted D1 assessment and I4, satisfied.
- **Boundary:** App source/spec and this record only. The sole production edit is explicit App Eager
  to OnPush. No additional mark, signal, DI modernization, template/style or provider change was needed.
  Accepted descendants, local services/shared arrays, forms, dates and exports stay unchanged.
- **Conflict gate:** no behavior-contract conflict or unnotified-descendant blocker was reproduced.
  The retain-Eager/request-decision gate was not needed; no descendant repair was performed.
- **Entry:** Docker capture passed with **12,119** protected input/prior-evidence hashes, original App
  source/spec and pre-acceptance document. Accepted I4 source/spec and all earlier evidence, exact
  index bytes, configurations, captures/distributions and unrelated work are protected. Personal notes
  are excluded and untouched.
- **Commit/successors:** no staging, commit or push is authorized for I5 or earlier accepted changes.
  KL07/KL12 and dependency/security successors still require separate approval.

**Notification ownership and actual-root characterization**

App retains its synchronous language/fallback configuration and persisted-theme application. Its
footer uses the pinned ngx-translate pipe's template-read signals. Actual RouterOutlet activation,
handled shell/subtree events and accepted descendant notifications support the exercised routes.
Accepted Creator's Promise-completion mark remains necessary and unchanged; it propagates through
the actual OnPush App shell. Settled translations isolate both delayed startup guards from an
unrelated translation refresh. ThemeService writes document-root attributes directly, not an App
plain template field. No new App-owned asynchronous plain state required an explicit notification.
This is a bounded result, not a guarantee for arbitrary future programmatic form/storage mutations.

The original two tests and their setup remain byte-identical; nine actual-shell guards are appended.
They create App itself with production appConfig providers, replacing only the external translation
loader, and retrieve App's real RouterOutlet directive from its injector. No second harness outlet,
strategy override, post-async detectChanges, skipped assertion or compensating click is used.

- Empty storage: actual root redirect to Settings, real native control, shell branding/icon and
  translated footer, default red/light root attributes and no persisted settings.
- Populated storage: actual Creator startup/form/shared local service array, exact saved settings,
  English footer and blue/dark root attributes.
- Both storage states: real About/Legal/Settings/home shell clicks and programmatic routes, actual
  routed page content, wildcard 404 and home redirect behavior beneath the same App instance.
- Delayed empty/existing Creator loads: no form before release, then the real default/existing form
  without a click, local service/spy identity and shared array retained beneath settled translations.
- Cold English and persisted cold German: raw keys before completion, actual cold/live/cached
  language switches and return, same App and Creator instances, without a click or forced refresh.
- Actual Settings controls/save/reopen/cancel: unsaved selections do not persist or apply, save
  navigates to Creator and changes language/theme, fresh storage reads agree, reopening restores
  controls and cancel preserves the blob, theme, translations and same App.

Test setup uses nonmatching initial root attributes and restores prior state afterward; real initial
ThemeService application cannot be masked by inherited attributes. All final guards passed Eager
before the exact same spec passed OnPush. No descendant repair or independent oracle change occurred.

**Measured Docker gates — final candidate attempt 1**

One strict installation was retained for baseline, both characterization attempts and candidate.
All execution used Linux arm64 Node **v26.13.1**, `TZ=UTC`, lifecycle scripts disabled, the pinned image
`node:26-slim@sha256:e6bedef217677b276c591795e169840edd9096dbf13f29df8ef8d1856b8820bc`,
a read-only workspace and disposable installation/build outputs. Main runner exited 0; **64/64**
acceptance gate checks pass. Expected-red units and controls are not a claim of a green full suite.

| Gate | Measured result |
| --- | --- |
| Strict npm ci with ignored scripts, strict peers/engines; installed tree | Both exit 0 |
| Accepted-I4 baseline | 1 failed/163 passed/164; exact independent holiday identity; lint 1E/7W |
| Original Eager final-spec characterization, attempt 2 | 11 passed/11; exact baseline lint identities |
| Explicit App OnPush targeted spec | 11 passed/11 |
| Full candidate units | 1 failed/172 passed/173; exact same holiday identity |
| Final lint | Exit 0, 0 errors/7 warnings; only App strategy error removed |
| Client app/spec, server and Electron tsc --noEmit | All four exit 0 |
| Development and production builds | Both exit 0; existing file-saver/deepmerge/moment-timezone CommonJS warnings retained |
| Restored candidate control recovery | 11 passed/11 |
| Protected isolated inputs and final source/spec parity | All hashes match |

The independent failure remains exactly:
`client/app/DatesAndCollisions/CollisionDetector.spec.ts > CollisionDetector > should return all holidays of Lower Saxony and the city of Augsburg in Bavaria of the year 2032`.
KL08/KL09 own its fixture/time-policy decision; no assertion, fixture or failure identity changed.
All 14 accepted Creator tests pass in the full run. The seven lint warning identities remain:
RouterTestingModule deprecation in About/App/NotFound/Settings specs, provideAnimationsAsync in
app.config.ts, and saveAs in Electron/web storage services. No lint rule was suppressed or weakened.
The original six strategy diagnostics are now verified repaired across I1–I5; I5 acceptance is pending.

**Non-vacuous controls and retained failed evidence**

Each predeclared unique mutation affects only a disposable Docker copy and is restored in finally.
Exact failing identities/counts and genuine AssertionError reports are required, not setup exceptions.

| Deliberate break | Measured result / final assertion reports |
| --- | --- |
| Disable actual About routerLink | Both shell-route guards; 2 failed/9 passed/11, two assertions |
| Remove About footer translation pipe | All nine rendered-shell guards; 9 failed/2 passed/11, seven grouped assertions |
| Remove App constructor theme application | Empty startup, persisted startup and Settings save guard; 3 failed/8 passed/11, three assertions |
| Remove Settings theme application on save | Settings save/reopen guard only; 1 failed/10 passed/11, one assertion |
| Remove Settings language use on save | Settings save/reopen guard only; 1 failed/10 passed/11, one assertion |

Characterization attempt 1 remains **failed** and immutable: **9 failed/2 passed/11**, all at the shared
helper's incorrect RouterOutlet componentInstance access, plus one new `unsafe-member-access` lint
error (2E/7W). This was a test-seam defect, not an App/descendant strategy conflict. Typed directive
retrieval retained the activation assertion; no expectation was removed. Attempt 2 passed all 11 and
exact 1E/7W lint identities. Its exact spec is bound to the successful candidate and recovery.
The preserved command history retains the failed first expected-zero exit; only successful acceptance
gates feed the passed aggregate, and the verifier explicitly accounts for that historical mismatch.
Existing original-suite missing-icon stderr and Creator dual-binding warnings remain visible, not
suppressed. Prior I4 notification/export controls and evidence are preserved; no fresh browser claim.

**Evidence and preservation**

Evidence root: `.git/duely-batch-20261120/kl03-l1-d1-i5/`. Exclusive entry/request markers, strict-install,
tree/baseline, both characterization attempts, candidate, five controls, recovery and gate-summary.json
remain retained. No failed log or report was overwritten or reclassified as a pass.

- Original Eager App source SHA-256: `fe742b7d8e4723f2f0478d4465daf2ac4e8e93e73eca1a430e7f462fc82e739a`.
- Final App source SHA-256: `f3a9453a200073a7600b13901a85b3154bc8c80f1eaef62fe7e8cbc32b397fb8`.
- Final App spec SHA-256: `a4ef91236ac285bd66cc5c39483fe148603f5799a039b462615b95032ccf30c1`.
- Pre-record Docker source preservation passed **37 checks**, retaining **12,117** nonapproved
  input/prior-evidence files, including exact index bytes and all I4 evidence. It verifies the precise
  one-line production change, byte-identical original suite, hashes, independent lint/unit parsing,
  failed-history accounting and all control reports. Exclusive source-verification.json binds evidence.
- Separately versioned verify-final.mjs preserves the executed pre-record verifier and evidence,
  and checks this pre-acceptance record, unchanged source/spec and byte-preserved KL07 onward.
  Comparing I4's measured body accounts only for its two exact already-authorized acceptance wording
  updates against the pre-acceptance entry document; no measurement or historical evidence changes.
  Its exclusive document-verification.json must pass before acceptance is requested.
- Read-only Git diagnostics with optional locks disabled show only nine expected modified paths:
  App source/spec, accepted Creator/Legal/Settings source/spec and this document. Staged diff is empty;
  HEAD remains `c77b853`. No staging, commit, push, index restoration or unrelated consolidation occurred.
- No fresh E2E/browser/screenshots, desktop/package acceptance, audit/security scan, dependency remedy,
  performance result, zone-provider or lint-policy change is claimed. Existing captures/distributions,
  accepted sources and configurations remain byte-protected.

**Acceptance / recommended next-step disposition:** I5 is accepted under the exact statement above.
The recommended read-only KL07 coverage/dead-code inventory now has separate approval for demonstrated
findings and scoped recommendations, no repairs or deletions. KL12, security/dependency remedies and
Git work remain separately unapproved; no other successor starts automatically.

<a id="kl04"></a>
#### KL04 — Mitigate production-image exposure
- **Status:** DONE 2026-11-27 and committed with its [record](#kl04-impl). **Owner:** coordinator.
  **Needs:** KL03 and approval of the selected mitigation — both satisfied.
- **Sources:** (d.6); Dockerfile, docker-compose.yml, server manifests/build output.
- **Decision gate:** Compare a supported refreshed Node/base image, a smaller compatible runtime without unnecessary npm/tooling, or documented retention. Decide image pinning and refresh cadence; do not assume an alternative base exists.
- **Scope:** Compare the root production install with actual server needs; reduce shipped dependencies only through reproducible locks/installs. Preserve Node features, CA certificates, non-root execution, compression, licences and Node healthcheck.
- **Exit/evidence:** One clean build per approved image target, SBOM/scans before/after, runtime inventory, server probes, healthcheck negative control and route/export acceptance. Record residual findings; do not promise zero CVEs or reuse old base-layer evidence.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval, image/install design or unresolved vulnerabilities; explain the needed response.
- **Commit:** After approval and acceptance, commit approved runtime/container changes and evidence summaries under the commit contract.

<a id="kl04-impl"></a>
#### KL04 — A production runtime that ships only what the server loads (2026-11-27)

- **Status:** DONE 2026-11-27 and committed with this record; the measured image is the built image
  (`duely-kl04-after:20261127`, `sha256:8536a93c…`). **Owner:** coordinator.
- **Authorization:** 2026-11-27 — "I approve KL04." opened the task, and the entry's design gate then
  took two selections: "Slim install + drop npm (Recommended)" and "Pin digest, review per cycle
  (Recommended)". The task approval on its own authorized none of the three candidate mitigations;
  this record states what those two selections produced and what they left behind.
- **Decision taken (the entry's gate):** the runtime stage installs the server's own manifest instead
  of the root one, stops shipping the npm tooling it never runs, copies its licence, and pins the base
  by digest with a review on every new `node:26-slim` or dependency cycle. The base family stays
  `node:26-slim`: no alternative family exists locally, and an unmeasured one cannot be assumed.
- **KL46 UPDATE — 2026-12-05:** that family sentence is superseded for the runtime stage, not rewritten.
  [KL46](#kl46-impl) measured the families this record declined to assume and moved `production-server`
  to `node:26-alpine`, where the production recipe scans zero rows against the 51 recorded below. The
  build and development stages stay on `node:26-slim`, and the digest this record pinned is still the
  same digest — it now lives in `docker-compose.yml` instead of the Dockerfile.

**Window, and what it had to reach.** One network window did everything that cannot run offline: it
pulled the base tag (which had moved since KL03) to discover the current digest, generated
`server/package-lock.json`, built both images, and downloaded the trivy database once. Every scan,
probe, inventory and comparison afterwards ran with `--network none --pull never`, and the scans take
a `docker save` tar so the scanner never needs the host daemon either.

**Measured before any change** (offline; `.git/duely-batch-20261127/kl04/decision-inputs.txt`)

| Fact | Value |
| --- | --- |
| Base KL03 measured | `node@sha256:e6bedef2…`, Debian 13.7, node 26.13.1 / npm 11.20.0 |
| Runtime install | `npm ci --omit=dev` from the **root** manifest: 117 packages, 107,095,296 B |
| What the server loads | `scripts/build.mjs` externalises `express` + `compression` only |
| Installed and never loaded | 38 packages: 9 `@angular/*`, the whole `date-holidays` chain, `ical-generator`, `rxjs`, `zone.js`, `parse5`, `zod`, … |
| Production-scope npm audit | 0 findings (KL03) — the slimming removes size and surface, not an advisory |

**Compared and rejected**

| Alternative | What it would have moved | Result |
| --- | --- | --- |
| Refreshed base image on its own | 58 high rows to 57 (Debian 13.8 fixes `zlib1g`) | Rejected as the whole remedy: it leaves all 38 unused packages and the six npm rows in place. Adopted *alongside* the install change instead. |
| A different base family (alpine, distroless) | an unknown row set | Rejected: no image exists locally, the family change would need musl/distroless revalidation, and the entry forbids assuming an alternative base. Kept as a trigger, not a plan. |
| Remove npm only | 58 to 52 high rows | Rejected: the 192 MB install layer, which is where the size actually is, would stay. |
| Documented retention | nothing | Rejected: every reachable row and the whole 38-package surplus are removable without touching the served artefact. |
| **Server-manifest install, npm removal, digest pin, licence copy** | — | **Chosen.** It is the only option that moves both the size and the row count, and every part of it is checkable offline. |

**Product change**

- **`server/package-lock.json` is new and committed.** The runtime stage installs from
  `server/package.json` (express 5.3.0, compression 1.8.2) through a lock resolved once in the window;
  `npm ci --omit=dev --no-audit --no-fund --ignore-scripts` installs 70 top-level packages /
  2,688,804 B instead of 95 / 107,095,296 B. The root `package.json` and `package-lock.json` are
  untouched. The new closure differs from the root lock's closure of the same two externals in six
  patch/minor bumps — `encodeurl` 2.0.0→2.0.3, `es-object-atoms` 1.1.1→1.1.2, `object-inspect`
  1.13.4→1.14.0, `on-finished` 2.4.1→2.4.2, `range-parser` 1.2.1→1.3.0, `router` 2.2.0→2.3.0 — which
  the wire-level probes below cover. `--ignore-scripts` is safe because that closure is pure
  JavaScript; a future native dependency must revisit the flag.
- **npm leaves the runtime filesystem.** `rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm
  /usr/local/bin/npx` runs in its own layer after the install. The base layer still contains npm, so
  the pull does not shrink from this step; the merged filesystem and every scanner that reads it no
  longer contain `undici@6.28.0` or `brace-expansion@5.0.9`. Nothing at runtime needs npm: the command
  is `node`, and the Compose healthcheck is `node -e`.
- **The base is pinned by digest** at `node@sha256:abe7e5a82b61a8ef67b315b85497c9e65173387ccf2f4a029248184b8e020be5`
  (Debian 13.8, node 26.13.1, created 2026-11-24) in all three stages, with the review rule written
  beside it. The tag had moved since KL03 measured 13.7, so the pin is the currently supported digest,
  scanned before adoption.
- **`LICENSE` is copied into the runtime stage** (`sha256:2684de17…`, identical to the repository
  file). The stage previously distributed no project licence at all.
- **Unchanged deliberately:** `USER node` (uid 1000), the Node-bundled 118 TLS roots, `EXPOSE 8000`,
  the command, the Compose healthcheck, the `builder` and `development` stages' tooling, and
  `dist/server` itself — including `app.js.map`, which sits outside `static/` and is therefore never
  served.

**Errors found and fixed during the window (recorded, not hidden)**

- The first probe reported **400** for both bundle assets. The cause was the probe, not the image:
  `node:http` needs an origin-form path and the bundle names in `index.html` are relative. A probe that
  silently "proved" a broken asset route would have been worse than no probe, so the normalisation is
  now explicit and the run is repeated in both images.
- `trivy image` inside a container cannot see the host daemon, and with `--network none` it cannot fall
  back to a registry. The scans now feed the scanner a `docker save` tar, which is both offline and
  independent of the daemon.
- `grep -c` exits 1 on zero matches, which aborted the lock script under `set -e` after the install had
  already succeeded; the verification steps were re-run to completion rather than inferred.

**Exit evidence**

- **Two clean builds, one per target:** before from HEAD's Dockerfile on the KL03 digest
  (`duely-kl04-before:20261127`), after from the changed Dockerfile (`duely-kl04-after:20261127`).
- **Scans (same database, `--skip-db-update`, 0 critical throughout):** before **58** high
  (52 Debian + 6 npm) / 116 medium / 76 low / 15 unknown; the refreshed base alone **57** high
  (51 + 6); after **51** high, all Debian / 77 medium / 73 low / 15 unknown. The delta decomposes
  exactly: `zlib1g` disappears with 13.8 (58→57), the six npm rows disappear with npm (57→51).
  SBOM components fall from **344** to **164**.
- **Size:** the install layer falls from **192 MB to 10.3 MB**; the saved-and-compressed image from
  128,803,858 to 88,268,152 B (−31%); `docker image inspect .Size` from 613,675,663 to 391,206,213 B.
  The base layers themselves are unchanged in size.
- **The served artefact is byte-identical:** all 31 files under `/app/dist/server` hash the same in
  both images, so the client bundle that performs the ICS export cannot have changed; the route
  evidence below is wire-level, not a browser run.
- **Routes:** 7 of 7 records identical — `/`, `/creator`, `/index.html`, the hashed `polyfills` and
  `styles` bundles, the SPA fallback for a missing asset, and `/` under `Accept-Encoding: gzip`
  (200, `content-encoding: gzip`, 2271 B) — including with `router` 2.3.0.
- **Healthcheck control:** the Compose command exits **0** with the server listening and **1** against
  the same container with the server stopped, in both images; recorded in (h.6).
- **Runtime inventory:** uid 1000, node v26.13.1, `npm`/`npx` absent (`npm --version` now fails with a
  module-not-found error), 118 TLS roots, `/app` = `LICENSE dist node_modules package-lock.json
  package.json`, and the server starts under the image's own command.
- **Recipe audit:** the new runtime tree audits at 0/0/0/0/0 in a clean container, and
  `npm ls --omit=dev --all` exits 0 with no invalid, missing or extraneous entry.
- **Residual findings, not claimed as zero:** 50 of the 51 high rows carry no fixed version in Debian
  13.8 at this DB date; `libzstd1` is fixable by a later base refresh, and the next `node:26-slim`
  digest is adopted only with a fresh scan. Medium, low and unknown rows moved from 116/76/15 to
  77/73/15.
- **Not claimed:** no browser, E2E or desktop run; [KL36](#kl36) still owns visual and interaction
  coverage. No `docker compose up` of the full stack was performed either.
- **Evidence:** `.git/duely-batch-20261127/kl04/` — `measure-base.sh`, `measure-install.py`,
  `decision-inputs.txt`, `make-server-lock.sh`, `measure-image.sh`, `probe.mjs`, `scan.sh`,
  `summarize.py`, `acceptance.sh`, with `*-build.log`, `*-trivy.json`/`-summary.txt`,
  `*-sbom.cdx.json`, `*-probe.json`, `*-dist-server.sha256`, `dist-server-diff.txt` and
  `closure-diff.txt`.

<a id="kl05"></a>
#### KL05 — Remediate the 15 moderate tooling findings and maintain dependency constraints
- **Status:** DONE 2026-11-27. The lint half ([record](#kl05-impl)) closed eight of the fifteen rows; the
  packager half ([record](#kl05-packager)) closed the other six with two scoped overrides. Full audit 0,
  production 0, deb payload identical, phase `p3` 13/13. **Owner:** coordinator. **Needs:** satisfied.
- **Sources:** (b.12/b.13/b.14), (d.2/d.6), (m.1); manifests/lockfile and [18-finding audit ledger requirements](#audit-remediation).
- **Decision gate:** Obtain explicit approval of the compared remedy before new overrides, patches, replacements, major upgrades or downgrades; reassess existing overrides on evidence too. A downgrade requires the documented consequences, non-downgrade comparison and supported compatibility case, not merely a lower audit count.
- **Scope:** Apply the selected minimatch/ESLint/typescript-eslint/electron-builder-chain remediation across all affected instances. Keep angular-eslint coherent and Angular 22/TypeScript 6 support intact unless a wider migration is separately approved. Check versions, dist-tags, deprecation flags, peers, advisory regressions and optional boolean/tooling chains in Docker; use reproducible strict installs across manifests. No force audit repair, blind global override, unapproved downgrade, handwritten optional nodes or host install.
- **Exit/evidence:** Before/after ledger accounts for all 15 baseline moderate package findings and any new findings; full/production/image audits, clean peer/engine-strict installs, typed/template lint diagnostics and relevant type/build/unit/E2E gates verified against the accepted failing-name baseline. Packager changes additionally require fresh Linux deb build/install/payload/launch evidence without assuming native macOS/Windows support or silently changing Electron. If no safe candidate exists, present exact rejected alternatives and obtain explicit user deferral with owner/mitigation/revisit trigger; no manufactured remedy.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or package-policy decisions; explain the needed response.
- **Commit:** After approval and acceptance, commit approved dependency changes or the conditional outcome under the commit contract.

<a id="kl05-provision"></a>
#### KL05 provisioning — one authorized registry window (2026-11-27)

- **Status:** PROVISIONED 2026-11-27, then superseded the same day by the application below
  ([record](#kl05-impl)); kept as the record of how the image was built. **Owner:** coordinator.
- **Authorization:** 2026-11-27 — "Please continue with KL05" opened the task, then "Follow your
  recommendation" selected option 1 below.
- **What this is not:** not an approval of the remedy. The candidate is installed in an image and
  measured; `package.json` and `package-lock.json` in this repository are untouched.

**Observation — measured in the retained image**

Every gate runs with `--network none --pull never`, and the image's npm cache holds the installed versions
only. Nothing about the candidate can be resolved, installed, audited or exercised here:

| Command | Result |
| --- | --- |
| `npm view eslint@10.15.0 version` | `EAI_AGAIN registry.npmjs.org` |
| `npm view eslint@10.15.0 version --offline` | `ENOTCACHED` |
| `npm view typescript-eslint@8.73.0 version --offline` | `ENOTCACHED` |
| `npm install --dry-run --offline eslint@10.15.0` | `ENOTCACHED` (stops before resolution completes) |

A cache probe counted one entry for each installed version and none for either candidate.

**What is still verifiable offline, and was verified**

| Fact | Value |
| --- | --- |
| Installed pair | `eslint` 10.14.0, `typescript-eslint` 8.72.2, `@typescript-eslint/parser` 8.72.2 |
| `angular-eslint` 22.6.0 peers | `eslint ^9.0.0 \|\| ^10.0.0`, `typescript-eslint ^8.0.0` |
| `typescript-eslint` 8.72.2 peers | `eslint ^8.57.0 \|\| ^9.0.0 \|\| ^10.0.0`, `typescript >=4.8.4 <6.1.0` |
| `eslint` engines | `node ^20.19.0 \|\| ^22.13.0 \|\| >=24` |
| Existing root overrides | `glob ^14.0.4`, `tar ^7.5.22` |

So the parents' declared ranges admit the pair. Before the window that table was the whole of the
verifiable surface; the window then measured the candidate's own tree, its audit result and its
diagnostics.

**Provisioning options — option 1 was selected and executed**

1. **Authorized registry window.** Done: one run without `--network none` (still `--pull never`),
   installing into the disposable container copy only.
2. **Pre-provisioned image.** Not needed once 1 was authorized; kept as the fallback if the window is
   ever refused.
3. **Stay blocked.** Superseded for the evidence phase; still describes the repository state, since no
   dependency has been applied.

**Provisioning result — the one registry window, 2026-11-27**

| Step | Result |
| --- | --- |
| `npm view eslint@10.15.0` | `10.15.0`, no deprecation notice |
| `npm install --save-dev --save-exact --strict-peer-deps --engine-strict eslint@10.15.0 typescript-eslint@8.73.0` | exit 0, "added 3 packages, and changed 14 packages" |
| Installed pair | `eslint` 10.15.0; `typescript-eslint`, `parser`, `eslint-plugin`, `utils`, `types`, `type-utils`, `typescript-estree`, `scope-manager`, `visitor-keys`, `project-service`, `tsconfig-utils` all 8.73.0 |
| `npm ls --all` / `npm ls --omit=dev --all` | exit 0 both; 0 invalid, 0 missing, 0 extraneous; the 191 / 6 matches are pre-existing `UNMET OPTIONAL DEPENDENCY` rows |
| Full audit | 14 moderate -> **6 moderate**: `@electron/universal`, `app-builder-lib`, `dmg-builder`, `electron-builder`, `electron-builder-squirrel-windows`, `minimatch` |
| Production-scope audit | 0 -> 0 |
| Lock delta | 17 entries, 949 -> 952 packages, all inside the lint pair plus `@eslint/config-array` 0.23.5 -> 0.23.7 and three nested `minimatch` 11.0.9 hoists; no unrelated drift |
| Smoke gates, offline, current sources | 4/4 `tsc --noEmit` exit 0; `eslint .` exit 0 with `7 problems (0 errors, 7 warnings)` — the accepted baseline, unchanged |

Image: `duely-kl05-candidate:20261127` (`sha256:5d3f761b…`, 1.62 GB), committed from the install
container; every later gate runs it with `--network none --pull never`. The runner
`gate-run-kl05.mjs` deliberately keeps the image's manifest and lock — copying today's would
desynchronise them from `node_modules` — and refuses to start if the image does not ship the pair.

The eight findings that close are the three `@eslint/*` and five `@typescript-eslint/*` rows; the six
that remain are the packager chain, which KL05's scope reaches only through a separate, larger change.

**Exit condition**
Accepting this record records the measured provisioning; the image stays evaluation-only. Applying the
pair to `package.json` and `package-lock.json`, and the before/after ledger plus the full gate matrix that
KL05's exit criteria demand, is the remedy itself and needs the approval its decision gate names.

**Evidence.** `.git/duely-batch-20261127/kl05/` — `provision-probe.txt` (the offline failures that
motivated the window), `registry-window-probe.txt`, `peers.json`, `before.sh`/`before-state.txt`,
`install.sh`/`install.log`, `after.sh`/`after-state.txt`, `gate-run-kl05.mjs`, and the `p1-*` smoke logs
and summaries.

<a id="kl05-impl"></a>
#### KL05 lint half — applied, gated and committed (2026-11-27)

- **Status:** APPLIED 2026-11-27 in the same change set that carries this record; phase `p2` is 13/13.
  The packager half followed the same day ([record](#kl05-packager)). **Owner:** coordinator.
- **Authorization:** 2026-11-27 — "I approve.", answering the stated plan: copy the candidate manifest and
  lock out of the image into the workspace, run the full 13-gate phase `p2` offline in the same image,
  write the before/after ledger, and commit the dependency change and the record together.
- **Change:** exactly two `devDependencies` lines, exact-pinned as that manifest already was — `eslint`
  10.14.0 -> 10.15.0 and `typescript-eslint` 8.72.2 -> 8.73.0. Lock: 949 -> 952 packages, 17 changed
  entries, nothing outside the lint family.

**Ledger — KL01's fifteen moderate development rows**

| # | Package | Before | Disposition | After |
| --- | --- | --- | --- | --- |
| 1 | `@electron/universal` | 2.0.3 | open, packager chain | reported |
| 2 | `@eslint/config-array` | 0.23.5 | fixed by `eslint` 10.15.0 | not reported |
| 3 | `@eslint/js` | 10.0.1 | unchanged; not reported in the 14 this run measured | not reported |
| 4-8 | `@typescript-eslint/eslint-plugin`, `parser`, `type-utils`, `typescript-estree`, `utils` | 8.72.2 | fixed by `typescript-eslint` 8.73.0 | not reported |
| 9-12 | `app-builder-lib`, `dmg-builder`, `electron-builder`, `electron-builder-squirrel-windows` | 26.18.1 | open, packager chain | reported |
| 13 | `eslint` | 10.14.0 | fixed upstream | not reported |
| 14 | `minimatch` | 11.0.9 under `eslint`/`typescript-eslint`; 3.1.5, 5.1.9, 9.0.9, 10.2.6 under the packager | lint copies fixed, packager copies open | reported for the packager copies |
| 15 | `typescript-eslint` | 8.72.2 | fixed upstream | not reported |

Totals: 14 reported before — the baseline's fifteenth row, `@eslint/js`, is not reported in the unchanged
tree — 8 closed by this change, 6 open. The three withdrawn `deepmerge` production rows are unaffected:
the production-scope audit stays at 0.

**Gates — phase `p2`, in `duely-kl05-candidate:20261127` with `--network none --pull never`**

| Gate | Result |
| --- | --- |
| four `tsc -p … --noEmit` projects | exit 0 |
| `eslint .` | exit 0, `7 problems (0 errors, 7 warnings)` — the accepted baseline |
| `build.mjs --mode development` / `--mode production` | exit 0 / exit 0 |
| focused five specs, UTC / Berlin / Los Angeles | 118/118, 118/118, 118/118 |
| full suite, UTC / Berlin / Los Angeles | 328/328, 328/328, 328/328 |

The image's `package.json` and `package-lock.json` are byte-identical to the committed ones
(`b22f7d41…` / `8c0e52ff…`), so the gated tree is the committed tree — the discipline phase `c2` established.

**What was still open after this change, and was closed the same day**
The six packager findings: `electron-builder` 26.18.1 with its four dependents, plus the older `minimatch`
copies nested under `@electron/universal`, `@electron/asar`, `filelist` and `app-builder-lib`. They needed a
packager-chain comparison with fresh Linux deb build/install/payload/launch evidence, which this change
deliberately did not attempt; [the next record](#kl05-packager) then applied and proved one.

**Evidence.** `.git/duely-batch-20261127/kl05/` — `candidate-package.json` and
`candidate-package-lock.json` (the applied bytes), `p2-console.txt`, the `p2-*-summary.txt` files and
`p2-run.json`.

<a id="kl05-packager"></a>
#### KL05 packager half — two scoped overrides, packaged and committed (2026-11-27)

- **Status:** APPLIED 2026-11-27 in the same change set that carries this record; phase `p3` is 13/13 and
  both audits report zero. KL05 is DONE. **Owner:** coordinator.
- **Authorization:** 2026-11-27 — "Can you bundle all offline work once for now and then work on KL05? I am
  approving all necessary steps at once to get KL05 done."
- **Change:** two `overrides` entries and nothing else in `package.json`:

```json
"overrides": {
  "glob": "^14.0.4",
  "tar": "^7.5.22",
  "@electron/universal": "3.0.6",
  "app-builder-lib@26.18.1": { "minimatch": "11.0.9" }
}
```

The lock moves 233 lines, net -189, all inside the packager subtree.

**Why no released parent could carry the fix**

The six open rows all hung off one advisory, so the first question was whether a released parent already
shipped a fixed copy. Measured 2026-11-27, it does not:

| Fact | Value |
| --- | --- |
| `electron-builder` `latest` / `v26` / `next` | 26.18.0 / **26.18.1** / 27.0.0-alpha.15 |
| `@electron/universal` `latest` | 3.0.6 |
| `minimatch` `latest` | 11.0.9 |
| `GHSA-g3hv-75wg-m249` | medium, published 2026-10-30, not withdrawn, `>= 7.0.0, < 11.0.1`, first patched **11.0.1** |
| `app-builder-lib` 26.18.1 dependencies | `minimatch ^10.2.5`, `@electron/universal 2.0.3` (exact pin) |
| `app-builder-lib` 27.0.0-alpha.15 dependencies | `minimatch ^10.2.5`, `@electron/universal ^3.0.6` |
| `@electron/universal` 3.0.6 dependencies | `@electron/asar ^4.0.0`, `debug`, `plist` — no `minimatch` |

The tree already resolves `v26` 26.18.1, one release ahead of `latest`, and even the `next` alpha declares
`minimatch ^10.2.5`. No released or pre-released parent offers a fixed copy, so the remedy has to be a
scoped override — and the decision gate requires that override to be compared, not assumed.

**Candidate comparison — installed in a copy of the real tree and audited**

| Candidate | Overrides | Full audit | Resolved copies |
| --- | --- | --- | --- |
| A | `@electron/universal 3.0.6` | 5 moderate | `minimatch` 3.1.5 under `@electron/asar`, 5.1.9 under `filelist`, 10.2.6 at the top level (from `app-builder-lib`/`dmg-builder`), 11.0.9 in the lint copies |
| B | A + `app-builder-lib@26.18.1: {minimatch: 11.0.9}` | **0** | `minimatch` 11.0.9 everywhere except 11.0.5 under `glob` (outside the range) |
| C | B + `dir-compare@4.2.0: {minimatch: 11.0.9}` | 0 | identical to B — nothing left to reach |

A parent-scoped override applies across that parent's whole subtree and dedupes it, so B also collapses
`@electron/asar`'s and `filelist`'s copies onto 11.0.9; C only proved that no further scope was needed.
B is the smallest change that reaches zero and is what was applied.

**What the six rows became**

| Ledger row | Package | Before | Remedy | After |
| --- | --- | --- | --- | --- |
| 1 | `@electron/universal` | 2.0.3 | override to 3.0.6; 3.0.6 carries no `minimatch` | not reported |
| 9-12 | `app-builder-lib`, `dmg-builder`, `electron-builder`, `electron-builder-squirrel-windows` | 26.18.1 | inherit the scoped `minimatch` override | not reported |
| 14 | `minimatch` (packager copies) | 3.1.5 / 5.1.9 / 10.2.6; only 10.2.6 inside the range | scoped override dedupes the subtree onto 11.0.9 | not reported |

**Deb evidence — one commit, two artifacts**

Built in a network-enabled container from two copies of the same commit: `npm run build:electron:prod`,
then `npx electron-builder --projectDir dist/electron --linux deb --arm64 --publish never`. The baseline
copy was untouched; the candidate copy received only the two overrides above.

| Comparison | Baseline | Candidate |
| --- | --- | --- |
| Artifact size | 97,279,436 B | 97,279,480 B |
| `dpkg-deb -f` control, whole file | `Installed-Size: 287945`, same `Depends`/`Recommends` | identical |
| `dpkg-deb -c` payload list | 120 entries + `changelog.gz` at 147 B | identical but for `changelog.gz` at 148 B |
| Payload sha256 manifest | one differing line, `changelog.gz` | same |
| `changelog.gz` content | FPM stamps its build time: `17:03:03` | `17:03:22`; text otherwise identical |
| `postinst` | — | byte-identical to baseline |
| Clean `dpkg -i` (no `--force-depends`) | — | exit 0; `ldd /opt/Duely/duely` reports no unresolved library |
| Launch | — | exit 133 as root without `--no-sandbox` (container property); with `--no-sandbox` under `xvfb-run` the served page is `app://duely/settings`, title `Duely - iCal generator` |

The only difference between the two artifacts is FPM's own timestamp inside `changelog.gz`. This says
nothing about macOS or Windows artifacts: no such artifact was built, `@electron/universal` participates
only in macOS universal builds, and this record does not assert them.

**Residual risk, and when this record expires**

- `@electron/universal` 2.0.3 -> 3.0.6 is a major bump against an exact pin held by `app-builder-lib`.
  Its effect is confined to macOS universal merges, which the deb evidence cannot exercise.
- `app-builder-lib`'s own range still says `^10.2.5`; the override forces 11.0.9 inside that subtree, a
  major beyond what it declares. It is parent-scoped, so nothing outside that subtree sees 11, and the
  payload comparison above shows no packaging behaviour change.
- **Revisit trigger:** an `app-builder-lib`/`dmg-builder` release whose own range is `^11` (then both
  overrides are withdrawn), or any deb-build difference that is not FPM's timestamp. **Reconciled
  2026-12-04:** the first trigger still has not fired — no parent declares `^11` — but a second condition
  arrived that this record did not name: the registry published advisories against `glob` 14.0.4 and
  `tar` 7.5.22 themselves, so both held pins are now inside an affected range. That is
  [KL39](#kl39-impl)'s finding and [KL45](#kl45)'s scope; nothing in the measurement above changed.

**Gates — phase `p3`, in `duely-kl05-packager:20261127` with `--network none --pull never`**

| Gate | Result |
| --- | --- |
| four `tsc -p … --noEmit` projects | exit 0 |
| `eslint .` | exit 0, `7 problems (0 errors, 7 warnings)` — the accepted baseline |
| `build.mjs --mode development` / `--mode production` | exit 0 / exit 0 |
| focused five specs, UTC / Berlin / Los Angeles | 118/118, 118/118, 118/118 |
| full suite, UTC / Berlin / Los Angeles | 328/328, 328/328, 328/328 |

The image's `package.json` and `package-lock.json` are byte-identical to the committed ones
(`30f8ad93…` / `bad5105e…`), so the gated tree is the committed tree. Offline audits in that tree: full
0, production 0, `npm ls` 0 invalid / 0 missing; the 191 optional rows are pre-existing.

**Evidence.** `.git/duely-batch-20261127/kl05/` — `meta-recheck.sh`/`meta-recheck.txt`, `advisory.json`,
`advisory-and-alpha.txt`, `max-override2.sh` with `max2-a.txt`/`max2-b.txt`/`max2-c.txt`,
`package-run.sh`/`package-run-console.txt`, the `pkg-*` install/versions/build/package logs,
`deb-base-*`/`deb-cand-*` control/list/sha/payload files, `deb-changelog.txt`, `launch2.sh`,
`deb-install-final.txt`, `deb-launch-sandbox2.log`, `deb-cdp2.json`/`cdp2-status.txt`,
`candidate2-package.json`/`candidate2-package-lock.json` (the applied bytes), `base.deb`/`cand.deb`, and
the `p3-*` logs and summaries.

### Safety nets, date behavior and forms

<a id="kl06"></a>
#### KL06 — Restore realistic positive export coverage
- **Status:** DONE; implementation verified and accepted 2026-11-20. Existing test-only scope approved 2026-11-20. **Owner:** coordinator. **Needs:** KL01, satisfied.
- **Sources:** (a.3), (k.3), (m); creator.component.spec.ts and Creator/form/storage boundaries.
- **Decision gate:** Result accepted. Any production revalidation or fixture-versus-product contract change still requires separate approval.
- **Scope:** Drive a valid rendered form through validation into generation/saving and keep the invalid case. Await initialization/change detection; spy at the actual component injector scope rather than assuming TestBed's service is the component-provided instance. Cover filename, MIME/content and meaningful ICS fields at appropriate boundaries.
- **Exit/evidence:** Positive behavior passes and an isolated negative control fails when generation/saving breaks. Do not change production just to pass. Explicitly update failing-name inventory; KL08/KL09 independently govern the holiday failure.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or fixture/contract decisions; explain the needed response.
- **Commit:** Not authorized. No staging, commit or push for KL06 or accepted I2/I3 changes.

<a id="kl06-evidence"></a>
##### KL06 execution record — 2026-11-20

- **Status:** DONE; implementation verified and accepted 2026-11-20.
- **Authorization:** "I accept KL03-L1-D1-I3 and I approve KL06." I3 is accepted and complete;
  that initial test-only approval did not accept the then-unexecuted result or approve a successor.
- **Acceptance:** "I accept KL06 and approve KL03-L1-D1-I4." KL06 is accepted and complete;
  I4's separately named scope is approved. No Git authority or other successor follows.
- **Boundary:** only `client/app/creator/creator.component.spec.ts` and this record changed in KL06.
  Production Creator, forms, generator and storage are unchanged, including Eager Creator, OnPush
  child forms and the existing dual-binding warning. No production revalidation, fixture-versus-product
  contract change, date/form/export semantic change, dependency/lint-policy change or automatic successor.
- **Entry:** Docker capture passed, retaining **11,986** input/prior-evidence hashes, original Creator
  spec and pre-acceptance I3 document. Accepted I2/I3 sources and prior evidence are protected; Git
  remains `c77b853` and all accepted/current changes remain unstaged/uncommitted. Personal notes are
  excluded and untouched.

**Rendered coverage and actual boundaries**

- Await Creator's Promise-based initialization and actual child-form rendering. Drive summary, location,
  description, start/end date and time through DOM input/change/blur events, then click the actual
  translated `#generate-ical-btn`. No model-only shortcut, direct `endValidation()` call, assigned
  all-true validity array or forced change detection is used to obtain valid export.
- Assert real form validity and the model validity produced by its existing subscription. Resolve
  AppointmentsService from Creator's fixture injector, assert that it differs from TestBed's instance,
  and verify that Creator, the child and that service share the same single appointment.
- Retain all four original test names, including the formerly red positive test and original invalid
  test. Strengthen initial rendering. Both invalid tests first validate real input, then make its title
  empty or 26 characters long; assert required/maxlength, invalid form/model, one translated alert and
  no generation, saving or download. The maxlength transition is the sole new test (five total).
- Positive spies call through the real `getICalString()` and real WebStorageService `saveText()`.
  Mock only external FileSaver using the established hoisted seam and assert the imported saveAs identity.
  Creator supplies text, not a filename; the saveText optional filename remains undefined. Inspect the
  actual File delivered to FileSaver: `duely.ics`, `text/calendar`, undefined download-name override,
  `autoBom === true`, and awaited FileReader content exactly equal to the saved text.
- Unfold ICS lines and require one VEVENT, calendar boundaries, `SUMMARY:KL06 export guard`,
  `LOCATION:Braunschweig`, `DESCRIPTION:Created through real form.`, `DTSTART:20320405T090000`,
  `DTEND:20320405T100000`, `STATUS:CONFIRMED`, `X-WR-CALNAME:Duely`, no RRULE/EXDATE and no collisions.
  The actual form produces floating wall-clock model values 2032-04-05 09:00–10:00. Random UUID/DTSTAMP
  values are not snapshot oracles. This is bounded export coverage, not a new time/recurrence contract.

**Measured Docker gates — final attempt 1**

All execution used the pinned Linux arm64 Node image
`node:26-slim@sha256:e6bedef217677b276c591795e169840edd9096dbf13f29df8ef8d1856b8820bc`,
Node **v26.13.1**, `TZ=UTC`, read-only workspace and disposable installation/build outputs.
One strict installation was retained for baseline, supplemental control and candidate; lifecycle
scripts stayed disabled. The main runner exited 0 with **49/49 checks passing**; no failed candidate
attempt or production repair was required. Expected-red gates and deliberate controls are not green
repository claims.

| Gate | Measured result |
| --- | --- |
| Strict `npm ci --ignore-scripts --strict-peer-deps --engine-strict --no-audit --no-fund` | Exit 0 |
| `npm ls --all --json` | Exit 0 |
| Original-spec accepted-I3 baseline | 2 failed/152 passed/154 total; exact holiday and positive Creator names |
| Final rendered Creator spec | 5 passed/5 total |
| Full candidate units | 1 failed/154 passed/155 total; only the independent holiday oracle |
| Lint baseline/candidate | Exit 1, 2 errors/7 warnings; exact retained path/rule/severity/message identities |
| Client app/spec, server and Electron `tsc --noEmit` | All four exit 0 |
| Angular development and production builds | Both exit 0; existing CommonJS warnings retained |
| Restored main-control recovery | 5 passed/5 total |
| Protected isolated inputs/final spec parity | All hashes match |

**Current failure inventory:**
`client/app/DatesAndCollisions/CollisionDetector.spec.ts > CollisionDetector > should return all holidays of Lower Saxony and the city of Augsburg in Bavaria of the year 2032`.
The independent fixture/time-policy oracle is unchanged; KL08/KL09 remain its separate decision/remedy
owners. The existing positive Creator test leaves the red set by realistic test repair, not deletion,
renaming, skipping or altered production behavior. At KL06 closure App/Creator remained Eager with
two OPEN lint errors. The separately approved I4 result now supersedes Creator only: OnPush with one
Promise mark, 1 error/7 warnings, and full units 1 failed/163 passed/164 total. Full units and lint
are still red; KL06's measured reports and historical boundaries remain unchanged.

**Non-vacuous isolated controls**

Each mutation was unique and confined to disposable sources, restored in `finally`. Require exit 1,
exact failing names/counts and final AssertionError reports; setup errors are not substitutes.

| Deliberate break | Required and measured failures |
| --- | --- |
| Bypass Creator's generator with an empty calendar string | Exact original positive test; 1 failed/4 passed/5 total, one final assertion |
| Remove saveText while retaining generation | Exact original positive test; 1 failed/4 passed/5 total, one final assertion |
| Remove external FileSaver call while retaining File construction | Exact original positive test; 1 failed/4 passed/5 total, one final assertion |
| Remove Creator's invalid-input return | Both empty-title and maxlength invalid tests; 2 failed/3 passed/5 total, two final assertions |
| Supplemental: remove real event emission inside getICalString, retaining generator/save/download calls | Exact original positive test; 1 failed/4 passed/5 total, one final assertion at missing BEGIN:VEVENT |

The supplemental payload control independently passed 5/5 before mutation and 5/5 after restoring the
service. During its negative run, generation/save/download call checks succeeded before the missing
VEVENT assertion failed (spec line 179). This shows that the payload checks, not only call spies, detect
broken export. It ran serially while the main runner waited for candidate authorization; the main
runner retained its original generation-call control. Both reports bind the same final spec.

**Evidence and preservation**

Evidence root: `.git/duely-batch-20261120/kl06/`. Original `entry-source.txt`, `entry-document.txt` and
`entry-snapshot.json` precede edits. `baseline-summary.json`, `gate-summary.json` (attempt 1),
`payload-summary.json`, each command's stdout/stderr, explicit request marker and runner/verifier
scripts are retained with exclusive evidence writes. Main and supplemental reports are passed.

- Final Creator spec SHA-256: `c03f25286d6c422dc55a59c94a6c40388dfddc4dad77a0d3ccb355a8a20131a8`.
- Unchanged/restored generator service SHA-256: `6ffbb0276ce461a5262eeccaa5f149530cc6d407d644fcc20c29bb6756192235`.
- Final preservation passed **18 checks**, retaining **11,985** protected input/prior-evidence files,
  including index bytes, accepted Legal/Settings sources, older evidence and KL07 onward. Its exclusive
  `document-verification.json` binds the final pre-acceptance document, spec and main/payload reports;
  it remains immutable. I4's capture binds the subsequently accepted state before source edits.
- Read-only Git diagnostics with optional locks disabled show only six expected modified paths:
  accepted Legal source/spec, accepted Settings source/spec, current Creator spec and this document.
  Staged diff is empty; HEAD remains `c77b853`. No input, index or historical report is restored or waived.
- Existing captures/distributions and earlier evidence remain protected. No fresh browser/E2E, desktop,
  packaging, security scan/audit, performance, dependency remedy or full root/Creator OnPush acceptance
  is claimed. The broader coverage audit remains separately gated.

**Acceptance / next-step disposition:** KL06 is accepted and complete under the exact statement above.
The recommended KL03-L1-D1-I4 Creator migration now has separate approval; its result is not accepted
in advance. No staging, commit or push is authorized for KL06 or accepted I2/I3 changes. I5 and KL07
remain unapproved; dependency/security successors also do not start automatically.

<a id="kl07"></a>
#### KL07 — Audit broader coverage and dead-code candidates
- **Status:** DONE; read-only audit verified and accepted 2026-11-20. **Owner:** coordinator. **Needs:** accepted KL06/I5, satisfied.
- **Sources:** (k.3), (a.10), (b.4/b.10), (c.5), (h.2).
- **Authorization:** "I accept KL03-L1-D1-I5 and approve KL07." I5 is accepted; the recommended read-only interpretation is approved. This approval does not accept KL07's measured result or authorize its proposed successors.
- **Acceptance:** "I accept KL07 and approve KL08". KL07 is accepted and complete; KL08 has separate decision-only approval. KL07-T1/T2 and other implementation/Git successors remain unapproved.
- **Decision gate:** Inventory dates, recurrence, alarms, persistence, actions, server/protocol and export coverage. Distinguish behavior assertions from smoke/call-spy coverage; a percentage alone is not assurance.
- **Scope:** Read-only source inventory and bounded demonstrations in disposable Docker copies, with individually evidenced dead-code candidates and scoped recommendations. No workspace source/test repair, deletion, dependency/configuration change or automatic follow-up.
- **Exit/evidence:** Behavior/coverage inventory, demonstrated findings and separately gated repair recommendations; preserve independent failing oracles and all accepted inputs/evidence.
- **Entry:** Docker capture passed with 12,185 protected input/prior-evidence hashes before acceptance/authorization wording edits, including accepted I5 sources/evidence and exact index bytes. Evidence root: `.git/duely-batch-20261120/kl07/`. Personal notes excluded and untouched.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval, audit scope or material findings needing input; explain the needed response.
- **Commit:** Not authorized. No staging, commit, push or automatic successor.

**KL07 measured result — 2026-11-20**

The approved read-only inventory and two bounded demonstrations are verified. No repairs or deletions
were performed. No application source/spec, dependency, configuration, independent oracle, accepted
notification behavior or lint policy was changed. Earlier narrative saying KL07 was parked/unapproved
is a historical snapshot; the current authorization and result here supersede only that task status.

**Execution boundary and retained baseline**

All Node/npm, lint, unit, AST/transpilation, build and Playwright-list commands ran in Linux arm64
Docker with Node `v26.13.1`. The pinned base was
`node:26-slim@sha256:e6bedef217677b276c591795e169840edd9096dbf13f29df8ef8d1856b8820bc`.
Strict `npm ci --ignore-scripts --strict-peer-deps --engine-strict --no-audit --no-fund` and the installed
tree gate passed. An initial observer failure removed the first disposable installation; the second
was retained as `duely-kl07-retained:20261120`, image
`sha256:c0c406d76f41cf31bb824fcb5ea6dd64d0b55df00d4b51e41e8828b697bb2d97`, and reused for subsequent
controls, inventory and verification. This Docker image snapshot was not a Git commit.

- Fresh full units: **172 passed/173**, one failed, across **18 executed spec files**. Full restored
  units reproduced exactly the same counts and failed identity after both disposable controls.
- Sole failed identity: `client/app/DatesAndCollisions/CollisionDetector.spec.ts > CollisionDetector > should return all holidays of Lower Saxony and the city of Augsburg in Bavaria of the year 2032`.
  The independent catalogue/count/name assertions are retained. Production's event-host-local time
  projection conflicts with the raw country-midnight collision timestamps; KL08 owns the contract
  decision and KL09 any separately approved implementation. No oracle was rewritten to obtain green.
- Fresh lint exited 0 with **0 errors/7 warnings**, exactly matching accepted I5 path/rule/severity/
  message identities: `RouterTestingModule` in About/App/NotFound/Settings specs,
  `provideAnimationsAsync` in app.config.ts and `saveAs` in both storage implementations.
  Existing stderr warnings/errors were retained, not repaired or suppressed.

**Executed coverage inventory — behavior, not a percentage**

Counts below are executed tests, including parameterized cases; static declaration counts alone
would undercount them. Smoke tests coexist with stronger assertions and do not make a suite vacuous.

| Spec / area | Tests | Verified assertion surface and limits |
| --- | ---: | --- |
| appointments.service | 65 | Public add/generate ICS lines for floating/named/UTC, all-day boundaries, calendar metadata, alarms, COUNT/UNTIL, explicit/holiday EXDATE and reasons; monthly/yearly ordinal, inverse, workday/weekend and leap-month cases. Legacy model assertions also remain. One legacy export test has the demonstrated blind spot below. |
| creator.component | 14 | Actual rendered valid/empty/maxlength-invalid export; shared add/remove/collapse/reopen, recurrence/UNTIL, alarm edits/removal, collisions/debug JSON, advanced status/timezone/all-day and immediate/delayed load/live translations. File name/MIME/contents are checked beyond call spies. |
| app.component | 11 | App-owned RouterOutlet, empty/persisted startup, theme, real/programmatic navigation, delayed Creator loading, cold/live translations and actual Settings save/reopen. Accepted I5 shell behavior is retained. |
| appointment-form.component | 10 | Input/change/blur model synchronization, validity/maxlength, duration/alarm alias/public export, leap-century month lengths, backward end changes, UNTIL adjustment and rendered recurrence summary. |
| recurring-settings.component | 9 | COUNT validity, UNTIL hydration/reopen/picker/public export and country/state/region mapping with undefined fallbacks. |
| settings.component | 9 | Rendered defaults/persisted cascade, hidden-value preservation, deferred/live translation, every-field save/reload and cancellation preserving storage/language/theme. |
| alarm-settings.component | 8 | Direct form/validity, real model add/remove, trigger/interval recalculation. Rendered Creator alarm guards provide separate integration coverage. |
| legal.component | 6 | Synchronous/deferred/live translated HTML and no rebuilding after route destruction. |
| time-zone-names | 6 | Canonical zones plus UTC, floating exclusion, retained resolvable US/Eastern alias, deduplication and invalid identifiers. |
| advanced-settings.component | 5 | Creation/direct validity/update and real stored-alias select/model behavior. Duplicate creation smoke and the narrow status precondition weakness remain; other update assertions are not dismissed. |
| CollisionDetector | 5 | No exclusions, every explicit exclusion, independent 15-holiday catalogue/collision oracle, host-local characterization and translated non-first reasons; the named 2032 oracle remains red. |
| about.component | 5 | Deferred/live translations and real Back routing with empty/populated storage, plus creation. |
| notFound.component | 5 | Wildcard redirect, deferred/live translations and real Back routing with empty/populated storage, plus creation. |
| custom-validators | 5 | Functional min/max acceptance and rejection boundaries, plus factory smoke. |
| storage.service | 3 | Creation/default property checks and real Web Storage language/timezone round-trip; rendered Settings/App tests separately cover all-field save/cancel/reopen. |
| electron-storage.service | 3 | Hoisted FileSaver mock, File name/MIME/autoBom/awaited contents and default filename. jsdom payload behavior, not native desktop saving. |
| web-storage.service | 2 | FileSaver identity/calls and File name/MIME/autoBom/awaited contents. Payload assertions, not just no-throw coverage. |
| i18n-parity | 2 | Equal recursive en/de key sets and nonempty locales; not wording correctness or orphan-key proof. Rendered translation behavior is separately guarded. |

Direct child-fixture refreshes are not proof of no-click root notification safety; accepted I4 Creator
and I5 App guards supply that separate evidence. The two commented historical Moment tests are not
active skipped tests. The scoped AST inventory found no explicit `.skip`, `.only` or `.todo` test
declarations; this is not a blanket assertion about every possible dynamic test-registration path.

**Paired bounded demonstrations**

Mutations were confined to disposable Docker source copies, declared before execution and restored
in `finally`, with exact source/input hashes checked. Each legacy and rendered target executed exactly
one selected test and passed **1/1 before and after** its mutation. During each mutation the legacy
passed **1/1**, while its existing rendered guard failed **1/1** at one genuine payload AssertionError,
not at a TypeError, ReferenceError or dependency-injection failure.

1. **missing-event-emission:** bypass only `this.addEventToCalendar(calendar, event)` in
   `getICalString()`. Legacy `AppointmentsService > should return a valid iCal string` still passes
   because its mocked `initializeCalendar()` returns an already populated calendar. Existing rendered
   `CreatorComponent > should call saveText and getICalString if input is valid` fails at missing
   `BEGIN:VEVENT`: `expected [] to have a length of 1 but got +0`, creator.component.spec.ts:185:63.
   Generation/save/File checks preceding that assertion succeeded. This demonstrates one legacy-test
   blind spot, not missing whole-suite event-emission coverage or a current production defect.
2. **missing-status-update:** bypass only `this.appointment.status = this.status` in
   `AdvancedSettingsComponent.updateAppointment()`, retaining floating/timezone assignments. Legacy
   `AdvancedSettingsComponent > should update the appointment` still passes because its initial
   appointment status already equals the component status. Existing rendered
   `CreatorComponent > exports rendered advanced status timezone and all-day controls` fails at
   missing `STATUS:TENTATIVE`. The legacy test still asserts floating/timezone behavior; its entire
   method/suite was not shown to be vacuous.

Full failed identities, exact selected counts and before/mutation/recovery logs are bound by
`audit-verification.json`, `bounded-control-missing-event-emission.json` and
`final-control-missing-status-update.json`. Both stronger guards remain unchanged. KL07-T1 below is
only a proposed test-strengthening scope; it does not authorize an implementation.

**Server/protocol and browser inventory**

Fresh `playwright test --list` enumerated **22 configured HTTP cases**, 11 each in `dev` and `server`,
in one source file. This was listing, not execution. Source assertions include startup routing, real
ICS download, summary input/navigation, persisted timezone/named wall-time export, DAILY COUNT=3,
explicit exclusions/collision reasons/EXDATE in en/de, metadata and Material calendar date labels.
No fresh E2E/browser/desktop execution or screenshots were produced; historical red/green browser,
server-probe and desktop evidence remains historical.

The HTTP projects do not exercise Electron `app://duely` host/method/path decoding, containment,
symlink rejection, missing-asset versus route fallback or navigation/popup/webview restrictions.
`server/app.ts` and `electron/main.ts` remain live build entrypoints. Server `getIPAddresses()` is
called by its listen callback. Electron's existing `openSaveDialog` IPC replies `pong`; it is not a
native ICS save bridge. Current jsdom ElectronStorageService tests do not establish native saving or
actual desktop protocol coverage. Repeatable existing-policy protocol coverage is proposed as
KL07-T2; native saving/environment strategy remains KL33/KL34 and server fallback/status policy KL40.

**Dead-code candidate classifications and preservation boundaries**

- `initializeCalendar()` is called by production `getICalString()` and is **live executable code**.
  Its public testing seam is not dead code. Public-behavior test strengthening is KL07-T1; changing
  method privacy remains KL15, separately gated.
- The five identical `HolidaysCountry` aliases in CollisionDetector source/spec, HolidayCatalogService,
  RecurrencePattern and AppointmentsService are **type-only duplication**, not runtime dead code.
  Shared-type/backend decisions remain KL13/KL15. Type-only RecurringSettings/AlarmData imports in
  appointment.ts and appointments.service.ts emitted no imports in the scoped transpilation; missing
  `import type` modifiers alone do not establish a runtime bundle-saving repair.
- Both fresh development and production Angular builds exited 0. Their `browser-stats.json`
  metafiles contain **806 inputs each**, with none of environment.server.ts, environment.server-prod.ts,
  environment.electron.ts or environment.electron-prod.ts. Only development/production configurations
  exist; build.mjs introduces no extra replacement. This is **current build-pipeline unreachability**
  of four retained variants, not proof that Electron-related code as a whole is dead.
- Both metafiles attribute the environment input to `client/environments/environment.ts`.
  Production is configured to load environment.prod.ts; installed Angular compiler-plugin `onLoad`
  resolves the replacement contents while esbuild retains the original requested path. Configuration,
  three import sites, installed loader source and actual graph keys jointly support that attribution.
  No graph was fabricated or replacement configuration changed. Retention/deletion remains KL33/KL34.
- The eight bare-color and eight `border-*` palette helpers have **no literal template consumer found**
  in the scoped inventory. They remain candidates, not deletion-ready proof: complete dynamic/all-state
  visual absence was not established. Live `label-*` interpolation, accent map, theme data attributes
  and swatches must be preserved. No palette deletion or measured bundle saving is claimed.
- Angular templates/DI, dynamic construction, build entrypoints and copied assets must be considered
  before any future deletion. No deletion is authorized by this audit or its candidate list.

**Evidence corrections and final preservation**

Reconciled `audit-verification.json` passes **67/67 checks**. Original observer/selection failures and
all command stdout/stderr remain immutable: the first per-file parser omitted Vitest's `duely` prefix;
initial full-name filters selected zero tests and are rejected, not credited as passes; filtered totals
were corrected to actually executed pass+fail counts; the installed schema names `browser-stats.json`;
Vitest truncates `toHaveLength` source excerpts, so exact failure text/location was verified; production
metafile attribution required the installed replacement loader explanation above. Separately versioned
runners/reconciliation corrected audit observers without changing application tests or their assertions.

The pre-record `evidence-seal.json` passed, protecting all **12,185** entry input/prior-evidence hashes,
exact index bytes and **110** KL07 scripts/logs/reports. Accepted App/Creator/Legal/Settings sources,
older evidence, captures/distributions, dependency/configuration inputs and HEAD are retained.
`verify-final.mjs` and its exclusive `document-verification.json` are the final preservation authority:
they recheck all protected files/sealed evidence, compare all wording outside KL07 against only the
seven declared acceptance/status transformations and require KL08 onward byte-preserved. Personal
notes remain excluded and untouched. No staging, Git commit or push is authorized or performed.
No fresh security scan/audit, packaging/native save, performance measurement or universal coverage/
dead-code assurance is claimed. Audit-check success does not turn the independent red suite green.

**Acceptance / next-step disposition:** KL07 is accepted and complete under the exact statement above.
The recommended **KL08 decision-only date/recurrence contract task** now has separate approval,
beginning with UTC, Europe/Berlin and west-of-UTC holiday/occurrence examples. No implementation, oracle
rewrite, date cap, dependency remedy or Git step is included. KL07-T1/T2, KL09, KL15, KL33/KL34 and other
successors remain proposed and require their own approval; none starts automatically.

<a id="kl07-t1"></a>
##### KL07-T1 — Strengthen the two demonstrated legacy-test blind spots
- **Status:** PROPOSED. **Owner:** coordinator. **Needs:** accepted KL07 and separate named approval.
- **Sources:** KL07 missing-event-emission and missing-status-update paired controls.
- **Scope:** Test-only changes to the named AppointmentsService export test and AdvancedSettings direct update test. Generate an initially empty real calendar through the public add/generate flow, assert the emitted event payload independently and start status from a genuinely different appointment value before updating. Preserve existing rendered/public guards and non-status update assertions. No production repair, deletion, method-privacy change, independent-oracle rewrite, date-policy change or dependency/configuration change; initializeCalendar privacy remains KL15.
- **Exit/evidence:** Exact selected tests pass before/after, fail at their intended payload/status assertions under the same bounded mutations, and full Docker units/lint preserve the accepted failed identity and warning identities. Protected inputs/prior evidence/index retained with exclusive logs.
- **Commit:** Not authorized. Requires separate approval and acceptance; no automatic successor or Git step.

<a id="kl07-t2"></a>
##### KL07-T2 — Add repeatable coverage of the existing Electron protocol policy
- **Status:** PROPOSED. **Owner:** coordinator. **Needs:** accepted KL07 and separately approved harness/runtime scope.
- **Sources:** Live electron/main.ts policy and the absence of an Electron project in current HTTP Playwright coverage.
- **Scope:** Repeatable Docker-only regression coverage of existing host/GET-only/path-decoding, containment/symlink rejection, assets versus extensionless route fallback and navigation/popup/webview restrictions. Bind checks to the actual handler/runtime boundary, not an independent copied implementation. Preserve existing policy and HTTP guards; no native-save bridge, security-policy change, environment deletion or dependency/runtime upgrade. Agree the actual Electron runtime evidence and its limits before implementation; native saving/environment strategy stays KL33/KL34.
- **Exit/evidence:** Reproducible permitted/denied cases and bounded controls establish intended handler decisions without conflating jsdom payload mocks or HTTP tests with desktop protocol execution. Actual runtime/package acceptance remains independently gated; preserve all accepted inputs/evidence/index and disclose any platform limitations.
- **Commit:** Not authorized. Requires separate approval and acceptance; no automatic successor or Git step.

<a id="kl08"></a>
#### KL08 — Choose the date and recurrence contracts from examples
- **Status:** DONE; decision-only task approved and accepted 2026-11-20; D1–D16 chosen and accepted. **Owner:** coordinator. **Needs:** accepted KL06/KL07 safety-net findings, satisfied.
- **Authorization:** "I accept KL07 and approve KL08". KL07 is accepted; the recommended decision-only scope is approved, not its unchosen contracts or implementation. Present examples in small batches and record explicit user decisions separately from observations/recommendations.
- **Entry:** Docker capture passed 10 checks over 12,297 protected input/prior-evidence hashes before these acceptance/authorization edits, including all KL07 evidence, accepted sources and exact index bytes. Evidence root: `.git/duely-batch-20261120/kl08/`. Reuse the retained Docker installation; personal notes remain excluded and untouched.
- **Sources:** (a.2/a.4), (h.3), (i.12.2), (m); wall-clock.ts, recurrence/collision and export adapters.
- **Decision gate:** Ask in small batches about host-local versus explicit event-time collisions; inclusive final UI day versus midnight; inclusive UI all-day end versus explicitly exclusive end while preserving RFC-exclusive DTEND; default 100 years, unrestricted input, internal 2080 fallback and practical holiday-exclusion horizon.
- **Scope:** Show UTC, Europe/Berlin and west-of-UTC examples for floating/named events, holiday-country days, DST, overnight/all-day events, UNTIL and EXDATE. Distinguish holiday identity from occurrence timestamps; an infinite RRULE does not make finite EXDATEs infinite coverage.
- **Exit/evidence:** Approved contracts, examples, migration/compatibility consequences and oracles. No implementation, fixture rewrite, arbitrary cap or trimmed database in this decision task. Preserve the independent 2032 oracle and accepted sources/configurations/evidence; no test repair, dependency change or automatic successor.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval and each required contract choice; explain the needed response.
- **Commit:** Separately authorized after acceptance by "I accept KL08. Please commit all current changes." The nine-file checkpoint is recorded above; prior evidence remains git-excluded and preserved. No push or successor is authorized.

**KL08 first decision batch — observations, not selected contracts**

Batch 1 probes the actual current `AppointmentsService.addAppointment()`/`getICalString()` path,
including the real recurrence detector and installed ical-generator, in one isolated Node process
per Docker host timezone: UTC, Europe/Berlin and America/Los_Angeles. Fixtures use the existing
UTC-shaped model components for an entered 09:00–10:00 daily event, with bounded UNTIL and Augsburg
holidays, in both floating and explicitly Europe/Berlin modes. No rendered form/browser execution is
claimed. These public-generator observations do not supersede the accepted UTC-only test evidence.

| Exporting host | Floating New Year EXDATE | Floating Augsburg festival EXDATE | Named Berlin DTSTART clock: winter / summer |
| --- | --- | --- | --- |
| UTC | 2031-12-31 09:00 | 2032-08-07 09:00 | 09:00 / 09:00 |
| Europe/Berlin | 2032-01-01 09:00 | 2032-08-08 09:00 | 10:00 / 11:00 |
| America/Los_Angeles | 2031-12-31 09:00 | 2032-08-07 09:00 | 01:00 / 02:00 |

The holiday catalogue itself stays invariant: New Year is labeled 2032-01-01 and starts at
`2031-12-31T23:00:00.000Z`; the Augsburg festival is labeled 2032-08-08 and starts at
`2032-08-07T22:00:00.000Z`. Raw holiday instants/identity must remain independently guarded.
A collision timestamp/EXDATE identifies an excluded event occurrence, which is a different concept;
choosing an occurrence contract does not authorize rewriting the raw catalogue oracle.

There are two separate observed mechanisms: RecurrencePattern copies event host-local time onto the
raw holiday Date; installed ical-generator's native Date emitter uses host-local fields when a TZID
is present, while floating emission uses UTC fields. The same model therefore has both holiday-date
and named-time export host dependence. This is a contract example, not authority for production repair;
any chosen collision implementation is KL09, named-zone serialization/VTIMEZONE remains KL11 and
corresponding shared boundary work must be separately scoped. (2026-11-27: KL10-B2 repaired the
named-time export half for `DTSTART`/`DTEND`/`EXDATE`/`TRIGGER`; the holiday-date half and the
collision-day policy remain open.) No backend/dependency choice is implied.

`batch1-observations.json` retains **76 checks: 72 passed, four failed**. The four failed diagnostic
assumptions expected named DTSTART to remain at the model's 09:00 on Berlin/Los Angeles; the measured
outputs disprove that host-invariance assumption. They are not application test changes or ignored
failures. All three processes exited 0 and produced **12 actual rows**. Installed emitter evidence
and immutable logs were authenticated separately by `batch1-authentication.json`, **52/52 checks**;
this authenticates observations, not host-independent correctness. All 12,297 protected inputs and
index bytes remain unchanged. Scripts, requests, builds and process stdout/stderr use exclusive writes;
the failed original report remains unchanged, with no runtime rerun or assertion suppression.

**Proposed choices — awaiting explicit user decisions**

- **KL08-D1, event time basis:** recommend that entered 09:00 means 09:00 in the selected event zone,
  or floating 09:00 with no zone, independent of the exporting computer. Alternative: explicitly retain
  current host-local projection/serialization and document its host-dependent exports. The former
  changes observable output on non-UTC hosts and requires separately gated boundary implementation;
  it does not retroactively change already downloaded calendars or prescribe persisted-value migration.
- **KL08-D2, holiday matching basis for the timed-start examples:** recommend matching a selected
  holiday's date label to the occurrence's event-calendar date, not to the computer's date. Alternative:
  test the occurrence start against the holiday country's actual local-day interval. These rules differ:
  a Los Angeles event at 18:00 on 2031-12-31 is at 03:00 on 2032-01-01 in Berlin, so only the country-
  interval rule excludes it for German New Year. At 18:00 on 2032-01-01 in Los Angeles it is already
  03:00 on January 2 in Berlin, so only the event-date-label rule excludes it. The corresponding instants
  were computed independently in each host process; these are alternative-policy examples, not current
  detector outputs or selected contracts. Floating interval interpretation and overnight/whole-event
  overlap need further explicit examples if that alternative is chosen.

**Explicit first-batch decisions — 2026-11-20**

The preceding recommendations are retained as presented, not relabeled as user choices. The user
selected the following options through the first two questions; `batch1-choice-record.json` preserves
the exact selected labels and the reviewed pre-choice document remains immutable.

- **KL08-D1 — CHOSEN:** exact selected label **"Preserve entered time (Recommended)"**. Entered 09:00
  means 09:00 in the selected event timezone; floating remains zone-free 09:00. Exporting-computer
  timezone must not change event wall components, collision/EXDATE identity or named serialization.
  This chooses a future contract, not an implementation, representation conversion or migration policy.
- **KL08-D2 — CHOSEN for the presented timed-start examples:** exact selected label
  **"Holiday-country day"**. Use the holiday country's real local-day interval, not its date label in
  the event calendar, to evaluate named event occurrence starts. German New Year therefore excludes
  December 31 at 18:00 in Los Angeles, not January 1 at 18:00. Raw holiday identity/instants remain
  separate from the excluded occurrence's own DTSTART/EXDATE identity. The coordinator's recommended
  event-calendar-date alternative was not selected. Floating interpretation and whether whole-event
  overlap should supersede start-only checking require the next explicit decisions.

KL08 remains RUNNING. UNTIL final-day semantics, all-day UI end, DST/overnight details, persisted-value
compatibility and finite/unbounded exclusion horizons remain subsequent small-batch questions inside
KL08. No KL09/KL10/KL11 implementation, oracle rewrite or Git step starts automatically.

**Second decision batch — floating interpretation and overnight overlap**

D2's holiday-country interval has a defined instant only when an event has a real timezone. Floating
09:00 has no fixed instant: different calendar viewers may interpret it locally. D1 rules out silently
using the exporting computer's timezone as that missing evaluation zone. **KL08-D3 remains open:**
recommend requiring an explicit event timezone when country-holiday exclusions are requested (floating
export without that feature remains supported). Alternative: permit a clearly documented exception
for floating events, matching the selected holiday's date label to the floating calendar date rather
than claiming country-interval semantics. No new validation, timezone assignment or fallback is applied
by this decision task.

**KL08-D4 remains open:** should a named occurrence be excluded only when its start falls within a
holiday-country day, or whenever its positive-duration interval overlaps that day? Recommend any
positive-duration overlap, excluding the whole original occurrence by its original start EXDATE,
without shifting its start to holiday midnight. Ending exactly at the holiday's start is not overlap;
starting exactly at its end is not overlap. Zero-duration point-event handling remains a separate
boundary question, not silently decided by these positive-duration examples.

| Occurrence in Europe/Berlin | Start-only rule | Any-overlap rule |
| --- | --- | --- |
| Dec 31, 2031 22:00 → Jan 1, 2032 02:00 | Keep | Exclude |
| Dec 31, 2031 22:00 → Jan 1, 2032 00:00 | Keep | Keep |
| Jan 1, 2032 23:00 → Jan 2, 2032 02:00 | Exclude | Exclude |
| Jan 2, 2032 00:00 → Jan 2, 2032 02:00 | Keep | Keep |

These are independently computed candidate-rule examples, not current detector results. The New Year
interval is `[2031-12-31T23:00:00Z, 2032-01-01T23:00:00Z)`. Three isolated Docker host processes verified
the same four boundary examples and the installed catalogue's Niedersachsen Reformationstag interval:
`[2032-10-30T22:00:00Z, 2032-10-31T23:00:00Z)`, a **25-hour** country day across the autumn DST change.
Country days therefore cannot be implemented by blindly adding 86,400,000 milliseconds. Raw holiday
catalogue lookup used the installed retained date-holidays package's existing init/language/public
filter path; no application detector output or new backend selection is claimed for this batch.
`batch2-examples.json` passed **49/49 checks**, with exclusive requests/process logs and all 12,297
protected inputs/index retained. At presentation D3/D4 were unchosen; their explicit dispositions follow.

**Explicit second-batch decisions — 2026-11-20**

- **KL08-D3 — CHOSEN:** exact selected label **"Require named timezone (Recommended)"**.
  Country-holiday exclusion requires an explicit event timezone. Floating events remain exportable
  without that feature; do not silently supply a host zone or a floating date-label exception.
  This is a future feature/validation contract, not a source/form change now. Any retained saved
  floating-plus-holiday combination needs the separately chosen compatibility policy before repair.
- **KL08-D4 — CHOSEN:** exact selected label **"Any overlap (Recommended)"**. Exclude the whole
  positive-duration occurrence whenever any part overlaps a holiday-country interval. Use its original
  start as EXDATE, not the holiday midnight or a clipped/shifted event. Intervals are half-open: an
  occurrence ending exactly at holiday start or starting exactly at holiday end does not overlap.
  This extends D2's timed-start examples to the full positive-duration interval. Zero-duration point
  events and all-day evaluation-zone interpretation remain explicit subsequent boundary questions.

`batch2-choice-record.json` preserves the user selections and reviewed pre-choice document. No
implementation, independent-oracle rewrite, dependency/configuration change or Git step is authorized.

**Third decision batch — UNTIL and all-day UI end**

Current accepted public-export source guards characterize UNTIL `2032-02-10` as midnight
`20320210T000000` and a supplied all-day model interval February 7 → February 8 as
`DTSTART;VALUE=DATE:20320207` / `DTEND;VALUE=DATE:20320208`. Those source/test hashes are retained;
these are not new unit executions. Independently computed UTC/Berlin/Los Angeles examples in
`batch3-examples.json` passed **21/21 checks** over final-day 00:00, 09:00 and following-day 00:00
starts, plus all-day date-label arithmetic and preservation. No RRULE-consuming calendar expansion,
rendered UI probe or current named-zone correctness claim is made.

- **KL08-D5 remains open, UNTIL:** recommend including every recurrence start on the chosen final UI
  day in the event's own timezone/calendar. A daily 09:00 event ending February 10 then includes
  February 10 at 09:00, but not February 11 at 00:00. Alternative: retain the midnight cutoff, which
  allows only a 00:00 start on February 10, not that day's 09:00 occurrence. The chosen rule must be
  applied consistently to recurrence generation, collisions and standards-compatible UNTIL export;
  an inclusive RFC UNTIL must not accidentally admit following-day midnight. An occurrence starting
  on the final day may end later; this question limits start dates, not its full duration.
- **KL08-D6 remains open, all-day UI end:** recommend treating the displayed end date as the last
  included day. UI start February 7 / end February 8 then means **two days**, and export remains
  RFC-exclusive `DTEND;VALUE=DATE:20320209`. Alternative: explicitly expose end as the first excluded
  day, preserving the current pass-through model boundary: February 7 / February 8 means **one day**.
  Either option must retain RFC-exclusive DTEND and date-only all-day exports. An inclusive UI must
  convert exactly once at a clearly defined UI/model boundary; it must not reinterpret an already
  exclusive public-model or imported iCalendar end date as inclusive. Existing exclusive-end public
  guards remain protected. Saved-value compatibility and all-day holiday evaluation-zone details
  need explicit resolution before implementation.

At presentation the above were recommendations and alternatives; explicit user dispositions follow.
KL10 implementation and any explicitly scoped semantic-test change require separate authorization.

**Explicit third-batch decisions — 2026-11-20**

- **KL08-D5 — CHOSEN:** exact selected label **"Include final day (Recommended)"**. Include all
  recurrence starts on the selected final UI day in the event's own calendar/timezone; exclude starts
  on the following day. A final-day 09:00 occurrence qualifies and may finish after that final start
  day. Recurrence/collision/export boundaries must agree; do not admit next-day midnight through an
  incorrectly inclusive RFC UNTIL. No current source assertion/oracle is rewritten by this choice.
- **KL08-D6 — CHOSEN:** exact selected label **"Two included days (Recommended)"**. All-day UI end
  is the last included calendar day. February 7–8 covers both days and maps once to exclusive model/
  exported end February 9. RFC-exclusive public model/imported iCalendar end boundaries retain their
  meaning; do not apply an additional day to them or let host offsets shift date-only labels.
  Future UI labels/validation/representation and any legacy unversioned value interpretation require
  a separately gated implementation/compatibility boundary, not a blanket generator change.

`batch3-choice-record.json` preserves exact selections and the reviewed pre-choice document. KL08
continues RUNNING and decision-only; DST, all-day holiday evaluation, zero-duration and horizon/
compatibility choices still need their explicit examples. No implementation or Git step is authorized.

**Fourth decision batch — all-day holiday evaluation and zero-duration events**

D6 preserves date-only all-day exports; a `VALUE=DATE` value does not acquire a real instant or TZID.
For D2/D4's country-interval exclusions, an explicitly selected event timezone can serve as separate
**evaluation metadata**, without turning DTSTART/DTEND/EXDATE into timed values. D3's named-zone
requirement remains in force; the exporting computer must not supply a missing evaluation zone.

**KL08-D7 remains open:** recommend evaluating an all-day occurrence from local midnight on its start
label to local midnight on its already-exclusive end label in that explicitly selected event zone.
Exclude the whole occurrence for any overlap with the holiday-country interval. Alternative: a clearly
stated all-day exception matching the holiday date label against any included all-day date label,
without claiming real-country-interval evaluation for all-day events. Neither option relaxes D3 or
changes D6's exclusive model/export end. These alternatives differ even for a one-day occurrence:

| All-day occurrence / evaluation zone | German New Year overlap | Country-interval rule | Date-label exception |
| --- | --- | --- | --- |
| December 31, 2031 / UTC | 1 hour | Exclude | Keep |
| December 31, 2031 / Europe/Berlin | None; ends at holiday start | Keep | Keep |
| December 31, 2031 / America/Los_Angeles | 9 hours | Exclude | Keep |
| January 1, 2032 / America/Los_Angeles | 15 hours | Exclude | Exclude |
| January 2, 2032 / America/Los_Angeles | None | Keep | Keep |

A two-day Los Angeles occurrence December 31–January 1 (exclusive end January 2) overlaps the entire
24-hour holiday and is excluded as **one original occurrence**, not clipped into individual days.
Its exclusion identity remains original start date December 31, with date-only EXDATE; these are
identity/contract examples, not a serializer execution. Civil-day boundaries must use calendar/zone
rules: Berlin October 31, 2032 → November 1 is 25 hours, not a fixed 86,400,000 milliseconds.

**KL08-D8 remains open:** recommend treating a zero-duration timed occurrence as a point. Exclude when
`holidayStart <= occurrenceStart < holidayEnd`, retaining its original start as EXDATE. For German
New Year, January 1 at 00:00 and 12:00 Berlin are excluded; January 2 at 00:00 is kept. The instant
immediately before holiday start is kept; immediately before its end is excluded. Alternative: treat
`[start, start)` as empty and keep every zero-duration event under holiday exclusion. D4's positive-
duration overlap rule did not select either point policy; do not manufacture a duration to decide it.
Negative-duration validation is not selected by this question.

Three isolated Docker Node processes (UTC, Europe/Berlin, America/Los_Angeles) computed ten all-day
examples, five point boundaries and the 25-hour all-day boundary. `batch4-examples.json` passed
**230/230 checks**, including endpoint/overlap arithmetic, host invariance and all 12,297 protected
inputs/index bytes. Prior verified evidence and D5/D6 choice bindings remain exact. The original
batch1 report still has **76 checks: 72 passed, four failed**; this batch does not repair that report
or the independent 2032 oracle. No application detector, rendered form, RRULE-consuming importer,
unit/E2E suite or generator correctness is claimed. Examples, entry snapshots and exclusive process
logs are under the same KL08 evidence root; D7/D8 remain recommendations, not selected contracts
at presentation. The following explicit choices supersede their open disposition.

**Explicit fourth-batch decisions — 2026-11-20**

- **KL08-D7 — CHOSEN:** exact selected label **"Event-zone overlap (Recommended)"**. Evaluate
  all-day occurrences between local midnight on the original start label and local midnight on the
  already-exclusive end label in the explicitly selected event timezone. Exclude the whole original
  occurrence for any holiday-country overlap, including Los Angeles December 31 for German New Year.
  The event zone is evaluation metadata: DTSTART/DTEND/EXDATE stay date-only, and EXDATE retains the
  original start date. D3's explicit-zone requirement and D6's exactly-once UI conversion are unchanged.
  No date-label exception or host-zone fallback was selected.
- **KL08-D8 — CHOSEN:** exact selected label **"Point containment (Recommended)"**. Zero-duration
  timed occurrences are points: exclude when `holidayStart <= occurrenceStart < holidayEnd`, using
  the original occurrence start as EXDATE. Holiday start is included and holiday end is excluded.
  Do not manufacture a positive duration or keep all points merely because `[start, start)` is empty.

`batch4-choice-record.json` preserves exact user selections and the reviewed pre-choice document;
choice capture passed **5/5 checks** after presentation preservation passed **35/35 checks**. KL08
remains RUNNING and decision-only. DST, horizon and saved-value compatibility still need explicit
examples/choices. No source/test/configuration/dependency change, Git step or successor is authorized.
Post-choice document/evidence preservation passed **29/29 checks** in
`batch4-postchoice-verification.json`; only the KL08 section changed, with exact index/input retention.

**Fifth decision batch — missing and repeated DST local times**

These are named-zone rules, not host-zone rules. Floating wall times remain zone-free; a calendar
viewer may apply its own local interpretation, but the exporter must not normalize them with its
host zone. The following independent inverse-wall-time examples use retained Node Intl timezone
rules, not the application's custom collision patterns or an RRULE-consuming calendar.

| Event zone / entered local time | Matching real instants |
| --- | --- |
| Europe/Berlin, March 28, 2032 02:30 | None (spring-forward gap) |
| Europe/Berlin, March 28, 2032 03:30 | `2032-03-28T01:30:00Z` |
| America/Los_Angeles, March 14, 2032 02:30 | None (spring-forward gap) |
| America/Los_Angeles, March 14, 2032 03:30 | `2032-03-14T10:30:00Z` |
| Europe/Berlin, October 31, 2032 02:30 | First `00:30Z`; second `01:30Z` |
| America/Los_Angeles, November 7, 2032 01:30 | First `08:30Z`; second `09:30Z` |
| UTC, March 28 / October 31, 2032 02:30 | One instant each; no gap or fold |

[RFC 5545](https://www.rfc-editor.org/rfc/rfc5545) §3.3.10 requires generated nonexistent local starts
to be ignored and not counted. A Berlin daily 02:30 series starting March 27 with COUNT=3 therefore
uses March 27, 29 and 30, not March 28; a Los Angeles series starting March 13 uses March 13, 15 and 16.
A shifted-gap alternative would instead use Berlin March 27 at 02:30, March 28 at **03:30**, March 29
at 02:30 (Los Angeles March 13/14/15 similarly). That alternative changes wall time and cannot simply
be claimed by emitting the unchanged ordinary named-zone RRULE. Holiday EXDATEs remain exclusions
from the recurrence set, not replacement occurrences that extend COUNT to guarantee visible totals.

**KL08-D9 remains open:** recommend rejecting newly entered named DTSTART/DTEND values in a DST gap
with a clear validation message, requiring a real local time, and skipping generated nonexistent
recurrence starts without consuming COUNT. The input rule is a separate product choice: RFC §3.3.5
instead interprets an explicitly supplied nonexistent TZID DATE-TIME using the offset before the gap
(e.g., 02:30 becomes real 03:30). Alternative: allow that explicitly disclosed seed/end normalization
while still skipping generated gaps per RFC. A second alternative shifts generated gap occurrences
as well; it requires an explicitly representable exception/export strategy and cannot silently change
D1's entered-time promise. Imported/already-exported values are not rewritten by selecting a new-UI
validation policy. No UI, collision, RRULE or COUNT implementation is changed here.

**KL08-D10 remains open:** recommend choosing the **first** real occurrence of an ambiguous named
local time, once, in agreement with RFC §3.3.5. Berlin October 31 at 02:30 then means `00:30Z`, not
`01:30Z`; Los Angeles November 7 at 01:30 means `08:30Z`, not `09:30Z`. Collision/holiday overlap
must use the same chosen instant, and EXDATE must identify the original occurrence in a compatible
value type. Alternatives choose only the second occurrence or both; neither is represented merely
by the same ambiguous TZID local timestamp/ordinary RRULE. Such choices need explicit disambiguation/
exception encoding and matching exclusion identity, not an unannounced host-zone or library default.

`batch5-examples.json` passed **72/72 checks** in three isolated Docker host processes, including
candidate skip/shift COUNT lists, gap/fold instant multiplicity, host invariance and preservation.
Its fixture inverse search is bounded to the modern UTC/Berlin/Los Angeles examples; it is not a
proposed timezone backend or universal inverse resolver. All 12,297 protected inputs/index bytes and
prior evidence remain exact. The original batch1 **76 checks: 72 passed, four failed** and independent
2032 oracle are unchanged. D9/D10 are not selected contracts at presentation. Timed duration across
DST, horizon/defaults and value compatibility remain subsequent choices; named-zone self-containment
is still separately gated under KL11, not authorized by these examples.

**Explicit fifth-batch decisions — 2026-11-20**

- **KL08-D9 — CHOSEN:** exact selected label **"Shift input and recurrences"**. Disclose and shift
  both entered and generated nonexistent named local times. For the presented one-hour gaps, 02:30
  becomes 03:30 and the shifted generated occurrence consumes COUNT: Berlin's COUNT=3 series uses
  March 27 at 02:30, March 28 at 03:30 and March 29 at 02:30; Los Angeles similarly uses March 13/14/15.
  This explicitly permits the demonstrated exception to D1 for an impossible entered wall time.
  Neither rejection nor ordinary generated-gap skipping was selected. New UI notices, collision
  timestamps, COUNT and representable standards-compatible export exceptions must agree before any
  implementation. Non-one-hour gap generalization and timed duration remain explicit next questions.
- **KL08-D10 — CHOSEN:** exact selected label **"First occurrence (Recommended)"**. Resolve repeated
  named local times to the first real occurrence once: Berlin October 31, 2032 02:30 is `00:30Z`;
  Los Angeles November 7, 2032 01:30 is `08:30Z`. Collision/holiday evaluation and original-start EXDATE
  must agree. No second-only or both-occurrences policy was selected.

`batch5-choice-record.json` preserves the exact user selections and reviewed pre-choice document;
choice capture passed **5/5 checks** after presentation preservation passed **35/35 checks**. The
coordinator's recommended reject/skip policy remains history, not a user choice. D9 is not expressed
by leaving the ordinary RRULE unchanged: RFC-generated gap starts would be absent and not counted.
Shifted-start RDATE/exception encoding must also preserve the selected COUNT, rather than adding
starts to an unchanged COUNT rule and accidentally increasing the total. No particular export
backend or dependency was selected. Finite explicit exceptions cannot guarantee shifted starts for
an infinite series; horizon/self-containment choices must resolve that boundary, not claim infinite
coverage. Existing imports/downloads are not rewritten here. KL08 stays RUNNING and decision-only;
source/test/oracle/configuration/dependency changes, Git operations and successors remain unapproved.

**Sixth decision batch — actual gap size and timed duration**

The user reaffirmed **"I approve KL08."**; this continues the existing decision-only task, not KL08
acceptance or implementation/Git authority. D1–D10 remain recorded. D9's shift choice needs a general
rule beyond the demonstrated one-hour gap, and interval endpoints determine D4's holiday overlap.

**KL08-D11 remains open:** recommend shifting a nonexistent named local time forward by the **actual
size of its gap**, preserving its position within the gap. Berlin March 28, 2032 02:30 shifts by
60 minutes to 03:30, as already selected in D9. Australia/Lord_Howe October 3, 2032 has a 30-minute
gap: 02:15 shifts to **02:45**, not by a hardcoded hour. Alternative: clamp every missing value to
its gap's first valid local time, producing Lord Howe 02:30 and Berlin 03:00. The latter revises D9's
presented Berlin 03:30 result and would need an explicit superseding choice. No new backend, clipped
timezone database or assumption that every gap is one hour is selected by these examples.

**KL08-D12 remains open:** for a recurring timed event entered as 01:30 → 03:30 on an ordinary day,
should later occurrences keep those wall-clock endpoints or the seed's two elapsed hours?

| Berlin occurrence | Preserve planned wall endpoints | Preserve two elapsed hours |
| --- | --- | --- |
| March 27, 2032 (ordinary day) | Ends 03:30; lasts 2 hours | Ends 03:30; lasts 2 hours |
| March 28, 2032 (spring-forward) | Ends 03:30; lasts 1 hour | Ends 04:30; lasts 2 hours |
| October 31, 2032 (fall-back) | Ends 03:30; lasts 3 hours | Ends second 02:30; lasts 2 hours |

Recommend preserving planned **wall-clock endpoints**, including the end-day offset, then resolving
nonexistent endpoints with the selected gap rule and ambiguous endpoints with D10's first-occurrence
rule. This keeps both entered clocks except for the disclosed D9 gap exception; real elapsed duration
can vary. An independently normalized end preceding its normalized start is invalid, not silently
extended; zero duration remains D8's point contract. This validation consequence is part of the
presented option, not an implementation or a claim that every normalized pair remains valid.

Alternative: resolve and validate the seed's named start/end first, derive its real elapsed duration,
then add that exact duration to each resolved/shifted recurrence start. A computed absolute end may
land on a second repeated clock time; it is not an ambiguous new local input to resolve a second
time. This is closer to RFC 5545 §3.8.5.3's DTSTART/DTEND exact-duration recurrence rule, but changes
later end clocks. All-day events retain D6/D7's civil-date span, not a fixed elapsed-hour duration.
The wall-end alternative requires representable per-occurrence duration exceptions where an ordinary
DTSTART/DTEND RRULE would otherwise preserve exact duration. D9 already requires shifted-start/count
encoding; neither option chooses a backend or authorizes implementation.

`batch6-examples.json` passed **126/126 checks** in isolated UTC/Berlin/Los Angeles Docker processes:
two gap-size examples and six duration cases (including Los Angeles spring/fall and a UTC control),
plus retained source-fragment characterization and exact preservation. The inverse-wall fixture
search is bounded; no current form, recurrence detector, serializer/importer or unit/E2E execution
is claimed. All 12,297 protected inputs/index bytes and prior evidence remain exact. The original
batch1 **76 checks: 72 passed, four failed** and independent 2032 oracle remain unchanged. D11/D12 are
recommendations and alternatives, not selected contracts at presentation. Horizon/default and
compatibility decisions remain open before KL08 acceptance.

**Explicit sixth-batch decisions — 2026-11-20**

- **KL08-D11 — CHOSEN:** exact selected label **"Shift by actual gap (Recommended)"**. Shift a
  nonexistent named local time forward by the actual gap size, preserving its position within the
  gap. Lord Howe 02:15 becomes 02:45 for a 30-minute gap; Berlin 02:30 becomes 03:30 for a 60-minute
  gap. No hardcoded one-hour shift or clamp-to-gap-end policy was selected.
- **KL08-D12 — CHOSEN:** exact selected label **"Preserve elapsed duration"**. Resolve and validate
  the seed's named start/end endpoints under D9/D11's actual-gap shift and D10's first-occurrence rule;
  derive their real elapsed duration. Resolve/shift each timed recurrence start, then add that exact
  duration. Do not reinterpret the resulting absolute end as an ambiguous local input: a normal-day
  two-hour Berlin seed ends at 04:30 in spring and the second 02:30 in fall. Negative resolved seed
  intervals are invalid, not silently extended; zero duration remains D8. All-day civil spans remain
  D6/D7, not fixed elapsed-hour spans. The recommended wall-end policy was not selected.

`batch6-choice-record.json` preserves the exact selections and reviewed pre-choice document;
choice capture passed **5/5 checks** after presentation preservation passed **32/32 checks**. D12's
exact-duration contract does not remove D9's need to encode shifted starts and COUNT correctly. No
representation/backend, source/test/oracle repair, configuration/dependency change or Git operation
is authorized. KL08 remains RUNNING; horizon/default and compatibility choices still remain open.
Post-choice preservation passed **35/35 checks** in `batch6-postchoice-verification.json`.

**Seventh decision batch — defaults and complete versus finite correction coverage**

Source characterization distinguishes three current values rather than assuming one universal
100-year default: the recurring form's helper returns today plus 100 years, the default appointment
service supplies today's date-only UNTIL, and form hydration retains an existing model UNTIL. The
collision pattern separately uses `2080-12-31` when UNTIL is absent, for both holiday and explicit
user exclusions. None of those source fragments establish intended product coverage or performance.

**KL08-D13 remains open:** recommend requiring an explicit final-day choice when a user selects
UNTIL on a new recurrence, with no automatic today/100-year end. Preserve existing explicit values
when reopening. Accept valid date labels no earlier than the first scheduled start day under D5;
an occurrence may finish later. COUNT requires a positive integer. Do not silently clamp input to
2080 or treat a default as an upper bound. Operational representability/resource limits must be
reported before export, not applied as hidden numeric date caps. Alternative: keep the 100-year
helper as a visible, editable suggestion for new UNTIL selections, not guaranteed coverage or a cap.
From the declared 2026-11-20 example, that suggestion is 2126-11-20, later than the internal 2080
fallback by calendar years 2081–2126. A selected helper does not resolve the correction-range question.

**KL08-D14 remains open:** recommend a **complete finite range** for recurring exports needing
country-holiday exclusions or generated shifted-DST exceptions: require a finite user-selected UNTIL
or COUNT, compute through the actual final scheduled start, and cover each qualifying occurrence's
full duration/all-day civil span. If the requested range cannot be fully computed or represented,
block with an explanation before download; do not silently truncate, widen the recurrence, or use
2080 as a fallback. Explicit user exclusions within the requested recurrence must not be silently
ignored because of that fallback either. NEVER remains possible when no computed corrections are
required; an unbounded corrected series requires an explicit finite choice under this option.

Alternative: permit an infinite RRULE with an explicitly user-chosen **finite correction window**.
Display/export the exact correction boundary and require acknowledgment that after it holidays are
not excluded and generated gap times follow the underlying uncorrected RFC rule (so missing starts
are skipped, not shifted). That would explicitly limit D2/D4/D9 coverage rather than promise them
forever; it is not the same contract as complete finite coverage. No numeric window is invented here.
Neither policy promises future holiday legislation or timezone-rule changes are known today.

Synthetic yearly starts January 1, 2032/2033/2034 with EXDATEs only for 2032/2033 leave the 2034 start
untouched: an infinite RRULE does not extend finite exclusions. For the already chosen Berlin shifted
COUNT=3 example, independent set arithmetic also shows that native COUNT=3 (March 27/29/30) plus
shifted March 28 produces **four** starts. A finite base with March 27/29 plus shifted March 28 has
three. This is a representability/count example, not an imported RRULE execution or a chosen encoding.
Holiday EXDATEs do not replenish COUNT; it limits generated starts before exclusions, including D9's
shifted starts. Neither recommendation authorizes a recurrence library, export backend or arbitrary cap.

`batch7-examples.json` passed **79/79 checks** in UTC/Berlin/Los Angeles Docker processes, including
source-fragment characterization, 100-year/fallback arithmetic, synthetic finite exclusions, candidate
COUNT accounting, six full-finite-range eligibility cases and preservation. No form/detector/generator/
calendar-importer or unit/E2E execution is claimed. All 12,297 protected inputs/index bytes and prior
evidence are retained. The original batch1 **76 checks: 72 passed, four failed** and independent 2032
oracle remain unchanged. D13/D14 are not selected contracts at presentation; compatibility is next.

**Explicit seventh-batch decisions — 2026-11-20**

- **KL08-D13 — CHOSEN:** exact selected label **"Keep 100-year suggestion"**. New UNTIL selections
  receive a visible, editable final-day suggestion 100 calendar years ahead. Retain existing explicit
  values on reopening. This is neither an upper cap nor a correction-coverage guarantee. Validate
  against the first scheduled start day under D5, not its end; COUNT must be a positive integer.
  No silent 2080 clamp or arbitrary numeric upper date cap is chosen. The coordinator's recommended
  blank/explicit-only UNTIL default was not selected.
- **KL08-D14 — CHOSEN:** exact selected label **"Full finite range (Recommended)"**. Recurring
  exports needing country-holiday exclusions or generated shifted-DST exceptions require finite
  UNTIL or COUNT and complete coverage through every requested occurrence's full duration/civil
  span. If computation/representation cannot cover the whole request, block before download with
  an explanation; do not truncate, widen or silently use 2080. NEVER remains available when no
  computed corrections are required. The acknowledged partial correction window was not selected.
  No numeric resource limit, future-law guarantee or backend/dependency is chosen.

`batch7-choice-record.json` preserves the exact selections and reviewed pre-choice document;
choice capture passed **5/5 checks** after presentation preservation passed **35/35 checks**. A
100-year suggested request is still subject to D14's complete-coverage preflight; it does not justify
a partial calendar or silent reduction if expensive/unsupported. KL08 remains RUNNING and decision-
only; value compatibility remains the final small decision batch. No implementation or Git step.
Post-choice preservation passed **38/38 checks** in `batch7-postchoice-verification.json`.

**Eighth decision batch — legacy values and invalid floating/holiday combinations**

The inspected implementation holds appointments in `AppointmentsService.events`; Creator owns that
service and downloads iCalendar through `saveText`. The inspected storage contract persists settings,
including country/region and timezone. No existing appointment-persistence/import migration workflow
is established by those paths. References to saved UNTIL hydration describe reopening model values,
not evidence that the app already stores appointment records across restarts. Do not invent a data
migration or new persistence feature to complete this decision task.

The documented native Date model uses UTC fields as wall components: a model `...T09:00:00Z` means
entered wall 09:00 under D1, not permission to reinterpret it as a UTC instant and shift its clock.
An already-exclusive all-day model February 7 → February 8 stays a **one-day** model: the inclusive
UI displays last included day February 7 and converts back once to exclusive February 8. It must
not silently add a day to the existing public-model or iCalendar end. Unknown external representations
need an explicit adapter/interpretation, not guessing from a `Z` suffix or an unversioned date field.

**KL08-D15 remains open:** recommend preserving a known legacy midnight UNTIL cutoff until the user
explicitly confirms adoption of the new inclusive final UI day, with a preview of any added starts.
A legacy February 10 midnight cutoff does not include February 10 at 09:00; D5's new inclusive date
does. Do not blindly subtract a day from the old cutoff either, because a February 10 midnight start
might already qualify. Distinguish known-new inclusive UI dates from legacy/exact cutoff values at
a future version/origin/adapter boundary. Unknown unversioned date-only semantics need confirmation
before conversion; known exact imported iCalendar UNTIL values retain their meaning. Alternative:
apply the new inclusive final-day meaning automatically to legacy date-only UNTIL values, with notice
that February 10's 09:00 may be newly added. Both options keep documented wall holders, exclusive
all-day public ends, explicit exact iCalendar cutoffs and already-downloaded calendars unchanged;
neither authorizes an import feature, schema implementation or source-guard rewrite now.

**KL08-D16 remains open:** if an existing configuration/model requests holiday exclusions while the
event remains floating, recommend blocking that export until the user explicitly selects an event
zone or edits out the holiday feature. Preserve saved preferences; do not silently assign a country/
host zone, discard requested exclusions or offer an unlabeled legacy bypass of D3. Alternative:
provide a separate clearly acknowledged **export without holidays**, disabling that feature only for
the confirmed export, while retaining the original settings/model. That export remains floating and
has no country-holiday exclusions; the confirmation must explain that holiday starts will be kept.
Either option supports ordinary floating exports with no holiday feature and retains D3 when that
feature is enabled. No stored settings, model value, timezone alias or calendar is changed now.

`batch8-examples.json` passed **65/65 checks** in UTC/Berlin/Los Angeles Docker processes: source-
fragment characterization, UTC wall-holder identity, exactly-once exclusive/inclusive all-day
round trip, legacy/new UNTIL boundary candidates, three named/floating feature cases and preservation.
No existing persisted-appointment migration, UI hydration, detector/generator, importer or unit/E2E
execution is claimed. All 12,297 protected inputs/index bytes and prior evidence are retained; the
original batch1 **76 checks: 72 passed, four failed** and independent 2032 oracle remain unchanged.
D15/D16 are not selected contracts at presentation; KL08 acceptance follows recording explicit choices
and final preservation, not merely the earlier approval to run the task.

**Explicit eighth-batch decisions — 2026-11-20**

- **KL08-D15 — CHOSEN:** exact selected label **"Adopt inclusive dates automatically"**. Apply
  D5's inclusive final-day meaning automatically to legacy date-only UNTIL values, with notice that
  starts may be newly added (e.g., February 10 at 09:00). Preserve explicitly exact iCalendar cutoff
  timestamps, documented UTC wall-holder components and already-exclusive all-day model/public ends.
  Existing downloaded calendars are not rewritten. The coordinator's recommended confirmation-first
  policy was not selected. A future adapter must distinguish a date-label value from an exact cutoff;
  do not guess unknown representations or invent a persistence/import feature in KL08.
- **KL08-D16 — CHOSEN:** exact selected label **"Block until edited (Recommended)"**. A floating
  event requesting country-holiday exclusions cannot export until the user explicitly selects an
  event zone or edits out that feature. Preserve saved settings/model; no silent country/host-zone
  assignment, discarded exclusions, legacy D3 bypass or confirmed export-without-holidays shortcut.

`batch8-choice-record.json` preserves the exact selections and reviewed pre-choice document;
choice capture passed **5/5 checks** after presentation preservation passed **38/38 checks**. All
D1–D16 now have explicit choices; no source/test/oracle, configuration/dependency, Git or successor
implementation was authorized or performed by this decision task. Final preservation and acceptance
remain the KL08 closing gates.
Post-choice preservation passed **41/41 checks** in `batch8-postchoice-verification.json`.

**KL08 final decision record — accepted 2026-11-20**

All 16 choices above are explicit user decisions, not inferred approval of recommendations. The
compact contract below is subordinate to their detailed choices and immutable choice records:

| Decisions | Chosen contract |
| --- | --- |
| D1 | Preserve entered event wall components across exporting hosts; floating stays zone-free. |
| D2–D4 | Use real holiday-country days; require an explicit event zone; exclude whole occurrences for any positive-duration overlap. |
| D5 | Include all starts on the final UI day, not following-day midnight; a qualifying occurrence may finish later. |
| D6–D7 | Inclusive all-day UI end converts once to an exclusive model/export end; evaluate civil-day intervals in the explicit event zone, preserving date-only exclusion identity. |
| D8 | Zero-duration events use half-open point containment. |
| D9/D11 | Disclose and shift nonexistent named times by the actual gap size; shifted generated starts consume COUNT. |
| D10 | Use the first repeated named local occurrence once. |
| D12 | Timed recurrence preserves the resolved seed's real elapsed duration, not later end clocks. |
| D13 | Keep a visible, editable 100-year UNTIL suggestion; it is neither a cap nor a coverage guarantee. |
| D14 | Corrections require complete finite UNTIL/COUNT coverage; block an unsupported request before download, with no silent 2080 fallback or truncation. |
| D15 | Automatically adopt inclusive semantics for legacy date-only UNTIL, with notice; preserve exact iCalendar cutoffs, wall holders and already-exclusive all-day ends. |
| D16 | Block floating holiday-enabled export until explicitly edited; do not silently assign a zone or drop exclusions. |

**Compatibility/implementation boundaries:** D1 changes host-dependent named output; D5/D15 can add
final-day starts; D6 changes only the defined UI boundary, not already-exclusive public data. D12
can change later timed end clocks to preserve real elapsed duration. D9/D11 requires representable
shifted-start/count exceptions; D12 does not eliminate that requirement. D14
rejects partial correction coverage, including for a suggested 100-year range. Existing preferences,
timezone aliases, downloaded calendars and raw catalogue identity are not silently rewritten. No
appointment persistence/import feature, numeric cap, trimmed timezone database, dependency choice or
named-zone self-containment policy is selected. Unknown representations or unsupported transition/
consumer cases must be surfaced at a future gate, not guessed from fixtures or declared universally
verified. KL11's self-containment choice remains separate.

**Required future implementation oracles:**
- Real public form/model → recurrence/collision → serialized and consumed calendar paths must agree
  across UTC, Europe/Berlin and America/Los_Angeles, with floating and date-only identity preserved.
- Original occurrence DTSTART/EXDATE, whole-interval overlap, point boundaries and reasons must be
  guarded independently of the unchanged raw 15-date/reason 2032 holiday catalogue oracle. Preserve
  accepted I2/I3/KL06/I4/I5 sources, OnPush/rendered-behavior guards and their evidence.
- Final-day 09:00, next-day midnight exclusion, overnight finish, exclusive all-day round trips,
  first fall-back occurrence, actual 30/60-minute gap shifts, elapsed-duration ends and shifted COUNT
  cardinality need consuming-calendar regression oracles, not only RRULE/EXDATE string presence.
- UNTIL/COUNT/NEVER eligibility, full finite correction range, pre-download failure on an unsupported
  request, visible 100-year suggestion, legacy date-only adoption notice and floating/holiday blocking
  need explicit tests. Any intentional semantic-test change is separately scoped; KL08 rewrites none.

**Measured pre-acceptance evidence:** batch1 preserves its diagnostic **76 checks: 72 passed, four failed**;
52/52 authentication checks establish the observations' integrity, not repaired named-zone behavior.
Subsequent independent example reports passed 49/49, 21/21, 230/230, 72/72, 126/126, 79/79 and 65/65.
These are contract examples/source characterizations, not new unit/E2E runs or consuming-calendar
proof. Final evidence names: `final-verification.json`, `evidence-seal.json` and `seal-verification.json`
under `.git/duely-batch-20261120/kl08/`; acceptance was requested after preservation passed
**105/105 checks** and seal verification passed **10/10 checks**, binding **155 sealed evidence files**.
They bind all choice records, reviewed document snapshots, prior reports/logs and 12,297 protected
input/prior-evidence hashes, including exact index bytes. Only this KL08 documentation section and
new git-excluded KL08 evidence are in scope; source/tests/configuration/dependencies/personal notes
and every prior evidence file remain untouched. No staging, commit or push.

**Acceptance / authorized checkpoint — 2026-11-20:** "I accept KL08. Please commit all current changes."
The final decision record is accepted; KL08 is DONE. The separate nine-file Git checkpoint above
includes this acceptance and the inherited accepted source/spec work. The pre-acceptance evidence
and failed observations are retained unchanged; new acceptance/commit verification records account
explicitly for the authorized documentation, index and HEAD transitions. No new application/tests,
backend/dependency choice, push or successor execution follows from acceptance or this commit.

**Recommended next task at KL08 acceptance — KL09-A1, then PROPOSED and not started:** with KL08 accepted, separately approve
a read-only shared-boundary/export-feasibility assessment before implementation. Use retained
installed dependencies and disposable Docker copies to assess wall-holder → named-instant adapters,
shifted-start COUNT/UNTIL encoding, elapsed/all-day intervals, original EXDATE identity and complete
finite-range feasibility. Measure representability, performance and consumer limits, identify any
remaining transition/oracle conflicts and propose bounded KL09/KL10/KL11 implementation scopes.
No production repair, dependency/backend selection, test rewrite, numeric cap or Git step is implied.
KL09/KL10/KL11 remain PROPOSED; approving or accepting KL08 does not launch any successor.

<a id="kl09-a1"></a>
#### KL09-A1 — Read-only shared-boundary and export-feasibility assessment
- **Status:** ACCEPTED; read-only assessment completed 2026-11-20 and accepted 2026-11-21. **Owner:** coordinator. **Needs:** accepted KL08, satisfied.
- **Authorization:** "I approve KL09-A1. After you finished your work on KL09-A1, pack up for today, preserve all states and finish working."
- **Result acceptance:** 2026-11-21 — "I accept KL09-A1. Please commit the results and update the state to finish work for now." Acceptance approves this report and its stated limits; it selects no encoding, VTIMEZONE source, consumer policy or successor, and supersedes only KL08's "KL09-A1 ... not authorized" clause.
- **Scope:** Assess wall-holder → named-instant adapters, shifted-start COUNT/UNTIL encoding, elapsed/all-day intervals, original EXDATE identity, complete finite-range feasibility, measured costs and consumer limits using retained installed dependencies in disposable Docker containers. Record findings and bounded successor recommendations only.
- **Boundary:** No application/test/oracle/configuration/dependency changes, backend/VTIMEZONE selection, numeric cap, staging/commit/push or implementation successor. Preserve personal notes, existing sources, all earlier reports/screenshots and installed image.
- **Entry:** Five Docker checks passed; 12,460 protected input/prior-evidence hashes captured at `f21d8e419b307844a655d3254b569a93106a04df`, including exact index/HEAD and all KL08 evidence after its authorized commit. Evidence root: `.git/duely-batch-20261120/kl09-a1/`; new evidence uses exclusive writes.
- **Exit:** Factual feasibility/limitations report, explicit observation-versus-hypothesis distinctions, proposed bounded tasks and preservation verification. Task acceptance remains a separate user checkpoint; stop for today after the report without requesting successor execution.
- **Commit:** Authorized on acceptance. This register is the only tracked file in the KL09-A1 acceptance commit; local evidence remains under `.git`. The separately requested RFC archive commits `e3fff95` and `4c21405` precede it, and no push is included.

**KL09-A1 findings — completed read-only, not implementation or consumer acceptance**

The existing installed snapshot was reused without reinstalling: Node **26.13.1**, ICU **78.3**,
tzdata **2026e**, ical-generator **11.1.3**, @date-fns/tz **1.5.0**, date-fns **4.4.0** and
date-holidays **3.39.1**. The workspace was mounted read-only; only the new evidence directory was
writable. The actual service/recurrence sources were compiled into disposable Node observers, each
run in a fresh UTC, Europe/Berlin or America/Los_Angeles process. One scoped read-only source search
identified boundaries; its broad suggestions were checked against source, installed APIs and RFC
5545 rather than treated as verified implementation facts. No code review, new dependency or
production candidate was applied.

**Observed source boundary / future integration surface**
- `shared/wall-clock.ts` currently preserves UTC-shaped wall components and picker adapters; it does
  **not** already resolve arbitrary named local times to actual instants. Its historical local-policy
  comments do not supersede KL08. Introduce an explicit, separately approved representation boundary:
  civil labels/wall holders, resolved named instants and date-only spans must not share implicit casts.
- `creator/appointments.service.ts` passes native model Dates to ical-generator, derives weekday/month
  selectors with host-local getters in several branches, then rebuilds collision data from `toJSON()`.
  `EventCollisionData.ts` currently drops timezone, floating and all-day metadata entirely. Correct
  collision evaluation must receive that context before serialization; JSON round trips are not a
  substitute for a normalized occurrence plan. Retain the component-owned service and existing alarms,
  metadata, filename/MIME and save boundaries.
- `CollisionDetector.ts`, `RecurrencePattern.ts` and all four recurrence subclasses check holiday/user
  candidates, not a complete ordered recurrence sequence. COUNT checks use elapsed days/weeks/months/
  years, not generated-instance cardinality. Probes show weekly MO/WE with COUNT=1 accepts the following
  Wednesday, and January-31 monthly COUNT=3 rejects May 31 even though January/March/May are the three
  valid starts. Invalid calendar dates must still be skipped; D9 changes nonexistent local **times**,
  not February 30 into a shifted date. Do not build full-range coverage on these matchers unchanged.
- `RecurrencePattern.getCollisions()` filters holiday **labels** to start/UNTIL days, subtracts days
  for duration coverage and copies host time onto raw holiday instants. That cannot establish D4/D7
  overlap or original occurrence identity. It also mutates supplied user-exclusion Dates. A future
  occurrence-first interval sweep must retain all applicable holiday/user reasons, sort/deduplicate
  by occurrence identity rather than discard distinct country intervals sharing one label, and use
  immutable inputs. Gather holiday years intersecting the **full real occurrence intervals**, including
  preceding/following country years where timezones or overnight durations require them.
- `HolidayCatalogService.ts` deliberately preserves one stateful instance per collision call with
  per-location/year init and language selection, without caching. Any new reuse/indexing belongs in
  an explicitly scoped change; no shared mutable Settings/catalogue service is selected by this audit.
- The UI integration surface is `appointment-form.component.ts/.html/.spec.ts`, recurring-settings and
  advanced-settings component source/templates/specs, `appointment.ts`, `recurring-settings.ts`,
  `custom-validators.ts/.spec.ts`, `creator.component.ts/.html/.spec.ts`, plus both locale JSON files
  for disclosures/errors. Both parent end-date updates and the UNTIL listener currently enforce an
  **end-day** constraint; D5/D13 require the first-start-day boundary. COUNT's current min/required
  validators do not enforce integer cardinality. Do not repair only one listener and leave the other
  rewriting inclusive UNTIL. Settings persistence is not appointment persistence/import.

**Measured representation feasibility and constraints**
1. Native-derived **TZDate** objects constructed from already-resolved instants emit host-invariant
   named DTSTART/DTEND/EXDATE clocks with the installed generator. Berlin winter 09:00 emits 09:00 in
   all three host processes. Floating and date-only inputs keep their separate identity; all-day
   February 7–8 inclusive still converts once to February 9 exclusive before serialization.
   This is a viable existing-library adapter candidate, not a selected general resolver. Bounded
   inverse fixtures cover Berlin/Los Angeles folds, Berlin's 60-minute gap, Lord Howe's 30-minute gap
   and Apia's missing December 30, 2011. Paris in 1890 has a **9.35-minute** offset (9m21s), so quarter-
   hour or whole-minute offset enumeration is not a universal inverse. Sampled offsets or `tzScan`
   alone do not prove every historical/negative-DST/date-line case; unsupported cases need preflight.
2. Object-form repeating options expose RRULE fields and `exclude`, **not typed RDATE/DURATION**.
   The documented trusted `repeating(string)` seam can carry an RRULE plus RDATE/EXDATE lines; the
   event API also emits same-UID RECURRENCE-ID exceptions. The calendar API accepts a timezone
   generator callback, but Duely supplies no VTIMEZONE generator and this task chooses none.
   Do not use X-properties as RDATE or let untrusted raw strings enter the serializer.
3. The first diagnostic's RDATE-only string was unexpectedly prefixed as
   `RRULE:RDATE:...` and is **invalid**. Its original report, outputs and expectations are retained:
   **81 worker checks: 78 passed, three failed**; the runner has **22 passed/six failed out of 28**
   with all three worker exits 1. This is a disproved encoding assumption, not a Docker failure or
   repaired source. Its synthetic 100-year payload is likewise not a valid-export correctness result.
4. A separate supplemental candidate emits synchronized `RRULE:FREQ=DAILY;COUNT=1` plus explicit
   RDATEs for every later finite start; the fixture has exactly the selected three pre-exclusion starts.
   Another candidate bounds the native RRULE to the actual final generated start, adds shifted RDATEs
   and applies EXDATE to resolved original occurrence starts. Never add RDATEs to an unchanged COUNT
   rule: the Berlin COUNT=3 example would become four starts. EXDATE wins over RDATE and does not
   replenish COUNT. A shifted seed must not retime subsequent ordinary starts by changing DTSTART
   to a different clock with the same unmodified recurrence rule. A finite explicit list can retain
   the resolved first instance and all later labels, but remains a candidate needing consumer tests.
5. [RFC 5545 §3.8.5.3](https://www.rfc-editor.org/rfc/rfc5545#section-3.8.5.3) applies the same **exact**
   duration from a faithfully encoded timed DTSTART/DTEND pair to recurrence members. D12 therefore
   does **not inherently require one end-time exception per occurrence**. However, a computed second-
   fold end must not serialize as an ambiguous named wall time and be reinterpreted as its first
   occurrence. The installed serializer emits a two-hour Berlin 01:30 → second 02:30 seed as bare
   named 01:30 → 02:30, whose first-fold interpretation is only one hour. UTC endpoints on explicit
   finite events/overrides can preserve the exact instants; the probe emitted same-UID UTC exception
   endpoints and RECURRENCE-ID. A finite UTC COUNT=1 seed plus explicitly resolved RDATEs is not an
   indefinite UTC recurring-rule replacement. Neither that encoding nor detached-event policy is
   selected here; ordinary named RRULEs must not become UTC rules that change local clocks across DST.
6. All-day DATE identity remains unchanged while evaluation uses civil midnights in event-zone metadata;
   Berlin sample days last **23 and 25 hours**. These are not fixed 24-hour timed intervals. Inclusive
   UNTIL date labels need value-type-specific adapters: named timed UNTIL is an actual UTC cutoff
   (the fixture emits `UNTIL=20320210T225959Z`); floating and DATE values remain zone-free/date-only.
   Exact iCalendar cutoffs must retain their origin/meaning rather than be reparsed as legacy UI dates.
7. Complete coverage is a computation over requested starts **and their full spans**, not a year cap.
   The public service currently permits floating+holidays, and a COUNT=1 January 1, **2081** request
   returns no corrections despite the catalogue containing that holiday because the fallback is
   2080. Both are observed existing incompatibilities, not acceptable implementations of D14/D16.
   NEVER remains available only where computed corrections are not required; a finite transition scan
   cannot certify that an arbitrary zone/rule will never need corrections. Impossible COUNT/rule
   combinations also need detectable termination/preflight, not an endless search or silent cutoff.

**Cost observations, not budgets or consumer guarantees**
The current, still-incompatible floating daily export with one Augsburg location and 1/10/100 years
ending in 2032/2041/2131 took **12.1–12.4 / 17.3–23.8 / 99.4–103.5 ms** across the three Docker hosts.
The 100-year output had 1,400 collision entries and 23,722 bytes; these counts are observations, not
proof that all selected intervals were correctly excluded. A Berlin transition scan over 2032–2131
found 200 changes in **9.9–10.6 ms** under the retained tzdata, not knowledge of future legislation.

The **valid supplemental** synthetic UTC daily explicit-list fixture for 2032–2131 has **36,524**
starts; enumeration took **23.6–28.2 ms**, serialization **9.5–12.0 ms**, and output was **646,325
bytes**, **103,570 gzip bytes**. It uses true RDATE after a COUNT=1 seed, not the failed RDATE-only
payload. This measures allocation/string/serializer costs only: no full named-zone expansion,
multi-country overlap, browser responsiveness, alarms, import or mobile consumer was measured.
Streaming/indexed interval sweeps are plausible candidates (ordered N starts plus H holiday intervals,
with sorting/indexing as needed) instead of repeatedly testing every start against every holiday;
that complexity/performance benefit remains a coordinator hypothesis, not a demonstrated new engine.
No numeric resource budget, arbitrary date cap, shortened correction window or backend is selected.

**Consumer evidence and unresolved gates**
No ical.js, node-ical or rrule importer/expander is installed in the retained image. No calendar was
imported into Apple Calendar, Google Calendar, Outlook or another consumer. Published RFC rules,
serialized fields and bounded set arithmetic establish candidate representability only. Actual
TZID/UTC RDATE matching, recurrence exceptions, alarm behavior, first-fold interpretation, very large
payloads, timezone-data availability and offline interoperability remain **unverified**. Selecting
consumers, an isolated test harness or VTIMEZONE source/policy remains KL11's explicit decision gate;
this assessment did not install a backend, accept residual interoperability risk or invent an importer.

Before shared implementation, explicitly resolve or report unsupported: a shifted time crossing the
selected final civil day (nominal-versus-resolved UNTIL membership), entirely skipped/ambiguous civil
midnights for all-day intervals, multiple nominal starts resolving to one instant, and preservation of
series/occurrence identity for the chosen correction encoding. KL08's normal examples do not decide
all those cases. These are coordinator-identified open edge cases, **not user hypotheses or chosen
contracts**. Don't ask those questions during today's shutdown; carry them to the next approval gate.

**Bounded successor recommendations — all PROPOSED, not started**
- **KL09-B1, shared-boundary foundation:** separately approve explicit wall/instant/DATE adapters,
  supported transition handling and a normalized occurrence contract/fixture harness. Verify immutable
  inputs, first folds, real 30/60-minute gaps and seed duration across hosts before wiring export.
  Resolve the edge-case gates above or explicitly fail unsupported cases; no UI/persistence/backend
  migration is implied by this foundation. Pin approved supported-case/error behavior first.
- **KL09-B2, complete occurrence/collision plan:** after B1, separately approve ordered finite
  DAILY/WEEKLY/MONTHLY/YEARLY expansion covering all existing selector variants, COUNT before exclusions,
  invalid-date skipping, inclusive UNTIL and full-span holiday/user interval evaluation. Retain the
  raw 15-date/reason oracle independently; explicitly scope any incompatible occurrence assertion
  update. Verify ordering, all reasons, deduplication, points, overnight/country-year boundaries and
  failure on incomplete requests. Replace—not merely relabel—the current 2080/matcher assumptions.
- **KL10-B1, UI/preflight integration:** after the plan boundary, separately approve both UNTIL/end-day
  listeners, exactly-once inclusive all-day UI conversion, visible editable +100-year suggestion,
  integer COUNT, date-label versus exact-cutoff compatibility and notices. Enforce D3/D14/D16 at the
  public generator **and before saveText**, without partial calendar downloads, silent model edits or
  lost notification/invalid/export guards. Operational resource handling must be approved and measured.
- **KL11-A1, consumer/encoding decision gate:** separately choose target consumers, required finite
  range and offline/self-containment policy, then validate compact corrected RRULE+RDATE, full finite
  COUNT1+RDATE and necessary UTC/detached endpoint candidates in a real parser/import harness. Compare
  payload/identity/alarm/maintenance/licensing trade-offs before selecting an encoding or VTIMEZONE
  source. The generator remains a feasible candidate; no replacement dependency is justified by this
  probe alone. Its trusted raw boundary and consumer limits require deliberate ownership.

**Required future guards:** preserve all accepted OnPush/notification/export tests; extend public
`appointments.service.spec.ts`, `CollisionDetector.spec.ts`, appointment/recurrence/advanced-settings
and custom-validator guards with full occurrence sets and negative controls. Keep the independent
2032 raw oracle intact. No unit/E2E/build/lint baseline was rerun or repaired in this read-only task;
previous **172 passed/173 units** and **0 errors/7 lint warnings** remain historical measurements,
including the named unresolved collision assertion. Source characterization checks do not make that
failure green or accept it as correct. Future calendar-consumption guards must not be replaced with
RRULE/EXDATE string presence.

**Evidence and pack-up checkpoint:** `probe-report.json` preserves the failed diagnostic; separate
`supplement-report.json` passed **16/16** runner checks and **45/45** worker checks (15 per host).
`rfc-findings.json`, installed API/type snapshots, actual `.ics` outputs, immutable stdout/stderr,
source bindings and entry manifest are retained under `.git/duely-batch-20261120/kl09-a1/`.
`final-verification.json`, `evidence-seal.json` and `seal-verification.json` record the final report and
preservation gates. Only this register is modified; source/tests/configuration/dependencies/personal
notes and previous evidence stay unchanged. The assessment itself staged, committed and pushed
nothing; the RFC archive commits `e3fff95`/`4c21405` and this acceptance checkpoint are separately
authorized Git steps. One-shot containers have finished; the installed snapshot image and all older
evidence are retained. Result acceptance is recorded above; any next task remains separately gated,
and work stops here without a successor or background monitor.

<a id="kl09-b1"></a>
#### KL09-B1 — Shared wall/instant/DATE boundary foundation
- **Status:** ACCEPTED. **Owner:** coordinator. Completed and accepted 2026-11-26.
- **Result acceptance:** "I accept both results and approve KL09-B2." This accepts the standalone
  foundation and authorizes B2 only, not export integration, a Git checkpoint or another successor.
- **Authorization:** "Please work on KL09-B1 and KL11-A1 in parallel." Accepted KL08 and KL09-A1 supply
  the applicable contracts. This authorization selects no successor, commit or push.
- **Tracked scope:** new `client/app/shared/date-boundary.ts`, its standalone spec, and this register.
  Existing wall-clock helpers, EventCollisionData, recurrence/collision/export services, UI, persistence,
  dependency manifests, raw holiday oracle and accepted tests are unchanged. No production call site
  imports the new module; the normalized contract is available for a separately approved integration.

**Supported contract and explicit failure boundary**
- Tagged immutable `WallTime`, `Instant` and `DateOnly` distinguish UTC-shaped wall holders from actual
  instants and date labels. Adapters copy model inputs and return fresh Dates; milliseconds survive.
  Four-digit Gregorian DATE representability is a serialization domain, not a recurrence horizon cap.
  Invalid dates, rollover and bypassed representation tags fail rather than being reinterpreted.
- `zoneRules` accepts a copied, contiguous, finite UTC offset table with source provenance. The caller
  owns completeness and correctness against its chosen timezone database; this validator does not
  establish either from an arbitrary table. Intl checks the zone identifier only, retaining aliases.
  Offsets are exact milliseconds, including historical seconds. No installed timezone-data source,
  sampler, numeric resource budget or implicit extrapolation is selected.
- Every supplied segment is inverted. First-fold resolution retains the alternatives and picks the
  earliest instant once. Gaps shift by their actual size, not by a fixed hour or to a boundary, while
  keeping nominal and resolved wall values separate. Fixtures cover Berlin, Los Angeles, Lord Howe,
  an Apia timed skipped day and a historical Paris second offset.
- Coverage is half-open. A deliberately conservative wall corridor rejects boundary requests that
  could require offsets outside the table, even when one visible candidate exists. Missing coverage
  or an intervening transition that defeats a simple gap shift fails `OUTSIDE_COVERAGE`; no partial
  occurrence or shortened correction window is returned.
- Named seeds resolve both entered endpoints and calculate real elapsed duration. Later named
  occurrences add that duration on the instant timeline; their end wall is a projection, never a
  second first-fold resolution. Floating occurrences remain wall intervals with no invented instant
  or zone. Zero-duration timed points are representable internally; ICS point encoding is not selected.
- All-day DATE identity is zone-free. The supplied end is already exclusive: no extra UI day is added.
  Evaluation uses explicit-zone civil midnights, yielding 23/25-hour fixtures. Missing/repeated civil
  midnights fail `UNSUPPORTED_CIVIL_MIDNIGHT`, pending a product policy distinct from timed gap/fold rules.
- Other typed failures are `INVALID_DATE`, `INVALID_INSTANT`, `INVALID_RULES`, `NEGATIVE_DURATION` and
  `INVALID_IDENTITY`. Internal identity is series + positive ordinal + nominal start; it is not ICS UID,
  RECURRENCE-ID or a COUNT/exclusion decision. This single-occurrence boundary neither merges nor
  deduplicates different nominal starts that resolve to one instant. That batch policy, shifted-final-day
  UNTIL membership, ordered expansion and full-span holiday evaluation remain gated before KL09-B2.

**Fresh verification and historical delta**
- Docker-only retained-image runs pass **36/36 focused tests in each of UTC, Europe/Berlin and
  America/Los_Angeles**. Literal expected instants/offsets are independent of the resolver; fixture
  tables are not claims of worldwide or future legal timezone coverage.
- Three container-only mutations are detected: second-fold choice (2 failures), fixed-one-hour gap
  (3 failures) and wall-duration substitution (2 failures). Unmutated source is unchanged by those probes.
- Before: **172 passed/173** units. After: **208 passed/209**. The sole failing name is unchanged:
  `CollisionDetector > should return all holidays of Lower Saxony and the city of Augsburg in Bavaria
  of the year 2032`. The raw 15-date/reason oracle and its incompatible occurrence assertion are not
  repaired, suppressed or accepted as correct by B1. All previously passing tests remain passing.
- Lint is **0 errors/7 unchanged warnings**; spec type checking and the development build pass.
  An initial spec formatting error was fixed; its failed `candidate` lint report remains preserved.
  E2E, production packaging and real calendar UI/import testing were not rerun for this unwired module.
- Evidence is under `.git/duely-batch-20261126/parallel-b1-a1/`: `entry.json`, `baseline-gates.json`,
  `focused-confirm-gates.json`, `candidate-confirm-gates.json` and `mutation-report.json`, with immutable
  stdout/stderr. Final preservation/source-binding gates and an evidence seal are recorded alongside.
- **Commit:** none authorized or made; nothing staged or pushed. Result acceptance and any Git checkpoint
  remain separate. The recommendation at completion was acceptance followed by separately scoped B2;
  B2 is now approved below. The original B1 behavior and sealed evidence remain unchanged. (Fulfilled
  2026-11-27: `date-boundary.ts` and its spec are part of the 30-file checkpoint authorized by "Please
  commit the KL09/KL09-R1 change set".)

<a id="kl09-b2"></a>
#### KL09-B2 — Complete finite occurrence and collision plan
- **Status:** ACCEPTED. **Owner:** coordinator. Completed 2026-11-26, accepted 2026-11-27.
- **Result acceptance:** "I accept B2 and approve KL10-B1." This accepts the standalone plan and
  authorizes KL10-B1 only, not a Git checkpoint or any other successor. Acceptance does not make the
  unchanged 2032 holiday assertion green or correct.
- **Authorization:** "I accept both results and approve KL09-B2."
- **Scope:** standalone ordered finite DAILY/WEEKLY/MONTHLY/YEARLY expansion and full-span collision
  evaluation, strong new tests and this register. Accepted B1 files, legacy recurrence/collision/public
  export paths and the raw 15-date/reason oracle remain unchanged. No UI, persistence, dependency,
  encoding/source selection, Git checkpoint or successor is authorized.
- **Explicit B2 choices:** nominal-day inclusive UNTIL membership, first valid civil-day boundaries for
  missing midnights (a fully skipped day reaches the next existing day), first repeated midnight, and
  merging coincident equal intervals while retaining nominal aliases/reasons. COUNT applies before
  exclusions and merging. Adjustment notices and complete-coverage failures belong to this boundary;
  these choices do not rewrite B1's single-occurrence helper or select an ICS identity encoding.
- **Evidence:** `.git/duely-batch-20261126/kl09-b2-r1/`; entry binds the accepted B1/A1 document and
  313 sealed prior artifacts. Required commands run in the retained Docker image, without reinstalling.

**Complete standalone contract**
`DatesAndCollisions/occurrence-plan.ts` and its spec add a new explicit request/result boundary, not a
wrapper around the old holiday matchers. The legacy APIs and their 2080 fallback remain unchanged;
this plan does not use them or claim they are repaired. No export/UI call site consumes this plan.
- The request distinguishes named wall seeds, floating wall seeds and already-exclusive all-day DATE
  seeds. Rules are revalidated/copied at entry. Results freeze the complete nominal sequence, merged
  resolved-interval sequence, inclusion/exclusion partitions, nominal aliases and all distinct reasons.
  No partial result/stream escapes when a requested occurrence, endpoint or provider cannot be covered.
- DAILY uses calendar-day steps. WEEKLY uses unique selected weekdays and an **explicit** week start;
  the new boundary selects neither a host/default Monday nor the legacy matcher’s Sunday assumption.
  MONTHLY/YEARLY cover start day, last day, positive/reverse weekday ordinal and positive/reverse
  workday grouping. WORK includes Monday–Friday when the seed is a weekday and Saturday–Sunday when
  it is a weekend; it does not subtract holidays while calculating that ordinal. YEARLY keeps the seed
  month. Forward/reverse ordinals derive from the seed’s actual month, with interval alignment retained.
- Invalid Gregorian dates and missing fifth weekdays are skipped without consuming COUNT. Positive
  integer COUNT limits nominal scheduled starts before exclusions/merging; generated shifted gaps
  consume it. Inclusive UNTIL is a DATE label evaluated against the nominal day, not a resolved gap
  projection or the occurrence end. Explicit UTC exact cutoff is a distinct named-only request type;
  it remains an instant cutoff. The boundary does not guess legacy value representations.
- Named starts retain B1’s first-fold/actual-gap rules and resolved seed elapsed duration. Computed ends
  are projected without a second fold inversion. Floating clocks/milliseconds remain zone-free. B2’s
  separate all-day evaluator inverts finite rules for first valid/first repeated civil boundaries; it
  does not change B1’s unsupported-midnight helper. A fully skipped DATE may have an empty real civil
  interval: its identity/COUNT remain, with an `empty-civil-day` notice; it is not a timed point.
- Timed positive-duration overlaps are half-open; zero-duration timed points use containment. User
  date exclusions become full event-zone civil intervals (floating exclusions remain wall intervals),
  not holiday-midnight timestamps. Full overnight/multi-day spans are evaluated even after the final
  nominal UNTIL day. Unrelated user-date years do not demand rule coverage outside the request span.
  Equal resolved intervals merge after nominal COUNT selection, retaining every nominal alias and the
  union of distinct holiday/user reason identities, rather than replenishing COUNT or dropping reasons.
- Each holiday provider must return source-attributed **complete** real-interval coverage over the
  entire evaluated range, including carry-in holidays and adjacent country years. Empty intervals alone
  do not prove coverage. The optional `countryHolidaySource` adapter examines every intersecting offset
  segment and loads all touched country civil years, including preceding/following years. Its annual
  contract includes all public intervals intersecting that year, not just holidays labeled in it.
  This is a provider obligation, not a certification of arbitrary data or a selected production backend.
  The existing stateful catalogue service is unchanged; no shared mutable cache or trimmed data is added.
- Explicit failures include `FINITE_REQUIRED`, `INVALID_REQUEST`, `SELECTOR_MISMATCH`,
  `UNREPRESENTABLE_RANGE`, `HOLIDAY_ZONE_REQUIRED`, `INCOMPLETE_HOLIDAYS`, `RESOURCE_FAILURE`, plus
  applicable B1 date/rule/coverage errors. Four-digit DATE representability is not a numeric product
  horizon cap. COUNT exhausting that domain fails rather than returning a prefix. Infinite recurrence
  is outside this complete-plan API; uncorrected NEVER handling remains a future export boundary.

**Unchosen integration semantics and operational limits**
DTSTART not matching its selector is rejected `SELECTOR_MISMATCH`: the new boundary neither inserts an
orphan seed nor silently moves it. Resolving existing mismatched model values and selecting a UI week
start require an explicit future decision. This unsupported boundary does not select either policy.
Likewise, notices are structured plan data, not implemented UI disclosures. Nominal identity is not an
ICS UID/RECURRENCE-ID mapping; retained named-zone encoding/source remain blocked under KL11-A1.
Provider coverage declarations cannot prove their data’s truth or future legislation. Synchronous
materialization uses memory proportional to the finite plan and reasons; allocation RangeErrors fail
without returning a prefix, but process-level OOM recovery is not guaranteed. No timeout, cancellation,
worker/preflight integration, arbitrary numeric budget or resource-risk waiver is selected. Those
operational safeguards must be approved and measured before wiring the public generator/save boundary.

**Verification and baseline delta**
- `focused-final-gates.json`: **52/52 tests on each of UTC, Europe/Berlin and America/Los_Angeles**.
  Whole selector/date lists, real start/end lists, exclusions, all reason identities and aliases are
  asserted; source string presence is not the occurrence oracle. Literal offset tables include real
  Berlin/Lord Howe/Apia cases and deliberately synthetic midnight transitions, not worldwide coverage.
- `baseline-gates.json` is **208 passed/209** units; `candidate-final-gates.json` is **260 passed/261**.
  The only failing name is unchanged: `CollisionDetector > should return all holidays of Lower Saxony
  and the city of Augsburg in Bavaria of the year 2032`. Neither the raw 15-date/reason oracle nor the
  incompatible legacy occurrence assertion was changed, suppressed or accepted as correct. A separate
  B2 guard checks all 15 raw instants/reasons before checking the 15 original occurrence exclusions.
- Lint is **0 errors/7 unchanged warnings**; spec type checking and development build pass. E2E,
  production packaging, real calendar imports and UI/export integration were not rerun for this module.
- `mutation-report.json` detects all **6** deliberate defects: lost final UNTIL day, extra COUNT start,
  rolled invalid month day, lost alias merging, dropped secondary reasons and omitted country year.
  Mutations only affect a disposable container tree, never the workspace or accepted B1 files.
- The first diagnostic had **43 passed/45** focused tests on each host and one unused-import lint error.
  Its two weekend expected lists incorrectly treated February 8, 2032 as the second rather than third
  weekend day (February 1 is Sunday). The literal expectations were corrected with an independent
  calendar-day guard; no legacy fixture was changed. Failed first reports remain preserved alongside
  the r2/final runs; successful reruns do not erase diagnostic history.
- `stress-report.json` validates every start/end for **366 and 36,525 daily** plus **1,500 monthly** UTC
  occurrences. The largest fixture reaches January 1, 2132 and took about **132 ms**, with an observed
  heap delta of about **54 MB**. The monthly fixture reaches December 2156. These isolated single-zone,
  no-exclusion measurements are not UI latency, peak memory, a resource budget or backend coverage.
- Final source/document/protected-state gates and evidence sealing are recorded alongside. Original
  B1/A1 artifacts, dependencies, Git index/HEAD, legacy tests and other register sections stay intact.
- **Commit:** none authorized or made; nothing staged or pushed. **Recommendation:** accept B2, then
  separately scope KL10-B1 preflight/UI integration and the bounded named-zone source/encoding follow-up.
  Resolve mismatched-start/week-start semantics and operational safeguards before integration. No
  successor is started, and B2 acceptance is not inferred from its implementation authorization.
  (Fulfilled 2026-11-27: B2 accepted and KL10-B1 authorized; the week-start question was decided as
  Monday and the operational safeguard as a 50,000 planned-start ceiling. `occurrence-plan.ts` and its spec
  are part of the 30-file checkpoint authorized by "Please commit the KL09/KL09-R1 change set".)

<a id="kl10-b1"></a>
#### KL10-B1 — Creator preflight and public-generator integration
- **Status:** ACCEPTED. **Owner:** coordinator. Implemented and verified 2026-11-27, accepted 2026-11-27.
- **Result acceptance:** "I follow your recommendation." Read against this section's closing
  recommendation, it accepts KL10-B1 and endorses the stated follow-up order. It authorizes neither
  follow-up's implementation, nor a Git checkpoint, nor any successor.
- **Authorization:** "I accept B2 and approve KL10-B1." This authorized this integration task only, not a
  Git checkpoint or another successor. KL09-B2 acceptance is recorded above with the same sentence.
- **Tracked scope:** new `client/app/creator/export-plan.ts` and its spec, the public generator and
  preflight in `appointments.service.ts` and its spec, the recurrence/all-day/time-zone form wiring
  (`appointment-form`, `recurring-settings`, `advanced-settings`, `creator`) with their specs,
  `custom-validators.integer()`, the `en`/`de` i18n keys and this register. No dependency, lockfile,
  persistence schema, raw holiday oracle or encoding/VTIMEZONE decision changed. Nothing committed.
- **Approved KL10 choices:** a mandatory event time zone with `Europe/Berlin` when nothing is selected;
  incompatible month/year selectors are **rewritten with a visible notice**, not rejected; a **50,000
  planned-start ceiling**; Monday week start (`WKST=MO`).

**Public boundary**
`prepareExport()` validates every appointment and returns one complete decision, never a prefix:
`INVALID_START`, `INVALID_INTERVAL`, `INVALID_COUNT`, `INVALID_UNTIL`, `UNTIL_BEFORE_START`,
`FINITE_END_REQUIRED`, `CORRECTION_HORIZON`, `FLOATING_HOLIDAYS`, `INVALID_WEEKLY_DAYS`,
`INVALID_ALL_DAY_RANGE`, `RESOURCE_LIMIT`, plus the notices `INCLUSIVE_UNTIL`, `DEFAULT_TIMEZONE`,
`SELECTOR_REWRITTEN`, `WEEKDAY_ADDED` — later joined by `SERIES_HORIZON`, see [KL44](#kl44-impl).
`getICalString()` throws `ExportBlockedError` instead of emitting a
partial calendar, and the Creator runs the same preflight **before** `StorageService.saveText`, so a blocked
plan neither downloads nor saves anything. Notices are rendered as localized text; they never silently edit
the model. D5/D15 turns the stored inclusive final day into an explicit cutoff (named 23:59:59 in the event
zone, a wall holder for floating events, a DATE label for all-day events); D6 keeps the exclusive all-day
model end and converts the UI picker day exactly once; D13 requires a whole-number COUNT and a cutoff on or
after the first start day; D3/D16 accept holiday corrections on a defaulted or explicit named zone and refuse
an explicitly floating event; D14 requires a finite end and refuses a COUNT whose bound passes the retained
engine's 2080 horizon; D1 wall components stay unchanged and no end-date listener rewrites the saved UNTIL.

**Defects found by the new guards and fixed here**
- `monthFields()` compared the monthly selector against `'LAST'` instead of the model's `'MONTHINV'`, so a
  last-day rule exported without `BYMONTHDAY=-1`. The focused spec caught it on its first run.
- ical-generator 11 drops the RFC-mandatory `Z` from an absolute VALARM trigger as soon as the event carries
  a `TZID` (probes: `...T084500Z` floating vs `...T084500` named; string triggers throw). The public generator
  restores the marker on that single line shape and rewrites nothing else.
- The end-date control and its picker model were not refreshed after a start-day change, so an all-day
  appointment could display the exclusive end day; both views now derive from one `displayEndDay()`.
- Advanced settings resolved the zone differently on open and on change, so a reopened form could switch
  away from the stored preference; one `chosenTimezone()` now serves both paths.

**Verification and baseline delta**
- `focused-second-gates.json`: **33/33** new export-plan tests on each of UTC, Europe/Berlin and
  America/Los_Angeles; lint 0 errors (7 unchanged deprecation warnings) and spec `tsc` clean.
- `candidate-second-gates.json` (UTC): **295 passed/296**, the only failure being the unchanged
  `CollisionDetector > should return all holidays of Lower Saxony and the city of Augsburg in Bavaria of the
  year 2032`; lint 0/7, spec type check and development build pass.
- `suite-berlin-*.{stdout,stderr}` records a deliberate non-UTC whole-suite probe: 11 failed/296 against
  8 failed/173 for the same suite built from `git archive HEAD` (`baseline-tree/`, `suite-baseline-*`).
  The extra cases are the creator/form exports that now carry the default named zone. They expose a
  **pre-existing** host-local rendering behaviour: the model stores wall components in UTC fields while
  ical-generator formats the host-local reading, so exported wall digits shift on a non-UTC host for floating
  and named events alike. This task neither introduced nor repaired that; it widens the exposure because a
  new appointment is no longer floating. It is recorded as an open limitation, not accepted as correct.
  (Repaired 2026-11-27 by KL10-B2 for `DTSTART`/`DTEND`/`EXDATE`/`TRIGGER`; the collision-day half of
  the same host dependence remains open.)
- `mutation-report.json` / `mutation-detail.json` detect **7/7** deliberate defects, each with its named
  guard: floating holiday corrections, removed start ceiling, bare-midnight cutoff, dropped last-day rule,
  silently floating default zone, non-integer COUNT and a same-day all-day range. Mutations only touch the
  disposable container tree.
- `resource-report.json` measures the approved ceiling: one event at 50,000 starts plans in **7.74 ms**
  (first call, includes module warm-up), 50,001 starts is refused in **0.03 ms** with `RESOURCE_LIMIT`, 200
  events at 50,000 starts plan in **1.90 ms**, and 200 events at 1,000 starts in **2.11 ms**. Serializing one
  5,000-start event takes **1.23 ms** and 377 bytes, because the generator writes one RRULE line. These are
  planning costs, not UI latency, peak Electron memory or holiday-scan coverage.
- Characterization specs updated to the accepted contracts (mandatory default zone, inclusive cutoff, no
  end-date-driven UNTIL, named-zone alarms, last-day rules that start on the last day); a new service guard
  asserts the restored `Z` on a named event's absolute trigger. No assertion was suppressed or skipped.
- **Evidence:** `.git/duely-batch-20261127/kl10-b1/` holds the Docker runners, every stdout/stderr,
  gate/mutation/resource reports, the `HEAD` baseline tree and the entry seal; `evidence-seal.json` binds the
  artifacts and the 19 changed or new sources, and `seal-verification.json` re-reads them. All commands ran in
  the retained snapshot image with networking disabled; nothing was installed on the host.
- **Commit:** none authorized or made; nothing staged or pushed. **Recommendation:** accept KL10-B1, then
  separately gate the host-local wall-clock serialization limitation measured above (it is the largest
  remaining export risk) and the still-blocked named-zone encoding/source under KL11-A1. No successor starts
  here. (Fulfilled 2026-11-27: KL10-B1 accepted under "I follow your recommendation" as the first accepted
  result; both follow-ups remain separately gated and unstarted. `export-plan.ts` and its spec are part of
  the 30-file checkpoint authorized by "Please commit the KL09/KL09-R1 change set".)

<a id="kl10-b2"></a>
#### KL10-B2 — Host-local wall-clock serialization repair
- **Status:** ACCEPTED. **Owner:** coordinator. Implemented and verified 2026-11-27, accepted 2026-11-27.
- **Result acceptance:** "I accept KL10-B2." It accepts this repair and its measured three-host result. It
  authorizes no successor, no Git checkpoint and no dependency, lockfile, persistence, encoding or
  VTIMEZONE change; the host-local collision/EXDATE **day** policy and the blocked named-zone
  encoding/source under KL11-A1 remain separately gated and unstarted.
- **Authorization:** "Characterize and repair", selected for the follow-up that KL10-B1's closing
  recommendation gated ("accept KL10-B1, then separately gate the host-local wall-clock serialization
  limitation … and the still-blocked named-zone encoding/source under KL11-A1") under "I follow your
  recommendation." The selected option reads: **same measurement plus a test-first fix in one task,
  verified on the three-host matrix and the full suite, stopping before any named-zone encoding or
  VTIMEZONE change.** No Git checkpoint, dependency, lockfile, persistence change, encoding decision or
  VTIMEZONE source is authorized or made. Nothing staged or committed.
- **Tracked scope:** `client/app/creator/appointments.service.ts` (one rewrite pass and its helpers) and
  `appointments.service.spec.ts` (one new public guard), plus this register. No plan, validator, form,
  i18n, persistence or dependency file changed.

**WHAT was wrong**
Duely stores picked wall components in the **UTC fields** of its `Date` values (D1,
`shared/wall-clock.ts`). ical-generator 11.1.3 formats a value that carries a zone from the
**host-local** fields and only reads the UTC fields (with `Z`) when no zone is present — decoded from
`dist/index.mjs`: `d(timezone, value, dateOnly, floating)` takes local date/time once a zone exists and
UTC fields otherwise, and `f(...)` adds `;TZID=` from the event's own data. `DTSTAMP` and `UNTIL` use the
calendar-level zone; `DTSTART`/`DTEND`/`TRIGGER`/timed `EXDATE` use the event zone, all-day `EXDATE`
the calendar zone. Measured on the real service before the repair (`probe-before-*`, three hosts): a
09:00–10:00 Berlin event exported `…T100000` on a Berlin host and `…T010000` on a Los Angeles host, with
its alarm moved to `…T094500Z` / `…T004500Z`; a 06:00 wall recurrence exported `…T080000` and
`20320712T230000` with its exclusion moved the same way; an all-day 2032-08-07 event exported
`VALUE=DATE:20320806` in Los Angeles. Floating events, `UTC` events, `UNTIL` and `DTSTAMP` were already
host-invariant, because the production calendar carries no default zone.

**WHAT the repair does**
`getICalString()` now post-processes `calendar.toString()`: `restoreWallClock()` walks the `VEVENT`
blocks, reads each block's own event from `calendar.events()` and rewrites the date values of `DTSTART`,
`DTEND`, `EXDATE` and `TRIGGER` from the UTC fields of the stored value (`wallDayText`/
`wallDateTimeText`), keeping every parameter, the fold positions and the byte length
(`replaceDateValues` substitutes only an equal-length value and leaves anything else alone). The values
handed to the generator stay untouched, so its `toJSON()`, the collision input and every accepted
characterization remain the same object; on a UTC host the five cases shared with the before probe
differ only in `DTSTAMP` (`probe-after3-UTC` vs `probe-before-UTC`). A zone-free (floating or `UTC`)
event is never rewritten, an all-day `EXDATE` only when a zone is actually in play, and the existing
single-line absolute-`TRIGGER` `Z` restoration still runs afterwards.
- Rejected alternative: normalising the `Date` values into local fields before the call. It produced a
  correct ICS but changed the generator's own `toJSON()` instants, so a Berlin host failed 20 and a Los
  Angeles host 22 focused tests on `expected 2017-07-13T00:00:00.000Z to deeply equal …22:00:00.000Z`:
  the measurement would have described a different object than the one the app stores. That attempt was
  abandoned rather than adapted; its logs (`focused-a-*`) remain with the evidence.

**Measured before/after** (retained image, `TZ` per run; before = control tree below)

| Scope | UTC | Europe/Berlin | America/Los_Angeles |
| --- | --- | --- | --- |
| Focused 4-spec scope, accepted KL10-B1 service | 125/125 pass | 11 failed/125 | 13 failed/125 |
| Focused 4-spec scope, repaired service | 125/125 pass | 1 failed/125 | 3 failed/125 |
| Whole suite (297), repaired service | 1 failed | 2 failed | 4 failed |
| Whole suite (296), KL10-B1 sealed probe | 295/296 | 11 failed/296 | not measured |

- The control tree is the candidate tree with only `appointments.service.ts` reverted; its sha256 is
  `8fea1537632203062c3ed8fb3765f626320c021af912222417d033a5fdde4ec4`, exactly the hash KL10-B1 sealed,
  so the before column is provably the accepted file and not a reconstruction by paraphrase
  (`make-control.mjs`, `control-tree.json`, `control-c-*`). Its spec is byte-identical to the candidate.
- Every remaining failure is a **strict subset** of that control column and belongs to the separate
  host-local collision-**day** policy (KL09/KL10 scope): `CollisionDetector > should return all holidays
  of Lower Saxony and the city of Augsburg in Bavaria of the year 2032` on all three hosts, the Augsburg
  holiday-exclusion guard on Berlin, and the explicit-exclusion/COUNT/creator collision guards in Los
  Angeles (which exclude 02-07/02-08 instead of 02-08/02-09). Their **digits** are now the wall digits;
  only the **chosen days** differ. This task neither introduced nor repaired that policy.
- `candidate-b-gates.json` (UTC): 296 passed/297 with the single unchanged 2032 holiday identity, lint 0
  errors (7 unchanged dependency warnings), spec `tsc` clean and the development build complete.

**Guards and mutation probe**
- The pre-existing characterization guards are this repair's acceptance tests: named wall components, the
  default-zone event, the absolute-trigger `Z`, all-day labels and the creator/form exports were red on
  the non-UTC hosts at KL10-B1 and are green now.
- New guard `intended guard: a named event exclusion keeps its TZID and the wall clock of the excluded
  day` asserts that the single `EXDATE;TZID=Europe/Berlin:` property carries one wall time per collision
  the detector reports, so it stays invariant to the still-open day policy while still detecting wrong
  digits. It is red on Berlin and Los Angeles in the control tree and green on all three hosts with the
  repair.
- `mutation-report.json` (r2): **5/5** deliberate defects detected on Berlin — restoration dropped, wall
  time read from local fields, `DTEND` restored from the start, `EXDATE` restored from the start, trigger
  restoration dropped — while only **2/5** are visible on a UTC host, which is why the three-host matrix
  is the gate. The first round (`v1-mutation-*`) is preserved: the `EXDATE`-from-start mutant survived
  because the older explicit-exclusion guard used a floating event, and that gap produced the new guard
  above. Mutations only ever touch the disposable container tree.
- **Still open (unchanged here):** host-local collision/EXDATE day selection; `DTSTAMP`/`UNTIL`
  formatting under an injected zoned calendar (production keeps the calendar zone-free, so both stay
  UTC); all-day `EXDATE` under an injected zoned calendar (production all-day values already use the
  zone-free branch); named-zone encoding and VTIMEZONE source under KL11-A1; browser/Electron consumer
  and interactive edit verification.
- **Evidence:** `.git/duely-batch-20261127/kl10-b2/` holds `gates.mjs`, `make-control.mjs`,
  `probe-service.mjs` with its harness revisions and every host result, `mutation-probe.mjs`, the control
  tree, the `focused-*`/`control-*`/`candidate-b-*`/`suite-b-*` logs and the entry seal. All commands ran
  in the retained `duely-kl07-retained:20261120` image with `--pull never`; nothing was installed on the
  host and the host tree stayed read-only. The seal binds the evidence and sources as they stood at
  verification; these acceptance lines were added afterwards, exactly as KL10-B1 recorded its own
  acceptance after sealing.

**WHY accepted as sufficient, WHAT risk remains, WHAT would change the decision**
The repair is confined to serialization and re-reads only digits the model already owns, so no accepted
plan contract, collision input, stored value or capability is re-characterized, and a UTC-only build
still emits exactly what it emitted before. The risk is ownership of four property shapes: a generator
revision that changes folds or adds a date property (no `RECURRENCE-ID` is emitted today) must re-verify
`restoreWallClock`, and the untouched day policy can still produce calendars whose excluded **days**
vary by host. A generator upgrade that formats zoned values from UTC fields itself would delete the pass
outright; a KL09/KL10 day-policy repair would make the remaining collision guards host-invariant and
remove the last non-UTC failures; a stricter consumer requiring VTIMEZONE is KL11-A1's decision, not
this task's.

- **Commit:** none authorized or made; nothing staged or pushed. **Recommendation:** accept KL10-B2, then
  separately gate the host-local collision/EXDATE **day** policy (KL09/KL10) and the still-blocked
  named-zone encoding/source under KL11-A1. No successor starts here. (Fulfilled 2026-11-27: KL10-B2
  accepted under "I accept KL10-B2." as the second accepted result; both follow-ups remain separately
  gated and unstarted. The checkpoint this clause withheld was later authorized by "Please commit the
  KL09/KL09-R1 change set": the form components, validators, locale text and `export-plan.ts` are part of
  the 30-file commit, which carries no push.)

<a id="kl09-kl10-gate"></a>
#### KL09/KL10 collision-contract gate — measured opening (2026-11-27)
- **Status:** DECIDED 2026-11-27 (true instants, exact zone oracle, forward DST mapping). Two contract
  questions were open at opening; both are answered below. No production source, spec, oracle or lockfile
  was changed to open or to close this gate, and no implementation is authorized.
- **Authorization:** "Please work next on gate KL09/KL10." This executes the decision gate both tasks
  already carry: measure the host dependence, present the contract options and ask in a small batch. It
  authorizes no implementation, no oracle rewrite, no dependency change and no Git step.
- **Tracked opening scope:** this record and evidence under `.git/duely-batch-20261127/kl09-kl10/`. The
  tree is unchanged (`client/` sources and specs untouched; 23 worktree entries, 0 staged).

**The mechanism, read from the sources.** `CollisionDetector` only dispatches by frequency; the behaviour
lives in `RecurrencePattern.getCollisions()`, which mixes two calendars.

1. The catalogue is **country-anchored and host-invariant**. `date-holidays` 3.39.1 returns `start`/`end`
   as real instants of the holiday country's local day. Measured byte-identical on UTC, Europe/Berlin and
   America/Los_Angeles: `Neujahr` `2032-01-01` → `2031-12-31T23:00:00.000Z`; `Augsburger Friedensfest`
   `2032-08-08` → `2032-08-07T22:00:00.000Z`; `Reformationstag` `2032-10-31` → `2032-10-30T22:00:00.000Z`
   (the 25-hour day already recorded in the KL08-D4 batch). The country interval D2 requires is therefore
   available and does not depend on the exporting computer.
2. The detector re-reads that instant with the **exporting host's** local calendar: `pushDate = new
   Date(holiday.start)` followed by `setHours(eventData.start.getHours(), …)`. `eventData.start` is a wall
   holder (D1: wall components in the UTC fields), so `getHours()` is the host's reading of it, never the
   event's wall time. `startOfDay`, `getYear`, `isSameDay`, `dateWithoutTime` (`setHours(0,0,0,0)`),
   `subDays`/`addDays` and `daysBetween`'s `getTimezoneOffset` correction all use the host calendar too.
   `EventCollisionData` carries no zone, so D2 cannot be satisfied by this code even in principle.

Mechanically the written value is "the host's local calendar day of country midnight, at the host's clock
reading of the event's wall start". When the host *is* the holiday country's zone that reduces to the label
day at the wall time, which is why a Berlin host looks correct and every other host drifts.

**Measured collisions** (real classes; fixture wall times are the UTC fields; `probe-r2-*`)

| Fixture | UTC | Europe/Berlin | America/Los_Angeles |
| --- | --- | --- | --- |
| Daily wall 09:00 from 08-07, until `2032-12-31T23:59:59Z` | 08-07, 08-14, 10-02, 10-31, 12-24, 12-25 at 09:00Z | 08-08, 08-15, 10-03, 11-01, 12-25, 12-26, **2033-01-01** (09:00Z summer, 10:00Z winter) | 08-07, 08-14, 10-02, 10-31 at 09:00Z, 12-24, 12-25 at 10:00Z |
| All-day 08-07→08-08, same holidays | 12 entries for 6 days (label−1, duplicated) | 7 entries (6 label days + the 2033 over-scan) | 12 entries for 6 days (label day, duplicated) |
| Wall 09:00 on 02-07, exclusions `2032-02-08`/`2032-02-09` (UTC-midnight holders) | 02-08, 02-09 at 09:00Z | same as UTC | **02-07, 02-08** at 09:00Z |
| Wall 00:00 on 02-07, same exclusions | 02-08, 02-09 at 00:00Z | same | same (instant only) |

Three further facts fall out of the same arithmetic: a Berlin host scans 2033 because `getYear` reads the
until instant `2032-12-31T23:59:59Z` as 2033 and then adds a `Neujahr` that lies after that instant; a
2-day all-day span pushes two identical collisions per holiday on UTC and LA (`isSameDay` against
`new Date(holiday.date)` fails there) and one on Berlin; and the country-day overlap rule D4 chose is not
implemented at all — the code compares start days, never intervals.

**The 2032 oracle expects a third representation.** `CollisionDetector.spec.ts` pins 15 values as
Berlin-midnight instants (`2032-01-01T00:00:00+01:00` … `2032-12-26T00:00:00+01:00`, i.e. 23:00Z/22:00Z) for
a fixture whose wall start is `new Date('2032-01-01')` (wall 00:00, no event zone in the fixture). The raw
catalogue half of that test passes on every host (the catalogue is host-invariant); the collision half fails
on all three, with different reasons: UTC receives the label−1 day at 00:00Z, Berlin the label day at 00:00Z,
and Los Angeles a mixed set — the host's 16:00 reading of the wall start written onto the country-midnight
day, which lands on the label day in winter (`2032-01-01T00:00:00Z` received against `2031-12-31T23:00:00Z`)
and on the day before in summer (`2032-03-28T23:00:00Z` received against `2032-03-28T22:00:00Z`). The
expectation is neither the country interval nor a wall holder — it is a pre-D1 instant oracle, which is why
the register has always called redesigning it an API-contract decision rather than a test repair.

**Options derived from the already-chosen contracts.** D1 (host must not change collision/EXDATE identity),
D2 (holiday-country day, not the event-calendar date label), D3/D16 (named zone required, floating blocked),
D4 (any positive-duration overlap, exclude the whole original occurrence by its original start) and D6
(date-only labels must not shift by host offsets) already fix the *semantics*. What was still open at
opening was the **representation of the value the API returns and the oracle asserts**.

- **Option A — wall-holder identity, zone-interval decision (recommended).** `Collision.date` stays the
excluded occurrence's wall start (UTC fields = wall components, D1), `EventCollisionData` gains the event's
zone and floating flag from `toCollisionData()`, and holiday eligibility is decided by mapping that wall
start into the event zone with `TZDate` and testing D4's overlap against the catalogue's `[start, end)`.
All-day occurrences are decided by their date label (D6). User exclusions are day arithmetic in the model's
wall space (`wallDayNumber`/`wallDateFromParts`) instead of `setHours`. Consequences: EXDATE identity and
KL10-B2's digit restoration are untouched; the Berlin host's **day** becomes the host-independent contract
(its 2033 over-scan and its winter Δoffset digits are corrected, not preserved);
outcomes that are visibly wrong today are corrected (UTC/LA day drift, the 2033 over-scan, the duplicate
all-day collisions, the missing overlap rule). Cost: one zoned conversion per occurrence, and the 15-entry
oracle plus one characterization test must be rewritten (question 2).
- **Option B — true instants.** `Collision.date` becomes the real instant of the excluded occurrence in the
event zone. The 15 Berlin-midnight expectations survive unchanged for a wall-00:00 Berlin event, but EXDATE
digits must then be derived from the instant plus the event zone, which reopens KL10-B2's accepted repair and
its guard, and user exclusions (date labels, not instants) need a defined instant — under the decision, the
event-zone instant of the label day at the event wall, with floating events keeping a wall holder. The
Creator's collision rendering would also have to become zone-aware. Higher cost, more reopened evidence.
- **Option C — keep host-local, characterize.** No production change; the 2032 oracle and the Augsburg guard
become characterizations of host-dependent output, the three Los Angeles guards stay red or are weakened, and
D1's host-invariance clause remains unmet for collisions and EXDATE days. The suite cannot be green under
UTC without rewriting the oracle anyway.

**Explicit user decisions — 2026-11-27.** Presented as three small questions; the exact selections are:

- **KL09 collision value — CHOSEN:** `True instants`. `Collision.date` becomes the real instant of the
excluded occurrence in the event zone. The recommended wall-holder option was **not** selected.
- **2032 oracle — CHOSEN:** `Exact zone instants`. The 15 date/reason expectations stay byte-identical.
- **DST gap — CHOSEN:** `Shift forward (Recommended)`. A wall time that does not exist in the event zone
  maps onto the first existing instant (`02:30` → `03:30` on 2032-03-28 in Europe/Berlin) under an explicit
  guard, matching what the export already serializes.

Read against the options above, these select **Option B** with the instant oracle. The consequence chain,
recorded here so implementation cannot drift from the decision:

1. **Timed named events** produce instants from the occurrence's wall start in the event zone (wall 09:00 on
   2032-08-08 in Europe/Berlin → `2032-08-08T07:00:00Z`) and are excluded by D4's overlap against the
   catalogue's `[start, end)`.
2. **Floating timed events** have no instant, and D1/D3 forbid substituting the host zone. Their collisions
   therefore stay wall holders (a documented representation split); D3/D16 already block holiday exclusions
   on floating events, so the split only affects user exclusions.
3. **All-day events** keep D6's DATE identity: the collision is the date label and `EXDATE;VALUE=DATE`
   stays label-based, because no instant exists.
4. **EXDATE digits** for a named timed event become the instant rendered in the event zone; floating and
   all-day keep KL10-B2's behaviour. KL10-B2's guard equates digits with the collision's UTC fields, which
   only holds for the floating branch, so it must be re-expressed rather than kept as written.
5. **The 2032 fixture must declare `Europe/Berlin`.** Every one of the 15 pinned instants already equals the
   Berlin instant of the label day at the fixture's wall 00:00 (`2032-01-01T00:00:00+01:00` =
   `2031-12-31T23:00:00Z`, … `2032-12-26T00:00:00+01:00`), so the oracle passes unchanged once the fixture
   carries the zone; the raw-catalogue half is untouched.
6. **The characterization test** `characterizes every holiday collision with the event host-local time, not
   country midnight` is replaced by a host-invariance assertion plus D2/D4 interval guards; it currently
   builds its expectation from the host's own `getHours()`, so it cannot survive Option B.
7. **Consumers.** The Creator's collision rendering and any `Date` display must show the instant in the
   event zone, otherwise a Berlin event is rendered host-shifted. `wall-clock.ts`'s header comment names the
   retained local-context policy for "collision days, exclusion days, picker days" and must be corrected
   for the first two; picker days are unchanged.
8. **Re-measurement is required, not assumed.** The Berlin Augsburg guard's pinned `2032-08-07T09:00:00Z`
   must become the instant `2032-08-08T07:00:00Z` (its `EXDATE` digit `20320808T090000`), the Los Angeles
   exclusion guards must become host-invariant, and the UTC/LA day drift, the 2033 over-scan and the
   duplicate all-day collisions must all be re-measured rather than predicted here.

**Status after this batch:** the contract is DECIDED; **no implementation is authorized or started**. No
source, spec, oracle or lockfile line was changed by the gate, and no Git step is authorized. Choosing an
option recorded a decision, not a task.

**Residual risk in the decided contract.** A wall time that does not exist in the event zone (02:30 on
2032-03-28 in Europe/Berlin) has no instant; the decided rule is `TZDate`'s forward mapping onto the first
existing instant, guarded explicitly. Countries whose catalogue zone differs from the event zone are handled
by the instant comparison but deserve a guard. The floating/all-day representation split in items 2–3 is
intentional but must be documented where consumers read `Collision.date`.

`@date-fns/tz` 1.5.0 is already a production dependency used by `export-plan.ts` and `wall-clock.ts`, so no
install, lockfile change or network access is implied. The header comment of `wall-clock.ts` currently
documents the retained local-context policy for "collision days, exclusion days, picker days" and must be
corrected in the same task; picker days are out of scope. The decided contract is not measured yet on the
three-host matrix, and it changes neither the blocked named-zone encoding/source under KL11-A1 nor any
dependency, lockfile or persisted value.

**Evidence.** `.git/duely-batch-20261127/kl09-kl10/` holds `run-spec.mjs` and its `spec-detector-*`
stdout/stderr/summary for the three hosts (`CollisionDetector.spec.ts`: 4 passed/1 failed everywhere, the
2032 test only), `probe-collisions.mjs` with `probe-harness-r2.ts`, `probe-r2-<host>-raw.txt` and
`probe-r2-<host>.json`, and `probe-collisions-r1`'s failed harness beside it. The rejected `r1` run is kept
(`wx` writes, nothing erased). `record-gate.mjs` then bound the three selections to this register text, the
eight read sources and the thirteen measured artifacts: `gate-choice-record.json` records
`implementationAuthorized: false`, and `gate-choice-verification.json` re-read it with **3 selections,
8 sources, 13 artifacts, 0 mismatches**. All commands ran in the retained snapshot image with networking
disabled (`--network none --pull never`, workspace mounted read-only); no host installation, no host test run.

**Commit:** none authorized or made; nothing staged or pushed. The register is the only tracked artifact
of this gate. (Fulfilled 2026-11-27: this register text is part of the 30-file checkpoint authorized by
"Please commit the KL09/KL09-R1 change set"; the gate's evidence stays git-excluded under `.git` not
because of that clause but because evidence is never tracked.)
The record's `registerHash` binds the register text as it stood when the record was written;
this evidence note was added afterwards, so the current file hash differs from it by design — the same
documented drift KL10-B2's acceptance produced, and the reason `gate-choice-verification.json` verifies the
record against itself rather than against a later edit.

<a id="kl09"></a>
#### KL09 — Implement the chosen collision and EXDATE contract
- **Status:** IMPLEMENTED, reviewed and **ACCEPTED 2026-11-27** after the [KL09-R1 repair](#kl09-r1). The
  acceptance given with the review request stayed unrecorded until the four findings it produced were
  repaired and re-measured — see [the review](#kl09-review). The contract itself was DECIDED in
  [the measured collision-contract gate](#kl09-kl10-gate) and was not changed. **Owner:** coordinator.
  **Needs:** approved KL08 collision contract (D1–D4, D6, D16), satisfied.
- **Authorization:** "Please implement KL09 under this contract" — the contract being the gate's three
  selections (true instants, exact zone instants, forward DST mapping). No acceptance, oracle replacement,
  dependency/lockfile change or Git step is included.
- **Sources:** (a.2/a.7), (m); patterns, EventCollisionData, appointments.service.ts, collision/public-export guards.
- **Decision gate:** Implement only the chosen contract; pause for missing semantics or oracle conflicts.
- **Scope:** Separate holiday identity from excluded occurrence where required; remove host dependence only if approved. Preserve the independent 15-date/reason 2032 catalogue oracle. If host-local behavior is retained, characterize it without claiming the incompatible raw-instant collision assertion repaired; redesigning that assertion requires an explicit API-contract decision.
- **Exit/evidence:** Actual recurrence exclusions, reasons, order/deduplication, overnight/input immutability, floating/named-zone and DST behavior across hosts verified; exact accepted failing-name delta recorded.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval, unresolved semantics or oracle conflicts; explain the needed response.
- **Commit:** authorized by "Please commit the KL09/KL09-R1 change set". The KL09 files import the
  previously untracked `export-plan.ts` and the KL09 specs instantiate the modified form components, so the
  KL09 set alone is not a buildable unit: the checkpoint covers the whole uncommitted accepted chain
  (KL09-B1/B2, KL10-B1/B2, KL09, KL09-R1) — the 30 files `git status` listed — verified as one snapshot in
  phase `c1` before the commit was made. Subject: `fix: implement the KL09 collision contract and repair its
  four review findings`. No push and no successor; the resulting hash belongs to the next documentation
  update, as earlier checkpoints did.

##### KL09 measured result — 2026-11-27

The decided contract is implemented: `Collision.date` is the excluded occurrence's real instant in the event
zone, the 2032 oracle keeps its fifteen exact zone instants byte-identical, and a wall time that does not
exist in the event zone shifts forward. Eleven files under `client/` carry the change.

**Mechanism, as shipped.**

1. `shared/wall-clock.ts` gained `instantOfWall(zone, wall)`, `zoneWallDateTimeText(zone, instant)`,
   `formatZoneDate(value, zone?)` and a `DAY` constant, and its header now states the split: picker days stay
   host-local, collision and exclusion days do not. `instantOfWall` uses only zone reads — the offsets one
   day before and one day after the wall reading give the two instants a transition can produce, a candidate
   that renders the wall text back exactly wins (earlier first, so a fold resolves to its first occurrence),
   and when neither does the wall time lies in a spring-forward gap and the first candidate is the forward
   mapping (`02:30` → `03:30`). `new TZDate(y, m, d, h, mi, zone)` was rejected for this because it resolves
   a fold from the *host* zone, which the gate measured.
2. `EventCollisionData` carries `timezone?` (present only for a named timed event) and `allDay?`; `Collision`
   carries `timezone?`, documented as present exactly when `date` is a real instant.
3. `RecurrencePattern.getCollisions` is a wall/zone engine: one geometry per call (wall day numbers for the
   start and the UNTIL, the event's `clock` inside its day, `spanDays` from an exclusive all-day end or the
   retained truncated-days rule, `duration`, and the local midnights the patterns read), holiday candidates
   scanned over `holidayDay ± ZONE_SLACK_DAYS` (two days — the widest distance between the calendar days of
   one instant), D4 decided by comparing the occurrence's own `[start, end)` instants with the catalogue's
   half-open country day, collisions deduplicated by time and sorted ascending. `isMatch` receives local
   midnights of wall days, which turns every calendar read the subclasses make into a wall read, so the four
   pattern classes are untouched and host-independent.
4. `appointments.service.ts` passes `timezone: floating ? undefined : timezone` plus `allDay`, and the EXDATE
   branch renders a named timed collision with `zoneWallDateTimeText(zone, instant)` while the floating and
   all-day branches keep `wallDayText`.
5. `creator.component.html` renders `collisionDate(collision)` = `formatZoneDate(date, timezone)`, so a
   collision is displayed in the zone it was recorded in.

**Measured gates** — retained image `duely-kl07-retained:20261120`, Node 26.13.1, tz 2026e,
`--network none --pull never`, workspace mounted read-only; `gate-run.mjs`, phase `i5`, thirteen gates:

| Gate | Result |
| --- | --- |
| `tsc -p` app / spec / server / electron | 0 / 0 / 0 / 0 |
| `eslint .` | 0 errors, 7 warnings — the identities the register already recorded, and two consecutive runs diff clean |
| build development / production | 0 / 0 |
| focused (4 files) under UTC, Europe/Berlin, America/Los_Angeles | 93 / 93 each |
| full `npm test` (22 files) under the same three hosts | **303 / 303 each** |

Baseline for comparison: 296 passed/297 with the independent 2032 holiday failure under UTC. The six added
or promoted guards are `shared/wall-clock.spec.ts`'s four zone-boundary tests, the all-day DATE-label guard
and the zone-difference guard.

**Corrections the measurement produced** (each observed, none predicted):

- The Augsburg holiday collision is `2032-08-08T07:00:00Z` on every host (the retained Berlin behaviour was
  `2032-08-07T09:00:00Z`), with EXDATE digits `20320808T090000`.
- The Berlin-host 2033 over-scan is gone: the year loop is widened by one year for the unclamped `UNTIL`
  label, but every candidate is clamped to `[firstDay, lastDay]`, so no holiday after `UNTIL` is reported.
- The duplicate all-day collisions are gone: `spanDays` uses the exclusive end (D6) and the list is
  deduplicated by time.
- D4 now exists in the code: a Los Angeles occurrence at wall 22:00 on 08-07 is excluded by Augsburg's 08-08
  country day and reported by its own start, `2032-08-08T05:00:00Z` — the same fixture returned `[]`
  before.
- `Reformationstag` 2032 is `2032-10-31T08:15:23.125Z`, not `07:15`: the 2032 Berlin transition is 03:00 on
  10-31, so a 09:15 occurrence that day is already CET. The engine was right and the new expectation wrong;
  iteration `i3` measured the single failure identically on all three hosts.
- A wall/day arithmetic bug was caught by the same matrix: `wallDayNumber` returns milliseconds, so day
  counts must be scaled by `DAY`. Unscaled iteration `i2` emitted `.001Z`/`.002Z` collisions (`73` instead
  of `15`) on every host.

**Representation split, at the paths that consume `Collision.date`.** A named timed event yields an instant
plus `timezone`; a floating timed event yields a wall holder with no `timezone` (D1/D3 forbid substituting
the host zone, and D3/D16 already block holiday exclusions there, so only user exclusions are affected); an
all-day event yields the DATE label itself, because no instant exists.

**Residual notes.** `instantOfWall` probes the offsets one day either side of the wall reading, which covers
every real tz transition; `TZDate.getTimezoneOffset()` follows `Date` semantics (UTC − local), the sign the
candidate uses. A holiday country whose zone differs from the event zone is decided by the instant
comparison and guarded by the Los Angeles test. Collisions stay bounded by D14's 2080 horizon when a series
has no `UNTIL`. KL11-A1's named-zone encoding/source and KL10's `UNTIL`/all-day serialization are unchanged.

**Evidence.** `.git/duely-batch-20261127/kl09/` holds: `probe-tz.mjs` and `probe-tz2.mjs` with the
rejected `r1` and corrected `r2` raw readings on all three hosts, `gate-run.mjs`, and the `i1`–`i5`
stdout/stderr/summary/run artifacts. `i1` retains the two `TS2552` diagnostics (`TZDate` not imported) and
the gates it blocked, `i2` the four failing tests of the millisecond bug, `i3` the single wrong
`Reformationstag` expectation, `i4` the first all-green run (302/302) and `i5` the run with the all-day guard
(303/303). `record-implementation.mjs` then bound the measured result to this register text, the eleven
sources and 27 retained gate artifacts: `kl09-implementation-record-sealed.json` records 28 measured checks
with `accepted: false`, and `kl09-implementation-verification-sealed.json` re-read it with **11 sources,
27 artifacts, 28 observations, 0 mismatches**. Nothing was erased; every write was exclusive, and the
earlier `kl09-implementation-record.json`/`-verification.json` pair is kept with the register text as it
stood before this closing paragraph — the same documented `registerHash` drift the gate produced.

<a id="kl09-review"></a>
##### KL09 review — 2026-11-27

The requested code review examined the working-tree diff of the eleven files and raised four findings. Each
was re-measured here in the retained image with `review-probe.mjs` (phase `rp3`), which writes a probe spec
into the disposable container tree only — the workspace stayed read-only, and the results are identical on
UTC, Europe/Berlin and America/Los_Angeles.

1. **An all-day event keeps its zone, so its collision is an instant instead of a DATE label** (blocking,
   contract items 3/8). `collisionData()` sends `timezone` for every non-floating event, and D3/D16 block
   holidays only for floating ones, so a 2032-08-07..08 all-day event in `Europe/Berlin` reports
   `2032-08-07T22:00:00Z` plus a zone. The EXDATE branch then renders `wallDayText` of that instant,
   `20320807` — the day *before* the excluded 08-08. The same fixture without a zone is correct
   (`2032-08-08T00:00:00Z`, `20320808`), which is exactly why the added guard, which deletes the zone,
   missed this.
2. **A COUNT break aborts the whole scan** (blocking). `collectHoliday`'s `true` return ends
   `holidayCollisions`, and `exclusionCollisions`'s `return` ends the exclusion loop, although both visit
   windows that reach back over earlier days. Measured: a Berlin `DAILY;COUNT=1` event starting 2032-12-26
   reports **no** collision (its bounded `UNTIL` variant correctly reports `2032-12-26T08:00:00Z`), and user
   exclusions `[2032-03-20, 2032-02-08]` with `COUNT=2` report **nothing**, although 02-08 is the second
   occurrence.
3. **A folded EXDATE list loses its continuation** (high). `restoreWallClock` strips the leading space of
   every continuation (`slice(1)`) and, when the rewrite is unchanged — the floating and all-day paths —
   pushes those stripped segments back, so the second line no longer starts with a space and the list is
   malformed.
4. **`DAILY` with `interval > 1` is off by one day** (high). `daysBetween` returns the inclusive calendar
   distance (`days + 1`), so the interval modulo selects the wrong days: a 2032-02-07 start with
   `interval: 2` and exclusions on 02-08/02-09 reports 02-08 — not an occurrence — and misses 02-09, the
   real second one. Interval 1 is unaffected, which is why the suite is green.

**Disposition:** findings 1–3 sit inside KL09's own contract; finding 4 is pre-existing arithmetic that the
rewritten engine now applies uniformly. The repair batch [KL09-R1](#kl09-r1) below carries all four fixes;
this review record itself repaired and accepted nothing.

**Evidence.** `.git/duely-batch-20261127/kl09/review-probe.mjs` with `rp1`–`rp3-<host>.stdout/.stderr` and the
`rp2`/`rp3-<host>-summary.txt` probe lines. `rp1` is kept: it failed to compile (implicit `any` in the probe
spec) and measured nothing. `record-implementation.mjs record review2` then re-bound this text with the
probe included: `kl09-implementation-record-review2.json` and its verification hold 11 sources, 35
artifacts and 31 observations with 0 mismatches. The earlier `-review` pass is kept with the text as it
stood before this count correction.

<a id="kl09-r1"></a>
##### KL09-R1 repair — 2026-11-27, accepted

- **Authorization:** the review disposition question was answered with "Repair first (KL09-R1)", which also
  authorizes recording the repaired state and the earlier acceptance together. No other task starts here.
- **Status:** COMPLETE and **ACCEPTED**; the four review findings are repaired, each with a guard that fails
  without its fix.

**The four repairs.**

1. **All-day events carry no zone.** `collisionData()` sends `timezone: floating || allDay ? undefined :
   timezone`, and `getCollisions` ignores a zone a caller still supplies when `allDay` is set, so the
   collision stays a DATE label and its EXDATE is the excluded day, not the day before.
2. **A COUNT break stops one window.** `collectHoliday` breaks out of its own candidate window and returns
   nothing; `exclusionCollisions` breaks out of one exclusion's day span. Neither ends the surrounding scan,
   because a later window reaches back over earlier candidate days.
3. **A folded line keeps its continuations.** When the rewrite is unchanged, `restoreWallClock` re-emits the
   original first segment plus every later segment with its leading space restored.
4. **The day distance is zero-based.** `daysBetween` returns the plain wall-day distance and
   `DailyRecurrencePattern` compares `diff / interval + 1 > count`, so a non-unit interval selects the real
   occurrence days instead of the days between them.

**Measured** (same retained image and read-only workspace; `gate-run.mjs` phase `i6`, thirteen gates):
`tsc` 0/0/0/0, `eslint` 0 errors/7 warnings with the same identities, both builds 0, focused (4 files)
**98/98** and full suite (22 files) **308/308** on UTC, Europe/Berlin and America/Los_Angeles. The five added
guards are the detector's all-day-with-zone, non-unit-interval, count-window and exclusion-order tests plus
the service's all-day DATE-label and folded-continuation guards.

**Negative control.** `negative-control.mjs` phase `nc2` restores the four pre-repair behaviours in the
*disposable* tree only and runs the focused specs: **6 tests fail**, exactly the six new guards (all-day DATE
label in detector and service, folded continuation, non-unit interval, count window, exclusion order). `nc1`
is kept: it reverted the return type too loosely and failed to compile, so it measured nothing.

**Evidence.** `.git/duely-batch-20261127/kl09/` with the `i6-*` gate artifacts, `negative-control.mjs` and
`nc1`/`nc2`, bound by `record-implementation.mjs record r1` into
`kl09-implementation-record-r1.json` and its verification.

**Commit:** the checkpoint authorized by "Please commit the KL09/KL09-R1 change set" is the one described
in [KL09](#kl09): the 30-file snapshot, verified as phase `c1`, no push.
`record-implementation.mjs record commit` then binds the committed register text to the `c1` artifacts as
`kl09-implementation-record-commit.json` and its verification.

<a id="kl10"></a>
#### KL10 — Implement approved UNTIL, all-day and horizon behavior
- **Status:** IMPLEMENTED, measured and **ACCEPTED 2026-11-27**; the measurement is
  [below](#kl10-measured), and the acceptance covers the two client files and this register text it gated.
  Its shared clause — the collision/EXDATE **day** boundary — is implemented, measured and accepted with
  [KL09](#kl09). **Owner:** coordinator. **Needs:** corresponding KL08 choices; KL09 where shared
  boundaries require it, satisfied. D5/D15, D6, D13, D14, D3/D16 and the horizon notice are implemented and
  accepted under KL10-B1/B2; the exit list, including UNTIL/all-day serialization, is now guarded.
- **Sources:** unresolved (a.4) semantics, (h.3), (m); recurrence forms/validators/wall-clock/export boundaries.
- **Decision gate:** Confirm any missing behavior or persisted-value migration decision before changing it.
- **Scope:** Implement selected UI semantics and RFC serialization consistently; preserve hydration/wall clocks. Explain finite-horizon limits in UI/exports; no silent truncation or widening.
- **Exit/evidence:** Final-day timed events, RFC-exclusive all-day DTEND, COUNT/UNTIL/NEVER, leap years, DST, reopening, old values and approved exclusion horizon guarded.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or missing behavior/migration choices; explain the needed response.
- **Commit:** authorized by "Please accept the KL10 implementation and commit the two client files plus the
  register update". Scope: `appointments.service.ts`, `appointments.service.spec.ts` and this register — the
  `f2`-measured client tree plus the acceptance text, verified as one snapshot in phase `c1` before the
  commit was made. No push and no successor; the resulting hash belongs to the next documentation update,
  as earlier checkpoints did.

<a id="kl10-measured"></a>
##### KL10 measured result — 2026-11-27

KL10's exit list is now discharged against the shipped tree. Most of the behaviour was implemented and
accepted under KL10-B1/B2 and the last shared clause under [KL09](#kl09); this pass audited the eight exit
items, added the six guards that were missing and repaired the one serialization defect the audit surfaced.

**The repair.** An all-day series has a DATE `DTSTART`, and RFC 5545 §3.3.10 requires `UNTIL` to carry the
same value type, but generator 11 wrote the plan's inclusive day label as a midnight DATE-TIME:
`UNTIL=20320229T000000Z` for a named series and `UNTIL=20320229T000000` for a floating one — the second
spelling is what the first gate pass measured, `f1` failing on exactly that guard, and its artifacts are
kept. `dateValuedUntil()` drops that midnight on the `RRULE` line of an all-day event only, before the zone
branches so a floating all-day series is included too. The last included day is unchanged and the value
type now matches `DTSTART`; no model, persisted value or recurrence semantic changed.

**Exit mapping.**

| Exit item | Guard |
| --- | --- |
| Final-day timed events | `exports an inclusive final day as a 23:59:59 wall cutoff (D5/D15)`, `exports the same inclusive final day as a real UTC instant for a named event`, plus export-plan's four D5/D15 cases |
| RFC-exclusive all-day DTEND | `preserves supplied exclusive all-day boundaries without a time or timezone suffix`, the Creator's all-day download, export-plan's `passes an all-day cutoff as a DATE label, never shifted (D6)` |
| COUNT/UNTIL/NEVER | export-plan's count and final-day blocks plus D14's `FINITE_END_REQUIRED`, the service's per-frequency COUNT guard |
| Leap years | **new** `keeps a leap-day final day as the end of that day in the event zone`, `does not invent a February day for a yearly series seeded on 2032-02-29` |
| DST | **new** `keeps a final day that is a DST fold as the end of that day`, `keeps the wall digits of a start inside the spring-forward gap`; existing `keeps duration through the real start-date listener across the DST weekend` |
| Reopening | recurring-settings `hydrates the saved UNTIL calendar day on first reveal and reopening`, `keeps a picker-selected UNTIL day on reopening and exports it through the public flow`; advanced-settings `offers the stored alias and selects it instead of a blank control` |
| Old values | export-plan's `treats the legacy floating sentinel like the floating flag`; the service's `should return a valid iCal string` (2017 stored appointments through the public path) |
| Approved exclusion horizon | export-plan's D14 block and measured ceiling block; occurrence-plan's horizon cases |

**Measured** (retained image, read-only workspace, `gate-run.mjs` phase `f2`, thirteen gates): `tsc`
0/0/0/0, eslint 0 errors/7 unchanged warnings, both builds 0, focused (4 files) **104/104** and full suite
(22 files) **314/314** on UTC, Europe/Berlin and America/Los_Angeles. The probe (`probe.mjs` phase `p2`)
returns `UNTIL=20320229` for the all-day final day on all three hosts; phase `p1`, taken before the repair,
returned `20320229T000000Z` on all three.

**Negative control.** `negative-control.mjs` phase `nc1` restores the pre-repair line in the *disposable*
tree only: exactly the two DATE-UNTIL guards fail, nothing else.

**Evidence.** `.git/duely-batch-20261127/kl10/` holds `probe.mjs` with `p1`/`p2` and their three-host
summaries, `gate-run.mjs` phases `f1` (kept failure) and `f2`, `negative-control.mjs` with `nc1`, and
`record.mjs`'s `kl10-record.json` with its verification. The record's own first refusal is kept as
`record-refusal-1.stdout`: two probe phrase checks were written with the quote in front of the value
instead of behind it, so they failed on all three hosts; the record rejected them rather than sealing a
claim it had not checked, and only those expectations were corrected — no measurement changed.

**Commit:** the acceptance on 2026-11-27 authorized exactly the two client files and this register text.
`commit-verify.mjs` phase `c1` re-ran the thirteen gates from the tree archived out of the commit's own
object, and `record-commit.mjs` binds those artifacts, this final text and the commit head as
`kl10-record-commit.json` with its verification. `kl10-record.json` was sealed before the acceptance text
existed, so `record.mjs verify` reports that one register-hash drift by design — the same documented drift
[KL09's gate record](#kl09-kl10-gate) carries — and `record-commit.mjs` is the pass that binds the final
text. No push.

<a id="kl11-a1"></a>
#### KL11-A1 — Consumer, finite-range and named-zone encoding assessment
- **Status:** assessment ACCEPTED; explicit direction recorded; production encoding BLOCKED, the
  transition source since selected by the follow-up study below. **Owner:** coordinator. Completed and
  accepted 2026-11-26.
- **Result acceptance:** "I accept both results and approve KL09-B2." Acceptance retains the stated
  parser/consumer limits and blocked encoding/source; it does not authorize a named-zone follow-up.
- **Authorization:** "Please work on KL09-B1 and KL11-A1 in parallel." This is a decision/probe task, not
  production export integration. It changes only this register; isolated tooling/evidence lives under
  `.git/duely-batch-20261126/parallel-b1-a1/`. Production dependencies and their lockfile are unchanged.
- **Explicit user choices:** `Standards parser only`; `Self-contained finite export (Recommended)`;
  then `Retain named-zone direction`. The selected option explicitly keeps encoding and timezone source
  blocked until remaining parser/correction coverage is resolved. The recommended UTC alternative was
  **not** selected. No new encoding, backend, VTIMEZONE source, consumer risk waiver or successor follows.
- **Range:** preserve KL08 D14's complete finite UNTIL/COUNT request requirement, including all qualifying
  endpoints. Neither 2080 nor the editable +100-year UI suggestion is a cap or coverage guarantee. No
  arbitrary numeric budget or truncation is selected. Infinite named-zone self-containment and future
  legal changes remain unguaranteed; no NEVER behavior was changed by this assessment.

**Isolated parser evidence, not universal RFC or application conformance**
The retained generator 11.1.3 (MIT) was exercised with isolated `ical.js` 2.2.1 (MPL-2.0), pinned with
registry integrity and scripts disabled. Provisioning occurred in Docker; all consumption probes then
ran with networking disabled. This tooling is not a new application dependency. Literal finite Berlin
VTIMEZONE observances are fixture data, not a selected production source. All candidate calendars are
retained, including failed diagnostics and unadapted generator output.

`parser-r3-comparison.json` passes the six required positive cases and deliberate uncorrected-COUNT
negative control in each of three hosts, plus host-result invariance. There are **14 observations per
host**, including four mismatches; a green runner does not mean every candidate passed. Complete start/
end lists, DATE versus wall labels, UTC DTSTAMP and relative DISPLAY alarm triggers are examined. No
Apple Calendar, Google Calendar, Outlook, alarm delivery or interactive recurrence edit was tested.

| Candidate | Observed result and boundary |
| --- | --- |
| Compact named RRULE + shifted RDATE | Reducing native COUNT to 2 did not yield the three chosen starts: this parser retained the nonexistent generated time. Unchanged COUNT + RDATE also fails the negative control. A valid every-other-day skeleton + added RDATE passes, but is not a general correction algorithm. |
| Named COUNT=1 + UTC RDATE | Three finite gap-fixture starts/endpoints pass with fixture VTIMEZONE; mixed UTC RDATE matching alone does not establish all endpoint or recurrence-edit behavior. |
| Named recurring DTEND across a fold | The later endpoint becomes 03:30 local (three elapsed hours) instead of the chosen second 02:30 (two hours). Native parser expansion does not satisfy D12 in this fixture. |
| Named master + detached UTC endpoints | Parser matching succeeds, but UTC RECURRENCE-ID with local DTSTART violates RFC 5545 §3.8.4.4. A separately preserved trusted fixture adapter emits local TZID RECURRENCE-ID with UTC DTSTART/DTEND and passes. This per-property adapter is not supplied by the tested generator API and is not production code. |
| Full finite UTC COUNT=1 + unique UTC RDATE | Gap/fold elapsed endpoints and a unique EXDATE pass without VTIMEZONE. Series UID and relative alarm trigger remain; the exported set is not a named-zone editing rule. This comparison alternative was not selected. |
| Independent UTC VEVENTs | Explicit starts/ends pass; alarms are copied per event. Grouped recurrence identity/editing changes and payload growth make this a materially different product policy, also not selected. |
| Floating and all-day | Zone-free wall labels and exclusive VALUE=DATE boundaries/exclusions pass. The report's UTC-shaped comparison strings for these two cases are labels, **not** actual instants. |

The duplicated-RDATE/EXDATE diagnostic leaves one excluded duplicate in this parser. A distinct
unique-RDATE/EXDATE guard passes; observed output was never normalized to hide the mismatch. Future
writers must own uniqueness and nominal-to-export identity before emission, not rely on parser repair.
This does not select how two nominal starts sharing an instant should be merged or excluded.

**Normative and serializer findings**
- Archived RFC 5545 §3.3.10 requires nonexistent generated local times to be ignored without consuming
  native COUNT. KL08's shifted starts consuming app COUNT therefore need an owned correction mapping;
  a parser that retains the gap is not an authoritative oracle for that RFC rule.
- §3.8.5.3 requires the same exact DTEND-derived duration across instances; the fold mismatch above is
  a consumer implementation limit, not evidence that the chosen duration is unrepresentable in ICS.
  §3.8.5.2/§3.8.5.3 give EXDATE precedence and ignore duplicate instances. §3.8.4.4 requires the local
  form of RECURRENCE-ID when the original DTSTART is local, even if exception endpoints use UTC.
- §3.2.19/§3.6.5 require a corresponding VTIMEZONE for each used TZID and valid information for all
  recurrence instances. Recognizing an IANA name without payload rules is not self-containment.
- Setting the generator's calendar default zone name in the first fixture removed the required Z from
  DTSTAMP and from unzoned detached fields. A generator callback with calendar `name: null` retained
  UTC metadata/exception endpoints while event-level TZID triggered the fixture VTIMEZONE. This is a
  tested candidate configuration, not a production fix. RFC §3.8.7.2 still requires UTC DTSTAMP.
- The first VTIMEZONE fixture combined observance DTSTART and RDATE; this parser omitted that DTSTART.
  Splitting finite observances made the fixture's offsets correct. The first failed report and the
  intermediate r2 report remain preserved; r3 adds the local RECURRENCE-ID normative distinction.
  Parser acceptance is not a full standards-validator result. Millisecond ICS precision, PERIOD RDATE,
  every alarm variant, monthly/yearly selectors and complete production correction sets remain untested.

**Payload, identity, source and maintenance trade-offs**
`payload-report.json` validates complete literal UTC stress lists, not named-zone expansion or a
product horizon. At 100/1,000/36,525 starts, finite-series payloads are **2,122 / 18,043 / 646,451 bytes**;
independent-event payloads are **24,383 / 243,983 / 8,974,133 bytes**. At the largest size gzip is
103,710 versus 328,915 bytes. These are fixture measurements, not consumer size limits. The independent
parser path took about 164 seconds because ICAL.Event's default constructor scans sibling events for
exceptions on every event; this harness cost must not be presented as application/export performance.

Compact named output can reduce repeated starts but adds correction/count/EXDATE ownership. Full
finite named starts remain O(occurrences), need complete VTIMEZONE plus exact endpoint exceptions,
and must retain stable nominal RECURRENCE-ID and series identity. Trusted raw recurring strings and
per-property adapters require syntax ownership, escaping and independent consumption guards; untrusted
model fields must not become raw ICS. No imported parser patch, raw-input relaxation or dependency
replacement is justified by these probes alone.

A production transition source remains unselected. Existing @date-fns/tz `tzScan` samples month/day/
hour offsets; it does not establish complete finite transition data or exact historical-second
boundaries. B1 therefore accepts explicit source-bound offset tables instead. A pinned database-backed
source would need full requested-zone/range and endpoint coverage, provenance, license/distribution
review, rule-update ownership and finite VTIMEZONE serialization/consumption tests before selection.
Handwritten fixture rules or consumer timezone lookup are not accepted substitutes. No trimmed
country/zone dataset, provider license assumption or claim about future legislation is introduced.

**Outcome and next gate**
Retain named-zone self-contained finite export as the explicit direction. Keep production encoding
and VTIMEZONE source blocked; existing export behavior is unchanged. Recommendation: after separate
result acceptance, approve a bounded named-zone follow-up covering complete rule sourcing, owned
COUNT/gap corrections, local recurrence identity and UTC endpoint formatting. Pair its eventual
integration with the separately approved complete occurrence plan and preflight; do not automatically
start KL09-B2, KL10 or parent KL11. Commit/push requires separate authorization.

#### KL11-A1 source study — measured transition source comparison (2026-11-27)
- **Status:** study MEASURED and **ACCEPTED 2026-11-27**; transition source **SELECTED: runtime ICU**.
  **Owner:** coordinator.
- **Authorization:** "Please proceed with KL11-A1." -> (already closed) -> asked which follow-up to open;
  user selected "Bounded source study (Recommended)". Scope: compare the candidate transition sources
  and the encoding, then stop for the user's source selection before production code.
- **No product change:** no production code, export path, dependency or lockfile was touched; the study
  changes only this register. moment-timezone is read from the retained image as a measurement source and
  stays undeclared. Evidence: `.git/duely-batch-20261127/kl11-a1-src/` (instruments `sources.mjs`,
  `construct.mjs`; failed phases and their corrections preserved).

**Two sources agree on every transition in the horizon (instrument 1)**
Six zones (Berlin, New York, Lord Howe, Chatham, Kolkata, Santiago) over 1970-2080: 1,047 transitions
(200 / 220 / 198 / 211 / 0 / 218), and moment-timezone's packed IANA data against the runtime ICU
database agree on the instant and both offsets for **all** of them, identically in all three hosts
(`s3-<host>-report.json`). Kolkata has no transition, which is the correct result, not a gap. Two
earlier phases were refused by their own bookkeeping and are kept: `s1` paired the wrong packed index
(`offsets[i]`/`offsets[i+1]`), `s2` kept the stored sign (minutes west of UTC) against ICU's minutes
east. Their rows already showed the instants agreed, so neither changed the conclusion.

**Encoding is source-independent (instrument 2)**
A finite table (the offset in force at the window start plus every later change, one finite observance
per change, no RDATE, no RRULE, no TZNAME) written as VTIMEZONE produces **byte-identical text from
either source** for 6 zones x 3 spans (whole horizon, one year, one series week) in all three hosts,
and the implied tables are equal too. The choice of source therefore cannot change the export body;
it only decides provenance, coverage, refresh ownership and cost.

The ICU-derived encoding was emitted through generator 11.1.3 and read back with the retained ical.js
2.2.1: four zone-span cases (Berlin, Lord Howe, Chatham, Santiago) and a daily series crossing the
spring change reproduce every intended instant in all three hosts (`c7-<host>-report.json`). Two
controls fire: deleting the change inside the span moves the last occurrence an hour late, and omitting
the VTIMEZONE leaves `DTSTART;TZID` unresolvable so the parser returns different instants.

**A fold cannot be carried as a local wall time (measured, unresolved by design)**
Four findings, one per zone, show that an instant inside a fall-back fold is written as a wall time that
the parser resolves to the other side: Berlin `2032-10-31T00:59Z` (02:59 local) reads back as `01:59Z`,
Lord Howe `14:59Z` as `15:29Z` (30-minute fold), Chatham `13:59Z` as `14:59Z`, Santiago `02:59Z` as
`03:59Z`. This is inherent to local-time encoding, not a defect of the table. A production writer must
detect a fold-ambiguous occurrence and carry that instance in UTC (or an explicit offset), and must not
rely on the wall time plus VTIMEZONE to distinguish the two passes. 8 ambiguous instants were excluded
from the round trips for exactly this reason.

**Payload and cost**
| Span | Observances | VTIMEZONE bytes |
| --- | --- | --- |
| 1970-2080, DST zones | 198-220 | 18,563-20,606 |
| 1970-2080, Kolkata | 0 | 142 |
| one year | 2 | 329-335 |
| one series week | 0-1 | 145-236 |
| moment-timezone package | - | 728,880 packed data, 2,884,063 unpacked |

A table for the whole horizon costs about 94 bytes per observance, so a materialized 1970-2080 table
for all 419 offered names would be roughly 6.9 MB (extrapolated from the six measured zones). Per-export
derivation avoids that entirely: 109-114 ms for the whole 1970-2080 span, about 1 ms for a year and
0.04 ms for a week, on one zone in this image.

**Coverage, provenance and refresh**
419 names are offered (418 ICU canonical plus `UTC`); the packed data holds 597 names and is missing
**none** of the offered ones. ICU canonicalization is not a normalization the export may rely on - it
keeps `Asia/Calcutta` and `Europe/Kiev` and maps `America/Argentina/Buenos_Aires` to
`America/Buenos_Aires` - so a source that lacks a name cannot be repaired by canonicalizing first.
moment-timezone 0.6.6 (MIT, data 2026f) reaches the tree only as a transitive dependency of
ical-generator 11.1.3 and date-holidays-parser 3.7.0, deduped and undeclared; the runtime ICU reports
tz `2026e`. The two version labels differ while all 1,047 measured transitions agree, so this study does
not rank the datasets - it only shows that these two agree over this span.

**Selection and what it leaves open (2026-11-27)**
The transition source is the shipped `Intl` database, not a new dependency: the table is derived per
export over the span the series actually occupies, so nothing is materialized and the data version
follows the Electron/Node build the app already ships. The packed database is not promoted; its TZNAME
abbreviations are given up (optional under §3.6.5) and its 0.73 MB stay out of the build. The choice
cannot change the export body - the payload was measured byte-identical from either source - so this
settles provenance, coverage and refresh ownership, nothing else. Declaring the packed database instead
would have bought abbreviations at the price of licence/version/update ownership; deriving from ICU
keeps the app's accepted names and its own wall-clock values as the single reference.

At the study's acceptance parent KL11 stayed PROPOSED with production encoding unwritten; the study
touched no export code, dependency or lockfile. The batch approved afterwards is recorded below.

<a id="kl11-impl"></a>
#### KL11 implementation — span-scoped ICU VTIMEZONE, published and guarded (2026-11-27)
- **Status:** ACCEPTED 2026-11-27 and committed as `911711b` (5 files, snapshot-verified as phase `c2`).
  **Owner:** coordinator.
- **Authorization:** the message "I" carried only the selection "approve KL11", so it was not read as an
  instruction; the batch scope was asked for and the user selected **"Full KL11 in one batch"**.
- **Acceptance:** 2026-11-27 — "I accept this encoding. Please commit this change set." It accepts the
  encoding above, not the correction items, which stay open.
- **Product change:** `client/app/creator/zone-table.ts` (new, pure) derives one finite table per used TZID;
  `AppointmentsService.initializeCalendar(tables?)` installs the generator callback and `getICalString`
  builds the tables from the plan it is about to serialize. Two specs cover it (`zone-table.spec.ts` and
  four service-level guards in `appointments.service.spec.ts`). No dependency, no lockfile entry and no
  change to floating, all-day or alarm output.
- **Evidence:** `.git/duely-batch-20261127/kl11/` (multi-zone emission probe) and
  `.git/duely-batch-20261127/kl11-prod/` (gate runs `c1` and `c2`, payload measurement `p3`, and both failed
  measurement attempts kept).

**What the export now publishes**
Every named event keeps `DTSTART;TZID=<zone>`, and the calendar now carries a `VTIMEZONE` for each distinct
zone it names, before the events (probe `r1`: one callback per distinct zone, two blocks, both before the
first `VEVENT`, `DTSTAMP` still `...Z`). A table is an anchor observance at the window start plus one
observance per measured change: `DTSTART` read at the offset in force *before* the change,
`TZOFFSETFROM`/`TZOFFSETTO` filled, an increase labelled `DAYLIGHT` and a decrease `STANDARD`, no `RRULE`,
no `RDATE` and no `TZNAME`. The window is the union of the zone's events' reach — start, end, the COUNT
upper bound the export plan already uses and an inclusive UNTIL day — rounded out to day boundaries plus
two days. Changes come from the runtime ICU database (`longOffset`), sampled every 24 hours and bisected to
the whole second, so a table states what was measured and nothing more. The generator is installed as
`timezone: {name: null, generator}`: `name` stays null, so `DTSTAMP` and `UNTIL` keep the UTC form KL10 and
KL11-A1 established, and `X-WR-TIMEZONE` remains the selected-zone hint.

**The published table is also the resolver**
`zone-table.ts` hands the same segments to `zoneRules` and to the text, so the offsets that read a written
value are the offsets the consumer will read. For every named timed event, `resolveNamed` on the written
start and end digits must land inside the window and on the instant `instantOfWall` produces; a mismatch
or an uncovered instant throws `OUTSIDE_COVERAGE` and `getICalString` refuses the export instead of
emitting a calendar it cannot certify. That closes the fold rule as a **proof** rather than a rewrite:
RFC 5545 §3.3.5 takes the first occurrence of a repeated hour and the offset before a gap, and
`instantOfWall` already does both, so the digits the export writes mean the instant the model stores, the
alarm fires at and the collision day was computed from. A consumer that does not apply §3.3.5 still reads
the other pass of a fold; that is the residual risk the study measured, and it is not repaired by dropping
the TZID from a series or by rewriting a one-off whose RFC reading is already correct.

**What the study left open, and where it stands**
| Item | State after this batch |
| --- | --- |
| Span-scoped table and its anchor | Implemented; the window follows the series, not a fixed horizon |
| Owned fold rule | Closed by proof (see above); a non-conforming consumer remains the residual risk |
| Owned COUNT/gap corrections | **Closed 2026-11-27** by [the corrections record](#kl11-corrections). The decidable case — a start the zone never shows — is now reported as `NONEXISTENT_START`; the later-instance case stays consumer-owned, priced and documented, and no emitted byte changed |
| Local `RECURRENCE-ID` | **No code path.** The writer emits no detached exception (no `recurrenceId` anywhere in `client/app`), so §3.8.4.4 has nothing to carry; it becomes live only if exceptions are added |
| UTC endpoint formatting | `DTSTAMP`, `UNTIL` and absolute `TRIGGER` stay UTC; `DTSTART`/`DTEND` stay local by design and now resolve through the published table |

**Measured through the shipped module (image, revision `p3`)**
| Case | Observances | VTIMEZONE bytes | Derivation |
| --- | --- | --- | --- |
| one-off event, Berlin | 1 | 143 | 1.2 ms |
| one year, Berlin | 3 | 329 | 1.4 ms |
| 48-year export (UNTIL 2080), Berlin | 99 | 9,257 | 29 ms |
| daily COUNT 5000, Berlin | 28 | 2,654 | 8.5 ms |
| two zones in one export | 1 + 3 | 143 + 332 | 1.4 ms |
| Kolkata over the same 48 years | 1 | 142 | 24 ms |

The module's own `zoneTable`/`exportTables` were bundled with the image's esbuild, so these are production
numbers rather than a re-implementation. Per observance the cost stays at the study's ~94 bytes; a zone
without a transition pays 142 bytes however long the span is.

**Gates (phases `c1` and `c2`, all in the retained image)**
13/13 exit 0 in both runs: four TypeScript projects, lint (`7 problems (0 errors, 7 warnings)`, unchanged),
both builds, and focused 118/118 (5 files) plus suite **328/328 (23 files)** under UTC, Europe/Berlin and
America/Los_Angeles. Run `c2` measured the staged snapshot that became the commit, so the gated tree is the
committed tree. The previously shipped state was 314/314 on 22 files.

**Outcome and next gate**
Accepted on 2026-11-27 ("I accept this encoding. Please commit this change set.") and committed as
`911711b` together with this text, under the commit contract. The remaining KL11 items are corrections
against a code path that does not exist yet (detached exceptions, series splitting) and each needs its own
approval; they were then taken up as [the corrections record](#kl11-corrections). Next gate:
[KL13](#kl13)'s security-only assessment, which does not depend on this work.

<a id="kl11-corrections"></a>
#### KL11 corrections — the gap boundary, measured and reported (2026-11-27)

- **Status:** APPLIED 2026-11-27 in the same change set that carries this record; phase `p6` is 13/13.
  Item 1 is reported where it is decidable and documented where it is not; item 2 stays dormant by
  construction. KL11 is DONE. **Owner:** coordinator.
- **Authorization:** 2026-11-27 — "As well I approve that you work on KL11 second and commit your
  results."
- **Change:** one notice code and nothing else. `export-plan.ts` now asks whether the chosen start wall
  time occurs in the chosen zone; when a spring-forward change deletes it, the plan reports
  `NONEXISTENT_START` with the zone as detail, in both locales, and the creator's export-notices card shows
  it. No emitted value changed: DTSTART, RRULE, COUNT, UNTIL, EXDATE and VTIMEZONE are byte-identical for
  every calendar that has no deleted start.

**What was measured first**

Probe `probe-gap.mjs`, offline in the retained image, exporting through the shipped service with stub
collaborators and judging existence with `Intl` alone — not with the app's own helpers.

| Case | Emitted | The zone at that wall time |
| --- | --- | --- |
| 28 March 02:30 Berlin, COUNT 3 (gap is the second instance) | `DTSTART;TZID=Europe/Berlin:20260328T023000`, `RRULE:FREQ=DAILY;COUNT=3;INTERVAL=1`, VTIMEZONE with observances at 26 March 01:00 and 29 March 02:00 | 28th and 30th exist; the 29th does not — its value resolves to 01:30Z, which the zone reads as 03:30 |
| 29 March 02:30 Berlin, COUNT 2 (the start itself is in the gap) | `DTSTART;TZID=Europe/Berlin:20260329T023000`, `COUNT=2` | the digits name a wall time the zone never shows |
| 28 March 09:00 Berlin, COUNT 3 (control) | unchanged shape | all three exist |

**Item 1 — an instance inside a gap**

The start is decidable, so it is reported. RFC 5545 §3.3.5 defines a deleted local time as the offset
before the gap, which is what `instantOfWall` already does and what a consumer does with the written
digits: the instant survives, the clock reading does not. That is a notice rather than a block, because
nothing in the file is invalid — but until this change the user was told nothing.

A *later* instance in the gap is a different question, and it is not decidable from the file. §3.3.10 says
such an instance MUST be ignored and MUST NOT be counted, and the two readings of "not counted" disagree:
reading A ends the series one occurrence early, reading B keeps expanding until `COUNT` valid occurrences
exist. One VEVENT cannot tell a consumer which reading to use, and the representations that would settle it
are not legal — RFC 5545 allows one `RRULE` per VEVENT (multiple `RRULE` was removed after 2445), and a
second VEVENT with the same UID and no `RECURRENCE-ID` is undefined. The candidates therefore were:

| Candidate | What it would emit | Verdict |
| --- | --- | --- |
| Compensated COUNT (raise COUNT by the deleted instances inside the set) | `COUNT=4` for the case above | Not applied: it moves the series' end under reading A and over-delivers under reading B, it needs the nominal set materialized per event, and it changes emitted bytes — its own approval and its own evidence |
| Expand to one VEVENT per occurrence | N events, no `RRULE` | Rejected: loses the series and multiplies the payload |
| Split the series into several VEVENTs | not expressible under one UID | Not a candidate |
| Keep `COUNT` unchanged, report the decidable case, document the rest | the table above plus one notice | **Applied** |

**Item 2 — local `RECURRENCE-ID` stays dormant.** Nothing in `client/app` writes a detached exception, so
§3.8.4.4 has nothing to carry. It becomes live only if a feature adds exceptions.

**Guards.** Eight plan specs, on three hosts: the deleted start is reported with its zone and appointment
index; the same wall time one day earlier and one day later is quiet; the repeated hour of the fall-back
day is quiet (it exists twice and §3.3.5 takes the first); a normal start, a floating appointment and an
all-day appointment are quiet; and a second zone reports on its own change day (`America/New_York`,
2026-03-08).

**Gates — phase `p6`, in `duely-kl05-packager:20261127` with `--network none --pull never`**

| Gate | Result |
| --- | --- |
| four `tsc -p … --noEmit` projects | exit 0 |
| `eslint .` | exit 0, `7 problems (0 errors, 7 warnings)` — the accepted baseline |
| `build.mjs --mode development` / `--mode production` | exit 0 / exit 0 |
| focused five specs, UTC / Berlin / Los Angeles | 118/118, 118/118, 118/118 |
| plan spec, UTC / Berlin / Los Angeles (phase `p5`) | 41/41, 41/41, 41/41 |
| full suite, UTC / Berlin / Los Angeles | **336/336** (23 files) each — the eight new guards included |

**Residual risk.** A consumer that reads §3.3.10 the other way still resolves the case-and-a-half above
differently from the app; that is the documented boundary, not a defect this record hides. The notice
covers the start only.

**Revisit trigger:** a consumer report of a series ending early, an imported calendar that must round-trip
a gap case, or a feature that introduces detached exceptions — the first two select the compensated-COUNT
candidate, the third activates item 2.

**Evidence.** `.git/duely-batch-20261127/kl11-gap/` — `probe-gap.mjs` and `probe-gap.out.txt` (the three
cases, the emitted calendars and the independent existence answers), `gate-run-kl11.mjs` with the `p4`,
`p5` and `p6` logs, summaries and run records.

<a id="kl11"></a>
#### KL11 — Decide and implement named-zone export self-containment
- **Status:** DONE 2026-11-27. The encoding was accepted and committed as `911711b` ([record](#kl11-impl));
  both correction items landed the same day ([record](#kl11-corrections)) without changing an emitted byte.
  **Owner:** coordinator. **Needs:** applicable KL08–KL10 contracts.
- **Sources:** (i.12.2); appointments.service.ts and timezone/download guards.
- **Decision gate:** Compare VTIMEZONE, an approved alternative export policy, or documented consumer dependency. Ask which payloads/consumers and range/horizon matter; assess maintenance, licences and payload before selecting generator dependencies.
- **Scope:** Implement only the selected self-containment/export policy. Do not substitute a UTC recurring rule that changes local recurrence across DST; explicitly record unguaranteed infinite-range behavior.
- **Exit/evidence:** Parsed/imported calendars resolve intended occurrences, offsets, DST and EXDATE within scope; floating/all-day remain correct. Deferred consumer/range limits are precise.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or payload/consumer/horizon decisions; explain the needed response.
- **Commit:** After approval and acceptance, commit export changes/interoperability tests or explicit deferral under the commit contract.

<a id="kl12"></a>
#### KL12 — Replace dual form/model binding with explicit synchronization
- **Status:** DONE 2026-11-27 and committed with this record ([record](#kl12-impl)); the gated tree is
  the committed tree (phase `p5`, 13/13). **Owner:** coordinator. **Needs:** KL06, relevant KL07
  coverage and settled date contracts — satisfied.
- **Sources:** (a.9); creator-family forms and wall-clock helpers.
- **Decision gate:** Present scoped reactive-form source-of-truth/projection alternatives; ask about validation ownership or broader signals. No automatic signals/DI/zoneless migration.
- **Scope:** Replace load-bearing dual binding with explicit model updates, validation, subscriptions/lifecycle cleanup and current-version notifications. Recheck old OnPush assumptions against current ChangeDetectionStrategy.Eager usage. Avoid repeated dirtying from view-checked hooks.
- **Exit/evidence:** All groups, programmatic dates, collapsed/reopened views, alarms, recurrence and actual model/form/export values stay synchronized under regression coverage.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or state/validation architecture decisions; explain the needed response.
- **Commit:** After approval and acceptance, commit synchronization refactor and model/form/export guards under the commit contract.

<a id="kl44"></a>
#### KL44 — Make the published VTIMEZONE describe every instance the export can generate (ACCEPTED 2026-12-04)
- **Status:** ACCEPTED 2026-12-04, the gate answer *"Cap at 2080 and cover it"* taken the same day;
  implemented and committed as `f25af07` with documentation `aab515a` (no separate push commit); see the
  [delivery record](#kl44-impl). **Owner:** coordinator. **Needs:** [KL11](#kl11-impl)'s measured table
  and [KL10](#kl10)'s UNTIL/all-day/horizon contracts, both in the tree. Opened by the user's question
  about RFC 5545 §3.2.19.
- **Sources:** (i.12.2) and [KL11](#kl11-impl)'s span-scoped window; `client/app/creator/export-plan.ts`,
  `zone-table.ts`, `appointments.service.ts` and both locales.
- **Decision gate:** What a series with no end should produce — a refusal, an unbounded rule its table
  cannot follow, or a stated cutoff the table covers. Ask what a consumer must be able to resolve, and
  whether an announced cutoff may replace an unbounded rule.
- **Scope:** Only the selected policy: the `UNTIL` the file carries, the table that reaches it, the notice
  that announces it and the guards that keep bounded series unchanged. No new generator, no bundled
  timezone database, no change to D1/D5/D15 semantics, and no relaxation of D14's refusal for the case
  that needs computed corrections.
- **Exit/evidence:** Every emitted series is finite and its published table resolves every instance;
  bounded series and one-offs emit what they emitted before; a blocked plan carries no horizon promise;
  documents updated.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for the horizon or refusal choices;
  explain the needed response.
- **Commit:** After approval, commit the export change, its tests and the evidence under the commit
  contract; no push.

<a id="kl44-impl"></a>
#### KL44 — A series with no end is published through 2080, and the table covers it (ACCEPTED 2026-12-04)

- **Gate, answered 2026-12-04:** *"Cap at 2080 and cover it"* — publish `UNTIL` 2080-12-31 for a series
  with no end, let the measured table reach that instant, and say so in the creator. **Owner:**
  coordinator. **Commit:** `f25af07` (5 files, 117 insertions, 11 deletions, no push).

**What was wrong, measured before any edit**

| Case | Window | Observances | Starts sampled | Mismatches | First disagreement |
| --- | --- | --- | --- | --- | --- |
| Weekly `Europe/Berlin`, no end | 29 Nov – 4 Dec 2026 | 1 | 60 | **31** | 2027-03-30: table 08:00Z, ICU 07:00Z (+3600 s) |
| Weekly `America/Santiago`, no end | 29 Nov – 4 Dec 2026 | 1 | 60 | **22** | 2027-04-06: table 12:00Z, ICU 13:00Z (−3600 s) |
| Weekly Berlin, `UNTIL` 2027-12-31 | to 3 Jan 2028 | 3 | 60 | 0 | — |
| One-off, July 2026 | 13–18 Jul 2026 | 1 | 1 | 0 | — |

Each start was resolved twice: through the emitted table, read the way §3.6.5 says, and through ICU,
searching for the earliest instant whose zoned clock equals the written digits (§3.3.5). `seriesEnd()`
returns the event's own end when the series has neither `COUNT` nor `UNTIL`, so the window closed days
after the first occurrence while the `RRULE` kept generating — the file contradicted itself from the
first daylight-saving change, not from some future year.

**The policy, and why it is not the silent fallback D14 forbids**

`SERIES_HORIZON = '2080-12-31'` is the same 2080 boundary `CORRECTION_HORIZON` already used, so a capped
series and a corrected one stop at the same place. A series with `ends: 'NEVER'` now gets
`untilLabel = SERIES_HORIZON`, which `prepareEvent` turns into an `UNTIL` read in the event's own zone
(23:59:59.999 local; a wall holder when floating, a `DATE` when all-day), and the table follows because
`seriesEnd()` already counts `untilLabel`. D14 forbids a *silent* fallback or truncation: here the cutoff
is written into the file and announced by a translated notice, and the case D14 really protects — an
unbounded series that needs holiday or user-date corrections — still refuses with `FINITE_END_REQUIRED`.
The notice is pushed only after the `RESOURCE_LIMIT` check, so a blocked plan never promises an export.

**Behaviour now, measured after the change**

| Case | Cutoff | Window | Observances | Starts sampled | Mismatches |
| --- | --- | --- | --- | --- | --- |
| Weekly Berlin, no end | 2080-12-31 | 29 Nov 2026 – 3 Jan 2081 | 109 | 214 | **0** |
| Weekly Santiago, no end | 2080-12-31 | same | 109 | 214 | **0** |
| Weekly Berlin, `UNTIL` 2027-12-31 | 2027-12-31 | to 3 Jan 2028 | 3 | 57 | 0 |
| Weekly Berlin, `COUNT` 40 | — | to 4 Sep 2027 | 2 | 40 | 0 |
| One-off | — | 13–18 Jul 2026 | 1 | 1 | 0 |
| Control: the cutoff removed | — | 29 Nov – 4 Dec 2026 | 1 | 60 | **31**, first 2027-03-30 |

The control is the pre-KL44 window reconstructed from the same prepared event, so a green run cannot be
green because the measurement stopped looking. Verdict `PASS` with `controlDetectsDefect: true` under
`TZ=UTC` and `TZ=Europe/Berlin`.

**What it costs.** A 54-year table for one zone is 548 lines / 10,187 B, built in about 35 ms, against
8 lines / 143 B / 0.3 ms for the old five-day window. A file with three zones pays that three times.

**Files (5)**

| File | Change |
| --- | --- |
| `client/app/creator/export-plan.ts` | `SERIES_HORIZON`, the `SERIES_HORIZON` notice code, the branch that caps an `ends: 'NEVER'` series, and the notice after the resource check |
| `client/app/creator/export-plan.spec.ts` | 5 cases: the cutoff instant in the event zone, the single notice, the floating and all-day holders, bounded and one-off plans unchanged, no notice on a blocked plan; the KL10-B1 fixtures now name the horizon notice they also produce |
| `client/app/creator/appointments.service.spec.ts` | 1 case: `UNTIL=20801231T225959Z` and **49** published `BEGIN:DAYLIGHT` blocks for a series running to 2080; the helper now honours a `recurringSettings` override |
| `client/assets/i18n/en.json`, `de.json` | `EXPORT NOTICE SERIES_HORIZON`, 167 keys each, CRLF preserved |

**Gates (Docker, `--network none`, image `duely-kl43:implementation`, the tree's `client/`, `e2e/` and
`playwright.config.ts` mounted over the image's older snapshot)**

| Gate | Result |
| --- | --- |
| Application, spec, server and Electron type-checks | 0 / 0 / 0 / 0 errors |
| `eslint .` | exit 0, no problems reported |
| Units, `TZ=UTC` and `TZ=Europe/Berlin` | **466/466** on each host (460 + 6), 31 files |
| `npm run build:prod` | exit 0 |
| Browser suite, `TZ=Europe/Berlin` | **109 passed / 7 skipped** (58 `server`, 51 `dev`), run 3 |

**The runs that were not green, and why they are not this change.** Of four full-suite runs on this
tree one was green (109 passed / 7 skipped) and three failed one or two cases, all of them outside the
export path: the UI5 picker's end field received its value twice
(`07.11.2032, 01:45:4507.11.2032, 01:45:45`, at the repeated fall-back hour), the KL36 compact-window
download once did not arrive within 20 s, and the KL26 round trip's 10 s download twice did not fire. A
default appointment is `frequency: 'NEVER'`, so the capped branch is never entered, and a one-off's plan
is unchanged — asserted in the unit suite. Isolation puts the same rate on a snapshot of the pre-KL44
`client/` (`git archive 4a00fa7`) mounted the same way: the picker case failed **2 of 3** runs on this
tree and **1 of 3** on that snapshot, the KL26 download **1 of 6** on each. Both are pre-existing races
under load — the picker's own value parsing and the server's timing — so the browser gate is the one
that occasionally needs a re-run, not a gate this change moved.

**Boundaries.** The horizon belongs to the export, not the model: the stored appointment keeps
`ends: 'NEVER'`, so editing and exporting again reproduces the same cutoff. Every node the table writes
is a measured observance — still no `RRULE`/`RDATE` and no `TZNAME` inside `VTIMEZONE` — so the file stays
valid for exactly the interval it covers, which is now the whole series. `America/Santiago` was measured
because its transitions are southern-hemisphere; no other zone was, and the claim is about the table's
construction, not a zone list. Nothing here claims anything about unbounded rules a consumer might
synthesise from this file.

**The README's conformity notice was corrected here.** It still described the pre-KL11 output — a `TZID`
with no definition plus a `TIMEZONE-ID` property — as current, which [KL11](#kl11-impl) had already
made false. Two probes of `ical-generator` 11.1.3 decided the wording: with Duely's generator the file
carries a `VTIMEZONE` whose `TZID` matches the event's parameter and no `TIMEZONE-ID`, while the same
library without a generator writes `TIMEZONE-ID:Europe/Berlin` and leaves `TZID` unresolvable. The
section now states what is emitted, names `X-WR-TIMEZONE` as an extension property RFC 5545 permits but
does not define, and keeps both limits — measured observances, and the stated 2080 horizon.

**Evidence:** `.git/duely-batch-20261204/kl44-tzid/` — `probe-never.mjs` and `probe-never.log` (the four
pre-change cases), `bundle.mjs` built from the tree with esbuild, `probe-capped.mjs` and
`probe-capped.log`, `measure-size.mjs` and `measure-size.log`, `probe-ics-head.mjs` and
`probe-ics-nogen.mjs` (the two conformity probes), `gates.sh` with one log per gate, `gates-summary.log`,
`e2e-run{1,2,3}.log`, `e2e-pristine.log`, `e2e-harness-fixed.log`, the isolated flake runs
(`flake-picker-{isolated,pre44}.log`, `flake-kl26-{isolated,pre44}.log`) and `pre44-client/`, the
archived `4a00fa7` client they ran against.

**Commit:** `f25af07` (5 files, no push). This record, the map change, the new (b.15) entry, the Testing
Guide section and the README correction are the documentation commit `aab515a` that followed it; the
acceptance is recorded in the commit that carries this line.

### Holiday architecture and performance

<a id="kl13"></a>
#### KL13 — Select remediation for the 3 production findings and the holiday-backend strategy
- **Status:** DONE 2026-11-27. Security half ACCEPTED ([record](#kl13-security)); backend half ASSESSED
  the same day ([record](#kl13-backend)) and the user then selected **(A) retain**. **Owner:**
  coordinator. **Needs:** satisfied; KL08 and relevant coverage would still precede any later choice that
  changes date/recurrence semantics.
- **Sources:** (b.3), (d.1/d.5), (h.1–5) and [production audit-chain requirements](#audit-remediation).
- **Decision gate:** Compare fixed upstream/parent releases, supported backports, a narrowly owned deepmerge/parser security patch or replacement, backend replacement and older-version candidates against explicitly accepted retention. Examine date-holidays 1.8.4's API/rule/data/support and transitive-security implications; do not presume npm's proposal is necessary or viable. Ask before reducing countries/regions/dates or accepting residual risk; decide whether benefit justifies migration.
- **Scope:** Account for date-holidays, date-holidays-parser and deepmerge as three propagated findings from one advisory, preserving all affected-instance identities. Assess bundled-rule/untrusted-input reachability and an advisory reproducer; compare merge semantics, rule/localization/location parity, timezones, bundle composition, raw/gzip/parse costs and stateful APIs. App Moment replacement is done; only upstream footprint remains. Full required timezone correctness is mandatory; trimmed builds/arbitrary UNTIL caps are not automatic solutions. Reconsider the app date-library choice only on demonstrated inadequacy.
- **Exit/evidence:** Candidate-by-candidate comparison with compatible resolved trees, support/security/maintenance/licensing costs, demonstrated downgrade regressions or unavailable alternatives, selected remedy/rollback and approved parity/performance/security gates. No safe remedy means an explicit user decision on deferral/mitigation/owner/revisit trigger, not silent acceptance of the three production findings.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or backend/patch/coverage/performance choices; explain the needed response.
- **Commit:** After approval and acceptance, commit comparison/strategy or retain/defer outcome under the commit contract.

<a id="kl13-security"></a>
#### KL13 security-only assessment — the three holiday findings (2026-11-27)

- **Status:** ACCEPTED 2026-11-27 and committed as `d75188a` (1 file). The holiday-backend half was left
  untouched by this record and was selected later the same day ([record](#kl13-backend)). **Owner:**
  coordinator.
- **Authorization:** 2026-11-27 — "I authorise option 1 + 2 as one batch", where option 2 was described as
  the bounded security-only assessment of the three propagated production findings: read-only,
  Docker-measured, no code change.
- **Acceptance:** 2026-11-27 — "Please proceed with Option 1", read as accepting this assessment as
  recorded and committing this record, because option 1 of the earlier list (the KL11 acceptance record)
  was already committed as `aa76630`. It approves the assessment and its "retain, no change"
  recommendation; it selects no dependency, override, patch or backend change and launches no successor.
- **Boundary:** read-only. No manifest, lock, installed package, source, test or image changed; no registry
  query (the container ran with `--network none`); no version selected, no override, no patch, no
  residual-risk acceptance and no successor.

**Observations — measured in the retained image, offline**

- **Input identity.** `package.json` `79c5d95a7e27fca8fb9b71e9517666ab559bc47eb77c2b9ae5c9ccd53becbe12`
  and `package-lock.json` `b1ba02913604cca0838e4def31ce27e4223cb1b3b86eca0cc6611a1d38fd9c68`, byte-identical
  to the pair KL03 audited on 2026-11-20, so the audited tree is the shipped tree.
- **Installed.** `date-holidays` 3.39.1 (`ISC AND CC-BY-SA-4.0`), parser 3.7.0 (`ISC`), `deepmerge` 4.3.1
  (`MIT`). The parser declares `deepmerge ^4.3.1`, so 4.3.1 is both the installed version and the floor of
  the declared range. `npm ls` and `npm ls --omit=dev --all` both exit 0 with no tree problems.
- **The registry cannot be re-read here.** `npm audit --omit=dev --json` exits 1 with
  `getaddrinfo EAI_AGAIN registry.npmjs.org`; the full-scope run fails the same way.
- **The offline green is an artifact.** `npm audit --omit=dev --offline --json` exits 0 with zero findings,
  but the npm cache index holds **0** entries for `security/advisories`, so that run had no advisory
  payload to compare against. It is not a clean-audit result and must never be cited as one.
- **Reachability, from the installed code.** `utils.merge` is `deepmerge.all(args)` and has two callers:
  `Data.cjs:158` merges `this.data.names[_name]` into the selected bundled rule entry, and
  `Holidays.cjs:414` merges a holiday object the parser itself built (`utils.omit(date, …)`) with the
  bundled rule object (`utils.omit(_rule, …)`). Both operands are the package's own data.
- **Application surface.** Three construction sites, all passing primitives.
  `HolidayCatalogService.getPublicHolidays()` calls `init(country, state, region)` with model strings,
  `setLanguages([language])` and `getHolidays(year)`; `settings.component.ts` and
  `recurring-settings.component.ts` call `getCountries()`, `getStates(country)` and
  `getRegions(country, state)` only. No application key or object crosses into the parser.
- **Superseding registry record.** KL03 measured, on this exact lock, `npm audit` as 0C/0H/**14M**/0L in
  the full tree (every row the minimatch advisory) and **zero** in production scope, and recorded
  `GHSA-gcqx-w48m-w2h4`/`CVE-2026-93753` as withdrawn on 2026-11-16 with "does not describe a security
  vulnerability". Its ledger marks all three holiday rows `currentReported: false`.

**Hypotheses — recorded as such, not verified here**

- That the withdrawal is permanent and no replacement advisory will name these versions. Not testable
  offline; this record makes no such claim.
- That no future `date-holidays` release will reintroduce a merge with application-controlled input.
  Nothing in the present tree supports or refutes a future.

**Candidate comparison for the withdrawn identity**

| Candidate | What was checked | Result |
| --- | --- | --- |
| Fixed upstream release | parser's declared range and installed version | None to take: the parser pins `^4.3.1` and 4.3.1 is installed; KL03's metadata check recorded 4.3.1 as the current latest and no fixed release for this identity |
| Supported backport | advisory history | None published; a backport presupposes a fix that was withdrawn instead |
| Narrow transitive override | available targets | No patched version to point at; an override could only restate 4.3.1 and would invert the parser's declared range for no gain |
| Owned patch or fork | provenance and upkeep | Would need a hash, reproducible installation and a "still reported by stale scanners" disposition to remove a claim the registry itself withdrew. Rejected |
| Replacement or removal | (h.1)–(h.5) parity surface | Country/state/region, languages, historical and future rules, the 2032 oracle, recurrence/EXDATE and the eager-catalogue cost all move with it. That is KL13's backend half, not a security remedy, and it is not started |
| Older release (npm's historical `date-holidays@1.8.4`) | recorded metadata | Parser 1.x and js-yaml `^3.14.0` against today's 3.7.0 and `^5.5.0`; parity unmeasured, support unverified, and it repairs a withdrawn advisory. Rejected |
| Retention with a dated recheck | this assessment | **Recommended.** Keep 3.39.1 / 3.7.0 / 4.3.1 unchanged; re-read the registry at the next lock-touching task or network-authorized audit |

**Recommendation**
Retain the chain unchanged. This is **not** a residual-risk acceptance: the identity the three rows were
recorded against was withdrawn by the registry, so no waiver is being requested and no mitigation is owed.
Recheck trigger: any task that touches the lock, any new advisory naming these versions, or the next
network-authorized audit — KL14's pre-flight if that task is ever approved.

**What this record does not decide**
The holiday backend: ownership of the three construction sites, the eagerly loaded catalogue, the
`moment-timezone` footprint and any replacement's parity all stay as KL13's own entry and (h.1)–(h.5)
describe. The status quo cost measured today is a production initial total of **2.47 MB / 403.64 kB**
with zero budget warnings. That half was then measured and is recorded in
[the backend record](#kl13-backend); it is assessed, not selected.

**Evidence.** `.git/duely-batch-20261127/kl13/` — `assess.mjs` with `summary.json`, `inputs.json`,
`installed.json`, `registry.json`, `audit-{prod,full,offline}.log`, `parser-reachability.json`,
`app-callers.json`, `kl03-facts.json`, `merge-callers.txt`, `merge-context.txt` and `npm-cache-probe.txt`.

<a id="kl13-backend"></a>
#### KL13 backend half — the holiday chain measured, not replaced (2026-11-27)

- **Status:** ASSESSED 2026-11-27 and committed with this record; **the selection was made the same
  day — (A) retain.** Retention was recommended, measured rather than assumed. **Owner:** coordinator.
- **Authorization:** 2026-11-27 — "Than - third - work on KL13 and also commit your results." That
  authorizes the comparison and this record. It selects no backend, no dependency and no successor, and
  the entry's own gate still asks before countries/regions/dates are reduced.
- **Boundary:** read-only. No manifest, lock, installed package, source or test changed; no registry
  query (`--network none`); nothing installed.

**The question.** The security half closed the three propagated findings by withdrawal
([record](#kl13-security)). What was left is the strategy question the entry was written around: does the
measured cost of `date-holidays` 3.39.1 justify replacing the backend, and can any candidate be compared
at all? Both halves are answered by measurement below.

**What the chain costs the shipped payload.** Two production builds of the same worktree in
`duely-kl05-packager:20261127`, the second with all three `date-holidays` imports pointed at a stub that
offers the same method surface and carries no catalogue. The stub is a floor, not a candidate: no
replacement backend can cost less than carrying nothing.

| Variant | Initial, raw | Initial, exact | Initial, transfer | Lazy, exact |
| --- | --- | --- | --- | --- |
| As shipped | 2.47 MB | **2,469,275 B** | **403.59 kB** | 130,425 B |
| Holiday stub | 1.02 MB | **1,024,950 B** | **217.81 kB** | 130,417 B |
| Difference | 1.44 MB | **1,444,325 B (58.49%)** | **185,780 B (46.03%)** | 8 B |

The control reproduces phase `p6`'s build (403.67 kB against today's 403.59 kB, 80 B apart, same
sources, different invocation and output path). All of the difference sits in `main`, which falls from
2.21 MB to 770.32 kB raw and from 332.36 kB to 146.82 kB transfer; every other initial file moves by at
most 0.01 kB, and the lazy chunks differ by 8 B in total. That is (h.4) restated as a number: the
catalogue is on the initial path, not in a deferred chunk.

**Composition.** Bundling `import Holidays from 'date-holidays'` with the image's esbuild (minified,
`platform=browser`) yields **1,505,351 B raw / 240,276 B gzip / 188,163 B brotli**, attributed per package
from the metafile:

| Package | Minified bytes | Share | What it is |
| --- | --- | --- | --- |
| `moment-timezone` | 735,709 | 48.9% | zone database plus code, pulled through `caldate` |
| `date-holidays` | 457,167 | 30.4% | rules and 34-language names for 207 countries |
| `astronomia` | 161,199 | 10.7% | planetary series for the lunar calendars |
| `moment` | 63,160 | 4.2% | date arithmetic under `caldate` |
| `date-holidays-parser` | 59,746 | 4.0% | rule expansion |
| `date-chinese`, `@hnw/date-tibetan`, `date-bengali-revised`, `jalaali-js`, `date-easter` | 14,218 | 0.9% | non-Gregorian calendars |
| `caldate` | 2,507 | 0.2% | date value object |
| `deepmerge` | 1,639 | 0.1% | the withdrawn advisory's package |

The two largest entries are data and code for full-range timezone correctness, which the entry makes
mandatory; `deepmerge`, the only package a security argument ever named, is 0.1% of the chain.

**Surface and runtime, in the same image.** 207 countries, 630 country/state/region locations and 34
names' languages. `require('date-holidays')` costs **33.38 ms** median and **+11.4 MB** heap in a fresh
process; construction is 0.001 ms. Lookups, per the app's own `init` -> `setLanguages` -> `getHolidays`
sequence: DE/BY/A 2032 in `de` **1.049 ms** (35 rows, 14 public), DE 2026 **0.754 ms** (30/9), US 2026
**0.623 ms** (23/12), IN 2026 **0.147 ms** (6/6); all 193 reachable countries for 2026 total **97.46 ms**,
median country **0.415 ms**, slowest **3.485 ms**. Installed: `date-holidays` 3.39.1
(**ISC AND CC-BY-SA-4.0**, 13,974,050 B on disk), parser 3.7.0 (ISC, 255,278 B), `caldate` 2.1.0 (ISC,
28,134 B), `deepmerge` 4.3.1 (MIT, 31,157 B), `moment-timezone` 0.6.6 (MIT, 2,884,063 B), `moment`
2.31.0 (MIT, 4,497,001 B).

**Candidates**

| Candidate | What was measured | Result |
| --- | --- | --- |
| Retain the chain | the shipped build above; zero code change, exact parity by construction | **Recommended.** No change, no risk added, and the payload argument is answered elsewhere |
| Move the chain off the initial path ([KL16](#kl16)) | the stub's difference is the ceiling: 1,444,325 B raw / 185,780 B transfer | The only option that removes cost without removing parity; it needs the async/loading/offline design KL16 already scopes. Not this task |
| Replacement backend | must supply 207 countries, 630 locations, 34 languages, historical and future rules, the 2032 oracle and the same licence provenance; the floor is 1,024,950 B, so the whole prize is 185,780 B transfer; no candidate resolved, installed or compared here (no network, no approved list) | Not justified on payload grounds, and unprovable offline. Needs an approved candidate list plus a registry window |
| Trimmed or subset data | `moment-timezone` is 735,709 B of the chain, but the 10-year build already returns the wrong offset from 2031 (h.3) and the catalogue's arithmetic needs real zone data; a country subset would cut the 207 | Declined on correctness and coverage, as (h.3) already decided. Reducing coverage needs the entry's explicit approval |
| Older release (`date-holidays@1.8.4`) | parser 1.x with `js-yaml ^3.14` against today's 3.7.0 with `^5.5.0`; parity unmeasured | Rejected, as in the security record: it repairs a withdrawn advisory and changes the backend in the same move |
| Owned patch or fork | `deepmerge` is 1,639 B of the chain and has no advisory left to fix | Not a candidate: the work would buy nothing measurable |

**Recommendation.** Retain `date-holidays` **3.39.1**, parser **3.7.0**, `caldate` **2.1.0** and
`deepmerge` **4.3.1**, and spend the payload argument where it is recoverable — KL16's asynchronous
boundary, whose ceiling this record measures at 185,780 B transfer with parity untouched. This is not a
residual-risk acceptance: the advisory the three rows were reported against is withdrawn, so retention
asks for no waiver.

**Selection needed (the entry's gate).** One of: **(A)** retain the backend and let KL16 own the payload
(recommended); **(B)** name candidates for a network-window comparison, since no replacement can be
resolved or measured in this environment; **(C)** reduce countries, regions or dates, which changes what
the app can export and needs its own decision.

**What would change the recommendation.** A resolved replacement that matches the 207/630/34 surface and
the 2032 oracle inside a smaller initial payload; a decision to cut coverage; or a demonstrated defect in
the retained catalogue's output.

**Observation, not a finding.** Under Node's CJS load, 14 lunar-calendar countries (BN, CC, CN, CX, HK,
ID, KR, MU, MY, PH, SG, SR, TW, VN) throw inside `astronomia`'s `planetposition` series, which is why the
all-country pass reports 193 of 207. The same package bundled with esbuild for `platform=browser` — the
shape the Angular build produces — returns 15/44/17/16/43/16 rows for CN/TW/HK/KR/VN/ID and resolves DE
and US normally. The failure is a Node module-shape artifact of `astronomia`'s data exports, not an app
defect; no browser-side failure is claimed or observed, and the app path is unchanged by this record.

**Selection (2026-11-27).** The user selected **(A) retain** — "I choose Option A - retain." No backend,
dependency, manifest or lock changed. The three successors were then worked as one batch
([KL14](#kl14-remedy), [KL15](#kl15-impl), [KL16](#kl16-impl)): the payload argument this record priced
at 185,780 B transfer was taken by KL16's boundary, measured at 184.91 kB on the same builder.

**Evidence.** `.git/duely-batch-20261127/kl13-backend/` — `probe.mjs`, `probe.json`, `probe-summary.txt`,
`build-shipped.stdout` and `build-stub.stdout` (both full `ng build` outputs, shipped and stubbed),
`bundled-check.mjs` with `bundled-check.txt` for the lunar-calendar observation.

<a id="kl14-remedy"></a>
#### KL14 — Retention selected: there is no remedy to implement (2026-11-27)

- **Status:** CLOSED 2026-11-27 by the selection of **(A) retain**; no package, manifest or lock
  changed, nothing installed. **Owner:** coordinator.
- **Authorization:** 2026-11-27 — "I choose Option A - retain. As you suggested a cascade of tasks
  KL14, KL15 and KL16 after KL13 is completed, please work on them and commit you result after this
  bundle of three is finished."
- **Why "no remedy" is the remedy.** The three findings (`GHSA-gcqx-w48m-w2h4` against `date-holidays`
  3.39.1, `date-holidays-parser` 3.7.0 and `deepmerge` 4.3.1) were reported against an advisory the
  maintainer has withdrawn, and the audited lock is byte-identical to the shipped lock
  ([record](#kl13-security)). Retention keeps the exact audited identities instead of moving to an
  older release, a fork or an owned patch — each of which would have changed the backend while leaving
  no advisory to fix.
- **Not done, deliberately:** no downgrade, no owned patch or fork, no trimmed country/region/date set,
  no server-only dependency reduction presented as remediation, and no scanner-only "green" claimed.
  The ledger's three rows close because the advisory was withdrawn, and the record says so in those
  words rather than implying a repair.
- **What this batch can and cannot claim about the audit.** No fresh audit ran here — the image is
  offline. The manifest, lock and installed tree are unchanged from the audited state, so no audit
  result can have moved; the security half's exact before/after identities remain the authority.
- **Exit evidence reused rather than re-claimed.** The chain's composition, its 207-country /
  630-location / 34-language surface, the 2032 oracle and the payload all remain the KL13 backend
  measurements ([record](#kl13-backend)). This batch changed the payload by moving the chain off the
  initial path ([KL16](#kl16-impl)), not by removing a package.
- **Revisit trigger:** a new advisory against any of the three packages, or a resolved replacement that
  matches the surface inside a smaller initial payload.

<a id="kl15-impl"></a>
#### KL15 — One owner, one set of types, one private seam (2026-11-27)

- **Status:** DONE 2026-11-27 and committed with this record; the gated tree is the committed tree
  (phase `p8`, 13/13). **Owner:** coordinator.
- **Authorization:** the 2026-11-27 message quoted in [KL14](#kl14-remedy).
- **Decision taken (the entry's gate):** separate-purpose internal instances — the design (h.1) named as
  the only thing that would change its own decision. `HolidayCatalogService` keeps two unexposed
  instances: `collisionCatalogue`, initialised per location inside the export/collision loops, and
  `metadataCatalogue`, never initialised and used only for `getCountries()`/`getStates()`/
  `getRegions()`. One shared mutable instance stayed rejected for the reason (h.1) recorded: `init()`
  and `setLanguages()` make that object stateful.
- **Product change.** `client/app/DatesAndCollisions/holiday-catalogue.ts` (new) is the only place the
  package is named. It owns `HolidaysCountry`, `HolidaysHoliday`, the structural `HolidayCatalogue`
  interface, `HolidayCatalogueConstructor`, `HolidayCatalogueUnavailable` and the loader that
  [KL16](#kl16-impl) wires up. `SettingsComponent` and `RecurringSettingsComponent` lost their
  `new Holidays()` and their public `hd` field and ask the service instead; `CollisionDetector.ts`,
  `CollisionDetector.spec.ts`, `RecurrencePattern.ts`, `appointments.service.ts` and
  `HolidayCatalogService.ts` import the shared types. `new Holidays()` and `from 'date-holidays'` no
  longer appear anywhere in `client/app` outside the loader.
- **Counts, before → after:** three construction sites → one service with two purpose-specific
  instances; five `HolidaysCountry` and two `HolidaysHoliday` declarations → none (seven deleted);
  two public `hd` fields → none.
- **Privacy restored.** KL15's scope puts the rewrite first and the modifier second, and that order was
  kept: the single `initializeCalendar()` spy in `appointments.service.spec.ts` was rewritten to
  configure `StorageService.settings.timeZone` and assert the emitted header and all-day event through
  `getICalString()`, and only then did the method become `private`. That closes deviation D5 in (a.10).
  The rewritten test is also the one KL07's `missing-event-emission` control showed to be blind: it now
  observes real event emission instead of a calendar injected by the spy. KL07-T1's wider
  strengthening remains unapproved and is not claimed here.
- **Behaviour preserved (locked decision 9).** No caching, memoisation, reordering or batching of years
  or locations. The new service spec proves it: the per-location filtered sequence equals a fresh
  reference catalogue's; alternating DE/US/FR locations with de/en/fr languages across three years
  leaves a repeat of the first call identical; a narrower query does not inherit the previous call's
  municipality; two identical calls return equal but distinct arrays; the collision path never
  initialises the dropdown instance; and both paths see the same catalogue.
- **Exit evidence.** `HolidayCatalogService.spec.ts` (new, 8 tests: 2 for a missing chunk through a
  protected seam, 6 for the loaded catalogue) plus the five rewritten `recurring-settings` spies, which
  now target the service through `TestBed.inject` instead of the component's removed field. Phase `p8`:
  focused **185/185** on 8 files, suite **345/345** on 24 files, UTC / Europe/Berlin /
  America/Los_Angeles; `eslint` unchanged at `7 problems (0 errors, 7 warnings)`.
- **Evidence:** `.git/duely-batch-20261127/kl14-16/` — `gate-run-kl14-16.mjs` with the `p1`–`p8` logs,
  summaries and run records.

<a id="kl16-impl"></a>
#### KL16 — The catalogue leaves the initial bundle (2026-11-27)

- **Status:** DONE 2026-11-27 and committed with this record; phase `p8` is 13/13 and `p9`–`p9c` are
  the payload measurements. **Owner:** coordinator.
- **Authorization:** "please work on them and commit you result after this bundle of three is
  finished" (full quotation in [KL14](#kl14-remedy)).
- **Decision taken (the entry's gate):** proceed. KL13 priced the ceiling at 185,780 B of transfer with
  parity untouched; the measurement below is 184.91 kB on the same builder, and the loading-state cost
  is one route guard plus one notice code.
- **The boundary.** `holiday-catalogue.ts` holds the single dynamic `import('date-holidays')` behind an
  idempotent promise cache that forgets a failure, so the next caller retries instead of inheriting a
  poisoned cache. `holiday-catalogue.guard.ts` is a `CanActivateFn` that awaits that load and always
  returns `true`: a chunk that cannot be fetched must not make the whole app unreachable. Both routes
  that build holiday dropdowns (`''` = Creator, `settings`) carry the guard, so every component and
  service downstream keeps its synchronous API — the collision engine is called from inside the export
  loop and cannot become async. The about, legal and 404 routes never reference the catalogue.
- **Eager imports removed from every consumer, not relabelled.** A production build of the final tree
  contains the German holiday rows (`Neujahr`, `Weihnachten`) only in the lazy `index` chunk, and `main`
  contains the loader and the guard but no catalogue data (probe `p9c`).
- **Failure path, chosen explicitly.** If the chunk never arrives, metadata calls return empty maps — a
  dropdown with no options is recoverable — while `getPublicHolidays()` throws
  `HolidayCatalogueUnavailable`. The creator catches exactly that and reports
  `CATALOGUE_UNAVAILABLE` ("The holiday calendar could not be loaded, so exclusions cannot be computed.
  Reload the app and try again.", German equivalent added) instead of writing a calendar that silently
  drops the user's holiday exclusions. The notice renders without an `APPOINTMENT n:` prefix because it
  is not about one appointment.

**Measured payload** (production build, `duely-kl05-packager:20261127`, `--network none --pull never`)

| Variant | Initial scripts, exact | Initial transfer | Catalogue chunk, exact | Catalogue chunk, transfer |
| --- | --- | --- | --- | --- |
| Before, HEAD `ddfc242` (KL13 build) | 2,469,275 B | 403.59 kB | — | — |
| After (phase `p9`) | 1,027,044 B | 218.68 kB | 1,442,140 B | 185.38 kB |
| Difference | 1,442,231 B (58.41%) | 184.91 kB (45.82%) | +1,442,140 B | +185.38 kB |

| File | Before | After | What moved |
| --- | --- | --- | --- |
| `main` | 2.21 MB / 332.36 kB | 771,583 B / 147.19 kB | the catalogue's 1.44 MB left the initial bundle |
| initial shared chunk | 169.98 kB / 50.06 kB | 167,934 B / 49.43 kB | unchanged in kind |
| `polyfills` | 35.88 kB / 11.64 kB | 35,876 B / 11.64 kB | unchanged |
| new initial chunk | — | 2,112 B / 854 B | the CommonJS interop prelude the lazy package needs |
| `index` (new, lazy) | — | 1,442,140 B / 185.38 kB | the whole catalogue, fetched on demand |
| `browser` (lazy) | 69.24 kB / 17.88 kB | 69,258 B / 17.90 kB | +0.02 kB |
| `settings-component` (lazy) | 61.19 kB / 12.37 kB | 61,242 B / 12.40 kB | +0.05 kB |
| `about-component` (lazy) | 2.26 kB / 974 B | 2,286 B / 976 B | +0.03 kB |
| `legal-component` (lazy) | 1.60 kB / 632 B | 1,634 B / 658 B | +0.03 kB |

`gzip -9` reference for the same files: initial scripts **257,932 B**, catalogue chunk **239,787 B**.
The builder's transfer column is its own compressed estimate, so it is not the gzip column; both are
reported rather than one being substituted for the other.

- **What the number does and does not mean.** The landing flow is the creator (`''`) or, on a first
  launch with nothing stored, `settings` — both carry the guard — so this is not a saving on the first
  page view: the browser still fetches 218.68 kB and then the 185.38 kB catalogue chunk before an
  export can be computed. What changed is when and how — 1.44 MB of catalogue code and data is no
  longer parsed and evaluated before first paint, a deep link to about, legal or 404 never fetches it,
  settings and creator share one load, and a failed fetch degrades to an empty dropdown plus a refused
  export instead of a broken app.
- **Behaviour evidence, and its omission.** The 8 focused files (185 tests) and the 24-file suite
  (345 tests) pass on UTC, Europe/Berlin and America/Los_Angeles, including the new creator guard that
  a refused export writes nothing, downloads nothing and shows the notice, and the new service tests
  for both sides of the load boundary. No browser, E2E or desktop run was performed in this batch: the
  image is offline and has no Playwright browsers. [KL36](#kl36) still owns visual/interaction coverage,
  so the omission is recorded rather than papered over.
- **Pitfall, recorded because it cost this batch several gate runs.** A top-level `beforeAll` in a spec
  that also calls `vi.mock`/`vi.hoisted` made the unit-test builder emit that spec inside a lazy
  `__commonJS` wrapper, and Vitest's hoisting plugin then rejected the hoisted calls with "2 calls ...
  were defined outside of the module's top level scope", collecting 0 tests. Moving the hook did not
  help; only removing it did. `creator.component.spec.ts` therefore resolves the catalogue on the first
  line of its `beforeEach`-awaited `configure()`, and the comment there says why.
- **Evidence:** `.git/duely-batch-20261127/kl14-16/` — `gate-run-kl14-16.mjs` with `p7`/`p8`,
  `bytes-run.sh` with `p9-bytes.txt`/`p9-gzip.txt`, `owner-probe.sh` with `p9b-*`, and `chunk-copy.sh`
  with the emitted `p9c-chunk-*.txt` files.

<a id="kl12-impl"></a>
#### KL12 — One explicit direction for every creator form (2026-11-27)

- **Status:** DONE 2026-11-27 and committed with this record; the gated tree is the committed tree
  (phase `p5`, 13/13). **Owner:** coordinator.
- **Authorization:** 2026-11-27 — "Create a new provisioning window and then continue with KL12.
  Commit your results afterwards." The provisioning window was part of the instruction because every
  gate runs in Docker and the batch's previous packager image had been deleted when the holiday
  cascade closed.
- **Decision taken (the entry's gate):** the Scope sentence itself names the architecture — explicit
  model updates, validation, subscription/lifecycle cleanup and current-version notifications, and
  explicitly no automatic signals/DI/zoneless migration — so the alternatives are recorded below as
  compared and rejected rather than put to the user as an open choice. Validation ownership was not
  changed, which is the other question the gate reserved for the user.
- **Provisioning, and why it was needed.** `duely-kl12-gates:20261127` is `node:26-slim` plus one
  `npm ci` of HEAD's `package.json` and `package-lock.json` copied read-only into `/app`; that install
  is the only network-reaching step in this task. The image ships node 26.13.1, npm 11.20.0, tzdata
  2026e, `eslint` 10.15.0 and `typescript-eslint` 8.73.0, `npm ls --all` exits 0 with the same 191
  pre-existing optional rows, and it was committed as `sha256:470fbd66…`, 1,308,170,093 B. Every later
  phase ran with `--network none --pull never` against a read-only `/workspace`.

**Compared and rejected**

| Alternative | What it would have changed | Result |
| --- | --- | --- |
| Keep the dual bindings and add one `markForCheck()` for the UNTIL path | nothing but the deprecated binding | Rejected: it keeps all 35 mirrors and leaves the model as a second source of truth, which is the (a.9) defect itself |
| Signals, zoneless, or DI-driven reactivity | the change-detection model for the whole app | Rejected by the entry's Scope sentence; it is a platform decision, not this task's |
| Move validation into the model and project into the form | which side owns validity | Rejected: every consumer already reads `appointment.valid`, validators already live on the controls, and the gate reserved this question for the user |
| Two-way `valueChanges` synchronization per control | both directions keep overwriting each other | Rejected: a feedback loop, and re-deriving a picker day from its own projection loses the wall-clock conversion |
| **Form control as the source for an edit, one projection into the model, hydration on create/rebuild** | — | **Chosen.** It removes the deprecated binding, keeps validators where they are, and makes the export read a value that was just written instead of a mirror |

**Product change**

- **35 `[(ngModel)]` mirrors removed** across the four creator-family templates — appointment 6,
  advanced 2, alarm 6, recurrence 21 — and `FormsModule` is no longer imported (or listed in `imports`)
  by any of the four components. Both `startdate`/`enddate` fields are deleted: they existed only as
  mirror targets, and `start.date` had been receiving a formatted **string** where the datepicker needs
  a `Date` at the host's midnight.
- **`AppointmentFormComponent`** projects `summary`/`location`/`description`/`allDay` on
  `valueChanges`, reads the checkbox from the DOM event itself (`onAllDayChange(event)`, so the result
  does not depend on listener order), and hydrates every control in `ngOnChanges` with
  `pickerDayFromModel()` and the all-day-aware `displayEndDay()`. Date and time controls keep their own
  listeners, because projecting their raw values would skip the wall-clock conversion.
- **`RecurringSettingsComponent`** projects the scalar settings and each exclusion row, but
  deliberately **not** `untilDate` or an exclusion `date`: the model stores `'YYYY-MM-DD'` strings there
  while the controls hold picker days, and each keeps its own converter. `showStates()`/`showRegions()`
  now write the select's control (writing the model left the select blank), `addExclusion()` re-selects a
  stored state/region after the option list is refreshed (`selectStoredOption()`), and
  `removeExclusion()` rebuilds the array so later rows keep pointing at the exclusion they edit.
- **A rebuild is one unit.** `ngOnChanges` used to build the exclusion rows before hydrating the
  scalars; with projection live, that first `setControl()` emitted a value change that would have
  written the still-default controls back into the model and erased the saved settings on every reopen.
  `rebuildControls()` now hydrates both halves behind a `hydrating` flag that suppresses the projection
  for the duration, and only for the duration.
- **`AlarmSettingsComponent`** projects each row through its own group subscription, so `triggerDelay`,
  `triggerUnit`, `repeat`, `intervalMinutes`, `description` and `type` are written from the row the user
  edited. `onTriggerChange()`/`onIntervalChange()` project the row *before* deriving the stored trigger
  or seconds, and both the derivation and the removal rebuild the array. Row subscriptions moved into
  one `Subscription` that is replaced together with the array instead of accumulating in an array that
  was never cleared.
- **A stored interval survives an unrelated edit.** The row was seeded with
  `alarm.interval ? alarm.interval / 60 : 1`; under projection the first edit of *any* field would then
  have written `1` over a stored `intervalMinutes` that had no `interval` beside it. The seed is now
  `alarm.intervalMinutes ?? (alarm.interval ? alarm.interval / 60 : 1)`.
- **`AdvancedSettingsComponent`** hydrates both selects in `ngOnChanges` and reads the controls in
  `updateAppointment()` before writing `status`/`timezone`/`floating` into the model.
- **Validation and change detection unchanged.** Validators stay on the reactive controls,
  `appointment.valid` is still published by the same listeners (including KL08 D6's all-day rule), the
  components stay OnPush, and no `markForCheck()` was added inside `updateRepeatsBy()` — so the (a.9)
  safeguard against repeated dirtying from `ngAfterViewChecked()` is preserved rather than relaxed.

**Errors found and fixed during the gates (recorded, not hidden)**

- Phase `p1`: one `TS2533` because `this.fb.group({…})` inferred a strongly typed group whose indexed
  control was `number | undefined`; `const group: FormGroup` restores the indexed access. The same run
  produced 21 `@typescript-eslint/no-unsafe-assignment` errors, one per projection read, because
  `AbstractControl.value` is `any`; each read now carries an explicit cast.
- Phase `p2`: the spec compiler rejected `component.enddate` in the recurrence spec, which is what
  removing that mirror means; the assertions moved to the `untilDate` control.
- Phase `p3`: a new alarm spec addressed a row with `[formGroupName="0"]`, but `[formGroupName]` is a
  property binding and adds no DOM attribute — the row must be reached through its rendered card. The
  same run expected a 1-hour trigger for a row whose delay was 15 hours.

**Exit evidence**

- **Structural:** 35 mirrors removed, no `ngModel` left in the four templates (only comments mention
  it), no bare `FormsModule` in the four components. `settings.component.ts` still lists
  `FormsModule`; that file was outside this entry's scope and was left for KL34/KL35. KL34 did not
  take it, and KL35 recorded it as observed but not scheduled; the user then approved the one-line
  removal, which [KL35's follow-up record](#kl35-forms) delivers on 2026-12-04.
- **Behavioural:** focused **200/200** on 10 files → **218/218** on 11 files, suite **345/345** →
  **355/355** on 24 files, each on UTC, Europe/Berlin and America/Los_Angeles. The new coverage is a
  projection test, a hydration-on-rebuild test and an exclusion-row alignment test for the recurrence
  form, a text/all-day projection test and a rebuilt-view hydration test for the appointment form, and
  six alarm-row tests (projection through a real rendered input, trigger derivation, the stored
  interval, remove-then-edit alignment, one row per alarm, and the add path).
- **The symptom the entry was filed for:** the runtime warning "It looks like you're using ngModel on
  the same form field as formControlName" occurred **5** times per focused run at baseline and **0**
  times in the final phase.
- **Gates:** tsc 4/4 projects, `eslint` unchanged at 7 problems (0 errors, the same four
  `RouterTestingModule`, one `provideAnimationsAsync`, two `saveAs` identities), both builds green.
- **Not claimed:** no browser, E2E or desktop run; [KL36](#kl36) still owns visual/interaction
  coverage.
- **Evidence:** `.git/duely-batch-20261127/kl12/` — `provision.sh` with `provision-*.txt`,
  `gate-run-kl12.mjs` with the `b0` and `p1`–`p5` logs, summaries and run records, and
  `p5-structure.txt` for the structural check.

<a id="kl14"></a>
#### KL14 — Implement and verify the approved production holiday-chain remedy
- **Status:** CLOSED 2026-11-27 — [retention selected](#kl14-remedy), so there is no remedy to
  implement. **Owner:** coordinator. **Needs:** satisfied — KL13 selected retention.
- **Sources:** (d.1/d.5), (b.3), (h.3/h.5) and [18-finding audit ledger](#audit-remediation).
- **Decision gate:** Apply only the chosen remedy, including any specifically approved older-version candidate; pause for parity failures/new advisories/unavailable fixes. External issue reports or patch publication require separate authorization.
- **Scope:** Remediate the selected deepmerge/parser/backend chain while preserving required full timezone coverage and preventing duplicate data versions where relevant. Security-only changes preserve existing collision/UNTIL behavior. Reconcile all three production findings in installed and emitted browser/Electron code as well as the actual production image; a server-only dependency reduction is not complete remediation. If no safe remedy exists, request explicit user disposition before recording DEFERRED with owner/exposure/mitigation/trigger.
- **Exit/evidence:** Advisory regression and deliberate negative control, before/after full/production/image audits and exact three-finding ledger outcomes, country/state/region, multilingual rules, independent 2032 oracle, historical/future/DST samples, recurrence/exclusions, strict installs, licences and bundle inventory verified. Owned patches retain exact content/hash and reproducible install/maintenance instructions even if npm continues reporting them; no hidden or falsely green audit. Any blocked outcome needs documented alternatives and explicit acceptance.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval, parity failures or unavailable remedies needing direction; explain the needed response.
- **Commit:** After approval and acceptance, commit approved backend changes/evidence or blocked-outcome documentation under the commit contract.

<a id="kl15"></a>
#### KL15 — Consolidate holiday ownership and duplicated types safely
- **Status:** DONE 2026-11-27 ([record](#kl15-impl)): one owner with two purpose-specific instances,
  one set of types, `initializeCalendar()` private again. **Owner:** coordinator. **Needs:** satisfied.
- **Sources:** (h.1/h.2), (a.10); catalogue/settings/recurrence/collision/service code and tests.
- **Decision gate:** Choose separate-purpose internal instances or independent construction; one shared mutable instance is not assumed safe. Reconsider the obsolete spec-edit prohibition.
- **Scope:** Centralize country/holiday types after inventory. Rewrite initializeCalendar spies through settings/public getICalString assertions before restoring privacy. Do not mislabel original single-site extraction as deduplication.
- **Exit/evidence:** Alternating locations/languages/years and metadata/calculation calls prove no contamination; public behavior guards pass and method privacy is restored where approved.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or ownership/lifecycle decisions; explain the needed response.
- **Commit:** After approval and acceptance, commit approved types/service/test-boundary cleanup and guards under the commit contract.

<a id="kl16"></a>
#### KL16 — Lazy-load holiday data through an explicit asynchronous boundary
- **Status:** DONE 2026-11-27 ([record](#kl16-impl)): the catalogue is a lazy chunk behind a route
  guard; initial transfer 403.59 kB → 218.68 kB. **Owner:** coordinator. **Needs:** satisfied —
  KL13–KL15 done.
- **Sources:** (h.4), (b.3), (h.5); routes/catalogue/settings/recurrence/creator/export consumers.
- **Decision gate:** Present measured benefit versus loading-state/API cost; ask whether to proceed or retain eager loading.
- **Scope:** Remove eager imports from every consumer, not just relabel chunks/routes. Handle loading, retry/failure, stale requests, repeated saves and offline desktop; explicitly retain or revise export completion semantics.
- **Exit/evidence:** Initial/on-demand graph, gzip/parse/interaction costs and location/form/collision/download behavior measured without vacuous waits/bypasses or widened budgets.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval, loading/API choices or material regressions; explain the needed response.
- **Commit:** After approval and acceptance, commit async loading/behavior/performance tests or explicit deferral under the commit contract.

### Currency, framework compatibility and build reliability

<a id="kl17"></a>
#### KL17 — Refresh Electron with renewed runtime and deb evidence
- **Status:** DONE 2026-11-30 and committed with [this record](#kl17-impl); the currency row no longer lists it. **Owner:** coordinator. **Needs:** KL03/KL05, satisfied.
- **Sources:** (m.1), (d.2/d.4/d.6), (f).
- **Decision gate:** Confirm the currently published compatible non-deprecated version and whether to apply it; the document's 45.3.0 mention is not permanently newest.
- **Scope:** Update only the approved Electron scope; rebuild/provision once per image target and renew development/packaged Linux evidence.
- **Exit/evidence:** Embedded Node/Chromium recorded; deb installed/payload read back; app://duely routes/locales/base resolution launched; sandbox/isolation and relevant scans verified. Older runtime/package results stay historical.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval, version choices or runtime/packaging blockers; explain the needed response.
- **Commit:** After approval and acceptance, commit Electron pin/lock changes and fresh acceptance records under the commit contract.

<a id="kl17-impl"></a>
#### KL17 — Electron 45.2.3 to 45.5.0, both Linux debs rebuilt, installed and launched (2026-11-30)

- **Status:** DONE 2026-11-30 and committed with this record. **Owner:** coordinator.
- **Authorization:** 2026-11-30 — "I autorize KL17". The entry's decision gate then took two
  selections: "Apply 45.5.0 (Recommended)" and "Renew arm64 and amd64 (Recommended)".
- **Decision taken:** the pin moves to **45.5.0**, the newest stable Electron on `latest`, which is
  not deprecated, carries no breaking change in any intervening release, and is named by no
  advisory; the app payload stays byte-identical and only the runtime moves.

**Facts at the gate** (measured 2026-11-30; `registry-facts.json`, `release-notes.json` in
`.git/duely-batch-20261130/kl17/`)

| Fact | Value |
| --- | --- |
| `latest` and `45-x-y` | 45.5.0, published 2026-11-24 |
| Newest stable major | 45; 46 exists only as `46.0.0-alpha.14` |
| Pin before | 45.2.3 (2026-11-04), not deprecated, `engines` `node >= 22.12.0` |
| Intervening releases | 45.3.0, 45.3.1, 45.3.2, 45.3.3, 45.3.4, 45.4.1, 45.5.0 — none deprecated, none with a breaking-change section, none naming a CVE/GHSA |
| Embedded runtime | Node 24.22.3, Chromium 156.0.8078.109, V8 15.6.75.63 (was 24.22.2 / 156.0.8078.80 / 15.6.75.27) |
| electron-builder | 26.18.1 stays; dist-tags `latest` 26.18.0 and `v26` 26.18.1, so nothing newer exists |

The Chromium major does not move (156 to 156), so [KL02](#kl02-impl)'s build target and support
statements are untouched. The one security-relevant note in the range is 45.3.1's certificate-trust
fix (eMudhra's revoked RSA intermediates); nothing in the range is an advisory remedy, so this is a
currency and bug-fix bump, not a security patch.

**Product change** (3 files)

- `package.json` and `electron/package.json`: `"electron": "45.2.3"` → `"electron": "45.5.0"`,
  exact, no range.
- `package-lock.json`: regenerated by npm itself (`npm install --save-dev --save-exact
  electron@45.5.0 --package-lock-only --ignore-scripts`), then proven minimal by a structural diff:
  `added []`, `removed []`, `changed ['', 'node_modules/electron']`. The new row carries
  `integrity sha512-rBQ0Czu1…`, the same three dependencies and `engines >= 22.12.0`, and
  `lockfileVersion` stays 3. No transitive package moved.
- Nothing else: browser policy, build scripts, electron-builder config and client code are unchanged,
  and the emitted payload proves it below.

**Evidence, one image and one deb per architecture** (images `duely-kl17-arm64:20261130` and
`duely-kl17-amd64:20261130`; containers `node:26-slim`, Node 26.13.1, npm 11.20.0, electron-builder
26.18.1, kernel 7.0.14-linuxkit; `npm ci --engine-strict` accepted the new lock in both, and
`npm install-scripts ls` still lists the same five skipped install scripts — `electron` has none)

| Fact | arm64 (native) | x64 (Rosetta emulation) |
| --- | --- | --- |
| Container | `aarch64`, `dpkg arm64`, CPU implementer `0x61` (arm64 exposes no model name) | `x86_64`, `dpkg amd64`, `VirtualApple @ 2.50GHz` |
| Package | `duely_2.0.0_arm64.deb`, 97,241,196 B, `sha256 52971462…` | `duely_2.0.0_amd64.deb`, 102,318,684 B, `sha256 286ceca0…` |
| Control | `Architecture: arm64`, `Installed-Size: 287,768` | `Architecture: amd64`, `Installed-Size: 282,902` |
| Launcher | `ELF 64-bit LSB pie executable, ARM aarch64`, 226,758,024 B | `ELF 64-bit LSB pie executable, x86-64`, 234,638,664 B |
| App payload | 27 files, 2,686,125 B, bundle `be1c2841…`, licence `2684de17…` | identical |
| postinst | 2,855 B, both branches present | identical |

- `dpkg -i` exits 0 on both: 144 files, `/usr/bin/duely` through `update-alternatives`,
  `/usr/share/applications/duely.desktop`, and the **namespace branch** (`0755`, root:root) because
  `unshare --user true` succeeds in these containers.
- The payload is the same 27 files with the same hashes as the 45.2.3 record and the main bundle is
  still `be1c2841…`: no application byte moved, only the runtime.

**Launch, both modes, both architectures** (26 checks packaged, 25 development; `--network none`)

- The runtime reports `Duely/2.0.0 Chrome/156.0.8078.109 Electron/45.5.0`; the window is 800×600 and
  titled "Duely - iCal generator".
- Seven route states pass: the empty-storage redirect to `/settings`, `settings`, `about`, `legal`,
  `404`, a deep unknown path, and the seeded creator at `/`. English and German labels render from
  the i18n asset ("Timezone"/"Language", "Zeitzone"/"Sprache").
- 25 of 25 requests stayed on `app://`; 0 console errors, 0 page exceptions, 0 failed requests; a
  root launch without `--no-sandbox` is still refused.
- **Development and packaged agree by hash:** the runtime the image fetched (`dist/version 45.5.0`)
  and the launcher dpkg installed have the same sha256 on each architecture (`f8a96d67…` arm64,
  `7daeab5c…` x64), so the deb ships exactly the npm-installed runtime.

**Sandbox**

- arm64: the renderer — from the browser's own `SystemInfo.getProcessInfo`, not argv — runs as uid
  1000 with `Seccomp: 2` and `NoNewPrivs: 1`; `/opt/Duely/chrome-sandbox` is `0755` root:root and no
  process carries `--no-sandbox`.
- x64 under Rosetta: the same privilege guard, `Seccomp: 0`, with Chromium's own line
  `Lacking support for seccomp-bpf sandbox.` — identical to the [KL02 x64 record](#kl02-x64) and
  still a property of the translation layer, not of this bump.

**Scans** (arm64 image, network on; `scans-arm64.json`, `scans-x64.json`)

- `npm audit` on the KL17 lock: **0 info / 0 low / 0 moderate / 0 high / 0 critical** in the full
  tree and 0 in the production scope. The committed HEAD lock audits identically on the same day
  (`audit-compare/`), so the bump neither added nor removed a finding; the post-KL05 zero stands.
- The GitHub advisory set holds 79 entries and 277 `electron` ranges; **no** unwithdrawn range
  matches 45.2.3 or 45.5.0.

**What this replaces, and what it does not**

- B12/E1/E2/I4/R2 and the [KL02 x64 record](#kl02-x64) keep their own numbers on 45.2.3; this record
  is the current runtime statement and those stay the history behind it.
- The `engines` (`^26.0.0`) gap is unchanged in kind: Electron still embeds a Node the manifest can
  never cover (24.22.3 now), which (d.4) owns; [KL19](#kl19-impl) settled only the TypeScript peer
  question and left this open.

**Support ledger**

| Target | Before | Now |
| --- | --- | --- |
| Linux arm64 deb | verified on 45.2.3 (B12/E1) | **verified on 45.5.0**: build, install, payload, launch, routes, locales, offline, `Seccomp: 2` |
| Linux x64 deb | verified under emulation on 45.2.3 | **verified under emulation on 45.5.0**; the BPF layer stays unproven there |
| macOS, Windows | unsupported | unchanged; [M1](#m1) and [KL37](#kl37) own them |

**Not claimed:** no native amd64 hardware, no macOS or Windows work, no signing, no CI, no AppImage,
no E2E or visual matrix, no base-image refresh (the base and its trivy rows are untouched).

**Revisit triggers**

- The next Electron release: same cycle — registry facts, pin, both images, both debs, both modes.
- An advisory naming 45.5.0: the entry's urgency rule then applies.
- A base-image bump: [KL04](#kl04-impl)'s re-scan rule governs the container rows, not this record.

<a id="kl18"></a>
#### KL18 — Refresh Sass independently of the theme redesign
- **Status:** DONE 2026-11-30 ([record](#kl18-impl)): 1.108.2 shipped with byte-identical production
  CSS. **Owner:** coordinator. **Needs:** KL01/KL05, satisfied.
- **Sources:** (m.1), (b.9); manifest/lockfile and styles.
- **Decision gate:** Confirm candidate release/changelog/compatibility and ask about substantive stylesheet changes if produced.
- **Scope:** Apply the approved Sass-only update and compare emitted production CSS before subsequent theme redesign where possible. A byte delta requires assessment, not automatic rejection or suppression.
- **Exit/evidence:** Clean Docker install/builds, CSS comparison and focused visual checks for real deltas; accepted new stylesheet baseline recorded.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval, candidate choice or material CSS deltas; explain the needed response.
- **Commit:** After approval and acceptance, commit Sass-only dependency changes and comparison records under the commit contract.

<a id="kl18-impl"></a>
#### KL18 — Sass 1.108.1 to 1.108.2, emitted production CSS byte-identical (2026-11-30)

- **Status:** DONE 2026-11-30 and committed with this record. **Owner:** coordinator.
- **Authorization:** 2026-11-30 — "Please prune docker build cache and images. And then proceed with
  KL18." The entry's decision gate then took two selections: "Apply 1.108.2 (Recommended)" and
  "Assess, then decide (Recommended)" for the case where the stylesheet still moved.
- **Decision taken:** the pin moves to **1.108.2**. It is the only published release above 1.108.1,
  carries no deprecation, is documented as having no user-visible changes, and leaves the production
  stylesheet byte-identical — so the conditional delta assessment never had to run.

**Facts at the gate** (measured 2026-11-30; `css-before.json`, `css-after.json`, `compare.json` in
`.git/duely-batch-20261130/kl18/`)

| Fact | Value |
| --- | --- |
| `latest` | 1.108.2 (no other stable dist-tag) |
| Pin before | 1.108.1, not deprecated |
| Releases between | none — `1.108.1` and `1.108.2` are adjacent in the published list (335 versions) |
| Changelog 1.108.2 | "No user-visible changes." |
| Unreleased | `1.109.0-dev` adds a `color-opacity` deprecation; not published, not a candidate |
| `engines` | `node >=20.19.0` — identical in both versions |
| Dependencies | `chokidar ^5.0.0`, `immutable ^5.1.5`, `source-map-js >=0.6.2 <2.0.0` — identical in both versions |
| Builder contract | `@angular/build` 22.2.6 declares no `sass` peer (unlike `less`, `postcss`, `tailwindcss`); it imports the root manifest's `sass` |

**Product change** (2 files)

- `package.json`: `"sass": "1.108.1"` → `"sass": "1.108.2"`, exact, no range.
- `package-lock.json`: regenerated by npm itself (`npm install --package-lock-only
  --ignore-scripts`), then read back: the diff is exactly two hunks — the root pin and the
  `node_modules/sass` row (`version`, `resolved`, `integrity`). The new integrity
  `sha512-kugK8dj…` equals the value this task read from the registry independently. `lockfileVersion`
  stays 3 and no transitive package moved: `chokidar` 5.0.0, `immutable` 5.1.10, `source-map-js`
  1.2.2 and `readdirp` 5.1.1 on both sides.
- Nothing else: no stylesheet, build script, configuration or client code changed.

**Evidence, one image per side** (images `duely-kl18-before:20261130` and `duely-kl18-after:20261130`;
`node:26-slim`, Debian 13, Node 26.13.1, npm 11.20.0, arm64 native)

- `npm ci` ran once per image at build time (786 packages, about 19 s, the same five `allowScripts`
  notices as every other gate); every measurement afterwards ran with `--network none`, so no result
  depends on the registry.
- Each side recorded 8 of 8 checks: the installed compiler is the expected version, the manifest pin,
  the lockfile and `node_modules/sass` agree, the compiler reports itself as `dart-sass`, the
  production client build exits 0, the compiler emits no warning or deprecation, the three known
  esbuild non-ESM notices are still the only others, a stylesheet is emitted, and `index.html` sits in
  the nested layout the runtime resolves.

**CSS comparison**

- Both sides emit **27 files / 2,686,125 B** — the same payload total the [KL17](#kl17-impl) record
  measured for the shipped app: 0 changed, 0 added, 0 removed.
- The stylesheet is byte-identical: `styles-TLKQQXXL.css`, 20,949 B,
  `sha256 0c637f9d…`. So is everything downstream of it — `index.html` 10,984 B
  (`sha256 ad749753…`), the inlined critical CSS 9,427 B (`sha256 dfe8d64f…`) and the main bundle
  `main-CBMWEQ3N.js` 767,502 B.
- Zero Sass warnings or deprecations on either side. The only three warnings are the long-standing
  esbuild notices (`file-saver`, `deepmerge`, `moment-timezone` are not ESM), unchanged in count.
- No visual check was run, and none is possible: a byte-identical payload cannot render differently.
  That is recorded rather than presented as a check that passed.

**Accepted stylesheet baseline** (the pre-redesign reference [KL27](#kl27) must measure against)

| Artifact | Bytes | sha256 |
| --- | --- | --- |
| `styles-TLKQQXXL.css` | 20,949 | `0c637f9dd39bc30784b8c5ad15e0c60e1121d2d6a1e8bd36e2c8680ac58340da` |
| inlined critical CSS in `index.html` | 9,427 | `dfe8d64f7f81ff75a624604a29ccfa685b10d542844d1ace58d219d8f664d75c` |
| `index.html` | 10,984 | `ad749753a50dece520e4ed6d416249209df8a78c2f2875925823b454482532b9` |
| `dist/server/static/browser` total | 2,686,125 | 27 files, identical on both sides |

**Re-recorded 2026-12-01 by [KL27](#kl27-impl).** The table above is exactly the before-state KL27
measured against, and it is now history rather than the current baseline — that task changed the
stylesheet on purpose:

| Artifact | Before (KL18) | After (KL27) |
| --- | --- | --- |
| production stylesheet | `styles-TLKQQXXL.css`, 20,949 B, `0c637f9d…` | `styles-EJJAZWVQ.css`, 27,168 B, `99088200f44512debaf04ea4ccfc953affa92a23f8e867a7d047e5ff2a1bec14` |
| inlined critical CSS in `index.html` | 9,427 B, `dfe8d64f…` | 10,545 B, `dcfe65c45e632ec9e85114d398a1399a6d663ca479ebd4158f7fec3c97fa28d7` |
| `index.html` | 10,984 B, `ad749753…` | 12,420 B, `1e4331c74acc926140561da003fb5537f1824f53c8303218ebd4941a4d600798` |
| `dist/server/static/browser` | 27 files / 2,686,125 B | 27 files / 2,693,492 B |

**Re-recorded again on 2026-12-01 by `1e29c40`** (`fix(typography): give every surface one sans-serif
stack`). That commit added two `font-family` rules to `client/styles.scss` — `html` and
`:where(button, input, select, textarea)` — and no colour declaration. It builds to
`styles-NBTOYRGK.css`, 27,323 B, `410dd7a5b64841c25b09bfe037e697d3205dd9acd220ac81efb1115b21a36648`;
critical CSS 10,643 B, `f1ea646422508bc7f48db409f02deb9e749ce3442d89716b4de27b6d2d70b546`;
`index.html` 12,518 B, `2bcc9d95853312dbe56ad181146ed6e9910fa69640f03281385a4a8960e36a32`; dist 27 files /
2,693,721 B. That is +155 B, +98 B and +229 B over the KL27 column, and 6,374 B over the KL18 baseline:
6,219 B of it KL27's redesign, 155 B the document font. Nothing colour-bearing moved, so no contrast
sample is affected; the build reports `styles-NBTOYRGK.css 27.32 kB | 2.86 kB` and an initial total of
1.03 MB / 219.39 kB, inside the configured budgets with no warning.

**Gates on both sides** (offline, same images; `gates-before.json`, `gates-after.json`)

| Gate | Sass 1.108.1 | Sass 1.108.2 |
| --- | --- | --- |
| production build, all targets | exit 0, 5,664 ms | exit 0, 5,565 ms |
| lint | exit 0 | exit 0 |
| unit tests | 24 files, **355/355** passed | 24 files, **355/355** passed |

Both sides produced `dist/server/static`, `dist/electron/static`, `dist/server/app.js`,
`dist/electron/index.js` and the Electron manifest, and both unit runs printed the same 1,189 output
lines including the same 94 known jsdom icon-registry errors — pre-existing noise, not a regression.

**What this replaces, and what it does not**

- (m.1)'s `sass` row is closed by measurement, not by assumption: its rule said a Sass bump "moves the
  CSS the production build is pinned to byte-for-byte"; for this release it did not. The rule stays
  the operating instruction for the next one.
- (b.9) is untouched. `client/styles.scss:2-4` still describes removed `@import`s; that wording is
  [KL34](#kl34)'s scope.
- `docs/TESTING_GUIDE.md` still lists `sass` 1.108.1 in the D4 batch and 1.108.2 under "Left
  deliberately" in the 2026-11-10 dependency-refresh record. Both are statements about that cycle and
  stay historical; this record is the current statement.
- No theme, contrast or palette work is implied by that comparison, and [KL27](#kl27) owned it. The
  baseline above is what KL27 showed as its own before-state on 2026-12-01, and it was replaced by
  the re-record in the same section afterwards.
- The tree contains no `color.alpha()` or `color.opacity()` call and no live `@import`, so the
  `color-opacity` deprecation that `1.109.0` will add has nothing to fire on today.

**Support ledger**

| Surface | Before | Now |
| --- | --- | --- |
| Production stylesheet | compiled by Sass 1.108.1 (all earlier records) | **compiled by Sass 1.108.2, byte-identical** |
| Browser CSS baseline | 20,949 B / `0c637f9d…` from the KL02/KL12 era | unchanged under two compilers, then **replaced on 2026-12-01** by KL27's 27,168 B / `99088200…`, then rebuilt by `1e29c40` to 27,323 B / `410dd7a5…` |

**Not claimed:** no theme, palette or contrast change, no visual or E2E matrix, no switch to
`sass-embedded`, no Dart Sass 2.0 deprecation audit beyond the two APIs above, no `1.109.0` (unreleased).

**Revisit triggers**

- `1.109.0` shipping the `color-opacity` deprecation: recheck for `color.alpha`/`color.opacity` and
  whether the build starts printing a deprecation.
- A stylesheet change landing after the KL27 re-record: rebuild and re-record the baseline above. The
  pre-KL27 half of this trigger fired on 2026-12-01 — [KL27](#kl27-impl) changed the stylesheet and
  re-recorded the baseline under its own heading. The post-KL27 half fired the same day: `1e29c40`
  added the document font, and the second re-record above carries its artifact.
- A Dart Sass 2.0 release, or any Sass release whose changelog is not "no user-visible changes":
  repeat this two-image comparison rather than assuming byte identity.

<a id="kl19"></a>
#### KL19 — Maintain the framework/compiler/module compatibility gate
- **Status:** DONE 2026-11-30 ([record](#kl19-impl)) as a measured hold: TypeScript stays 6.0.3
  because two published peer ranges exclude 7. **Owner:** coordinator. **Needs:** KL05, satisfied.
- **Sources:** (b.12/b.13), (c.1/c.7), (e), (m.1).
- **Decision gate:** Ask before framework/tooling majors. TypeScript 7 is conditional on the selected builder's actual peer range; no ignored peers/suppression shortcut.
- **Scope:** Check peers, dist-tags, APIs, engines and embedded-runtime constraints. Keep node16 resolution unless a demonstrated supported migration warrants change. Never restore Webpack merely for a runner.
- **Exit/evidence:** Approved compatible changes pass app/spec/server/Electron/E2E type gates, lint/build/tests, or the precise incompatibility/hold and revisit trigger are recorded.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval, major upgrades or compatibility blockers; explain the needed response.
- **Commit:** After approval and acceptance, commit approved compatible migrations or the updated hold under the commit contract.

<a id="kl19-impl"></a>
#### KL19 — TypeScript 7 is stable but peer-gated; measured hold on 6.0.3 (2026-11-30)

- **Status:** DONE 2026-11-30 and committed with this record, as a documented hold. **Owner:**
  coordinator. No dependency changed.
- **Authorization:** 2026-11-30 — the question "is TypeScript 7 already stable?" was asked against
  this entry, followed by "Have you closed KL19 accordingly? If not do so."
- **Decision taken:** the pin stays at **6.0.3**. The gate's question is answered — TypeScript 7 has
  been stable and is npm's `latest` — but two independent published peer ranges in this tree's own
  lockfile exclude it, and the entry's gate forbids the `--force`/`--legacy-peer-deps`/override
  shortcut that would be needed to install it.

**Facts measured 2026-11-30** (`npm view` under `node:26-slim`, Node 26.13.1, npm 11.20.0)

| Fact | Value |
| --- | --- |
| `typescript` `latest` | 7.0.2, published 2026-07-08, not deprecated, `engines node >=16.20.0` |
| Lineage | 6.0.3 (2026-04-16) → 7.0.1-rc (2026-06-18) → 7.0.2; no plain 7.0.0 was published |
| Other channels | `beta` 7.1.0-beta (2026-10-20); `next` daily `7.1.0-dev.*` |
| Pin here | 6.0.3, not deprecated |

**The two ceilings, read from this lockfile**

| Package | Locked version | `peerDependencies.typescript` |
| --- | --- | --- |
| `@angular/build` | 22.2.6 | `>=6.0 <6.1` |
| `@angular/compiler-cli` | 22.2.5 | `>=6.0 <6.1` |
| `typescript-eslint` | 8.73.0 | `>=4.8.4 <6.1.0` |
| `@typescript-eslint/utils` | 8.73.0 | `>=4.8.4 <6.1.0` |
| `@typescript-eslint/typescript-estree` | 8.73.0 | `>=4.8.4 <6.1.0` |
| `@angular-eslint/eslint-plugin` | 22.6.0 | `*` — no constraint of its own |

- The Angular ceiling is **not staleness**: `@angular/build` and `@angular/compiler-cli` **22.3.0** —
  the newest published, above this tree's 22.2.6/22.2.5 — still declare `>=6.0 <6.1`, as does
  `22.3.0-rc.0`. Moving Angular would not widen it.
- The lint ceiling is **independent**, so moving Angular alone would still be refused:
  `typescript-eslint` and both `@typescript-eslint/*` packages cap at `<6.1.0`.

**Measured refusal.** `npm install typescript@7.0.2 --package-lock-only --dry-run` against a copy of
this manifest and lock: **ERESOLVE** — "Found: typescript@7.0.2 … peer typescript@">=4.8.4 <6.1.0"
from @typescript-eslint/utils", with npm offering only `--force` or `--legacy-peer-deps`. Those are
precisely the shortcuts the gate prohibits, and either would yield a resolution Angular's compiler
cannot be trusted to drive.

**Not measured, deliberately.** No typecheck of this tree under TypeScript 7 was attempted. Reaching
that state requires the forbidden override, and Angular's compiler treats its TypeScript range as a
compatibility statement rather than a suggestion; the hold rests on the published ranges, not on a
guess about downstream failures.

**Also out of scope.** `node16` module resolution is unchanged (no supported migration was
demonstrated), the Webpack runner stays retired, and no Angular minor (22.2.6/22.2.5 → 22.3.0) was
taken — that is a separate currency decision, not this gate. The Node `engines` gap (the manifest
says `^26.0.0`, Electron embeds 24.22.3) is also untouched: [KL19](#kl19-impl) settled the TypeScript
peer question only, and (d.4) remains the statement for the embedded runtime.

**What this replaces, and what it does not**

- (m.1)'s TypeScript entry is resolved: it is no longer "deliberately unpulled" but **blocked by two
  published peer ranges**, which is what that entry predicted in the abstract ("TypeScript cannot
  move until the build peer range does"). The ranges are now attached to the prediction.
- Nothing in the tree changed, so no build, test, lint, packaging or stylesheet evidence is
  superseded — including [KL18](#kl18-impl)'s byte-identical CSS baseline.

**Revisit triggers**

- `@angular/build` **and** `@angular/compiler-cli` publishing a range that admits 7.x, **and**
  typescript-eslint doing the same. Either one alone is insufficient and must not be worked around.
- TypeScript 7.1 reaching `latest` while those ranges stand: still a hold, not a new decision.
- An advisory naming 6.0.3: the urgency rule applies and needs its own assessment, peer conflict or
  not.

<a id="kl20"></a>
#### KL20 — Reassess and migrate the deprecated animation path
- **Status:** ACCEPTED (2026-12-01; removal implemented and Docker-verified; committed as `76be4a6`; push authorized). **Owner:** coordinator. **Needs:** KL06/KL07 and current framework contracts.
- **Sources:** (d.3), (c.7); app.config.ts, actual Material controls and manifests.
- **Decision gate:** Compare removal of an unused legacy path, supported replacement and temporary retention. Do not assume every overlay needs rewriting or a future major automatically fixes it.
- **Scope:** Implement only the approved provider/animation path; remove the package only after runtime independence is demonstrated.
- **Exit/evidence:** Actual selects/datepickers/toggles and any used menu/tooltip/feedback controls work with keyboard, completion and reduced motion. Otherwise retain a precise removal trigger.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or provider/behavior choices; explain the needed response.
- **Commit:** Accepted provider/package changes and durable records committed with KL21/KL22 as `76be4a6` on 2026-12-01 under the explicit current-state Git request.

<a id="kl20-assessment"></a>
##### KL20 — Installed runtime assessment and provider-path decision (2026-12-01)

**Authorization:** the user stated, "Please continue working on task KL20." This opens KL20's own
assessment and acceptance workflow, not another register task. The provider/behavior choice remains
an explicit decision gate; no source/package change, staging, commit or push has occurred here.

**Observed contract.** Against `137d86f`, the retained Docker image
`duely-ui5:verified` (`c81c94f0684952c92db11fa8cabf8b6772961d32dedcea5f2d360be97ec68bf9`)
contains Angular `22.2.5`, Material/CDK `22.2.6` and UI5 `2.29.0`. Offline installed-package inspection
exits 0; targeted `npm ls` also exits 0. Platform-browser's animations peer is optional. Neither
Material nor CDK declares that peer, and their installed JavaScript contains **0** legacy animation
engine imports/references under the recorded search patterns. The only application animation import
is the root `provideAnimationsAsync()` path; no authored animation triggers or `animate.enter/leave`
bindings were found. These are static contract findings, not post-removal runtime acceptance.

Material's actual select uses CSS keyframes and an `animationend` completion listener. Its shared
animation helper imports only CDK layout and Angular core, honors explicit disabled-animation DI,
and detects `prefers-reduced-motion`. The live template census finds selects, slide-toggle,
checkboxes, radio groups/buttons, form fields/errors, icons and toolbar; no Material menu, tooltip,
dialog or snack-bar is used. Date/time controls are now the independent UI5 adapter. Native alert
feedback and existing exported-calendar behavior remain part of the later interaction checks.

**Compared paths / recommendation.** Remove the unused legacy provider and then its package, only
if build/runtime independence and real keyboard/completion/reduced-motion checks pass. Keep the
existing Material CSS and UI5 behavior; do not replace their animations. `animate.enter/leave` is
appropriate for authored animations, but none requires migration here, so adding it has no justified
application target. Temporary retention is the fallback if independence or interaction fails, with
the exact blocker and removal trigger recorded. The historical A4 blanket-overlay premise in (d.3)
is not evidence that Material `22.2.6` needs an overlay rewrite.

**Evidence / remaining gate.** New, separate evidence is under
`.git/duely-batch-20261201/kl20/`: `runtime-assessment.json`, `dependency-tree-baseline.json` and
`control-contract.json`, with their scanner scripts. Both scans ran with `--network none`; existing
UI5 evidence and the preview were preserved. No install, build, lint, unit or browser gate was rerun
at this assessment-only checkpoint; the prior 392-by-three and 29+28 UI5 results remain historical,
not a claim about the proposed removal. The provider-path decision is now required before source
changes and the targeted/full Docker acceptance battery. The position map also corrects its stale
32-task marker: its former AHEAD list contained 20 PROPOSED IDs; KL20 moving to NOW leaves 19.

**Provider-path decision:** the user selected "Remove legacy path (Recommended)" in the KL20 decision
question. This authorizes removal conditional on the recorded independence/interaction checks,
preserving Material/UI5 behavior and leaving the result uncommitted for acceptance. The root provider
and direct package/lock entry are removed; offline prune removes exactly one installed package, and
preflight proves no unrelated manifest/lock drift. A new real-root-provider unit guard rejects both
legacy and no-op engine registration; it fails against the original `BrowserAnimations` provider as
expected. Eight focused browser cases cover language, motion preference and desktop/phone emulation.
The acceptance results are recorded separately after the final gates.

<a id="kl20-impl"></a>
##### KL20 — Approved removal delivery and final Docker verification (2026-12-01)

**State at verification:** implemented and verified, awaiting the user's acceptance. Approval selected
removal, not replacement animations; this verification record did not authorize a Git step or successor.
The starting checkpoint is `137d86f734d48db24feb6ddfb6199d3938a52a48`.

**Delivered:** `client/app/app.config.ts` no longer imports or supplies `provideAnimationsAsync()`;
`package.json` and `package-lock.json` lose only the direct animations dependency and its installed
package entry. Platform-browser's optional-peer metadata is preserved. Material CSS, reduced-motion
handling, UI5 runtime, authored styles and product form/export semantics are unchanged. The root-shell
spec adds one actual-provider regression (392 → **393** tests), confirmed red with the original
`BrowserAnimations` provider (expected exit **1**) and green after removal. Eight new browser cases
exercise selects by keyboard, overlay completion/removal and restored focus, native motion preference,
slide-toggle/checkbox/radio state, saved settings, UI5 timed/date-only popups and weekly COUNT exports.
Existing full-suite cases also cover localized validation/native alert feedback and blocked exports.

**Isolated identity:** the final image is `duely-kl20:final`,
`sha256:822fc8217fda3580cf3c806c6c835e424ed0681f6d41662a63a059cd29b32f82`, derived from the retained
`duely-ui5:verified` image. `Dockerfile.candidate` copies approved client/spec/manifests and runs
`npm prune --offline --ignore-scripts --no-audit --no-fund`; exactly one package is removed. This is
an offline removal verification, **not a new clean-install or registry audit**. Final preflight rejects
unrelated manifest/lock drift; continuation verification hashes **145** source/config inputs against
the image. All execution uses private image dependencies/output and `--network none`.

| Final gate | Result |
| --- | --- |
| App/server/Electron/spec TypeScript + E2E file-list type-check | five exits **0**; strict-null TS2322/TS2531 count **0** |
| `npm ls --all` | exit **0**, no dependency problems, animations package absent |
| `npm run lint` | exit **0**, **0 errors / 6 warnings** (formerly 7); only the animation-provider warning leaves |
| `npm test`, UTC / Europe/Berlin / America/New_York | three exits **0**, **26 files / 393 passed / 0 failed** each |
| Production Electron/server distribution builds + production stats probe | three exits **0**; no legacy animation/provider inputs |
| Development probe build, isolated `/tmp/kl20-development` | exit **0** |
| Full production Chromium suite, retries 0 | exit **0**, **37/37** (29 existing + 8 KL20) |
| KL20 production repeat, `--repeat-each=2`, retries 0 | exit **0**, **16/16** |
| Full development Chromium suite, retries 0 | exit **0**, **37/37** |

**Explained deltas / preserved failures:** initial browser capture was **29 passed / 8 failed** in the
new fixture because it selected the wrong language by option order. A typeahead attempt also left the
select open; explicit label lookup followed by Home/ArrowDown/Enter now verifies the intended choice
and closure without timing sleeps or synthetic completion events. The weekly fixture explicitly clears
other default weekdays, and its all-day end is selected before asserting exclusive `DTEND`; no product
behavior or calendar oracle was changed. The baseline collector's first attempt expected the wrong
stats path; the correction reads `browser-stats.json` and preserves the earlier logs. All stopped/red
attempts remain in evidence, not acceptance totals. The unit logs retain **114** jsdom icon-retrieval
messages per host; these are harness noise, not failed tests. The three CommonJS notices remain
`file-saver`, `deepmerge`, `moment-timezone`; no warning rule, budget or assertion was weakened.

**Artifact independence:** production JS/CSS output is **34 → 32** files and **3,751,183 → 3,677,722 B**
(**−73,461 B**, uncompressed output sum, not transfer size). Four legacy provider/engine build inputs
become **0**; final stats reproduce the candidate metrics. The generated `docs/dep-graph.mmd` is refreshed
by the existing Docker-run generator, not hand-edited; it also catches up already-approved UI5/tooling
pins that its stale snapshot omitted. No other dependency is changed.

**Boundary / preservation:** desktop/phone runs are Chromium emulation, not Safari/iOS or real-device
support. English/light and German/dark are the new motion matrix; existing UI5 cases cover both themes
in both languages. No fresh Electron GUI launch/deb packaging, Firefox/WebKit, the full visual or
accessibility claim of KL36, online install/audit or unchanged-config compiler-negative rerun is
included.
The relevant original-provider negative control was run instead. During continuation, **11,935**
pre-existing KL20 evidence and protected `dist/`, screenshot/report/result files stay hash-identical;
all 145 executable inputs stay unchanged. Earlier UI5 evidence and the existing UI5 preview are not
replaced; no KL20 verification container remains running.

**Evidence:** `.git/duely-batch-20261201/kl20/` retains `final-preflight.json`, `final-gates.json` and its
13 child-process logs; `final-browser-gates.json`, both production logs, screenshot/ICS/trace trees;
`baseline-controls.json`, `provider-negative.log`, `baseline-stats.json`, `final-stats.json`,
`artifact-metrics.json`, `final-artifact-contract.json`; `continuation-preflight.json`,
`continuation-gates.json`, development build/browser logs and result tree, with the runner/config files.
These local Git-excluded artifacts are not committed/portable. The maintained execution summary is in
[Testing Guide §4](TESTING_GUIDE.md#kl20-verification). Historical failing-name files and baselines were
not overwritten. Acceptance occurred before KL21/KL22 opened; the later combined Git request is recorded
below. At this delivery checkpoint all 19 AHEAD tasks stayed PROPOSED.

**Acceptance (2026-12-01):** the user stated, "I accept KL20, please proceed with KL21 an if possible
with KL22 in parallel." KL20 is accepted; its implementation/evidence remain uncommitted because no
new Git request was made. Only KL21 and KL22 are opened, with their own decision gates retained.
The earlier verification counts, image identity and artifacts remain the accepted KL20 checkpoint;
this acceptance/position-map update changes documentation only.

<a id="kl21"></a>
#### KL21 — Repair meaningful test-harness/deprecation gaps
- **Status:** ACCEPTED (2026-12-01); real-provider implementation and Docker harness gates complete; committed as `76be4a6`; push authorized. **Owner:** coordinator. **Needs:** KL06 and compatible framework/runner versions.
- **Sources:** (b.2/b.14), (c.7); icon providers, router specs and storage mocks.
- **Decision gate:** Choose real icon-provider coverage versus a focused explicit double; ask before runner upgrades/workaround removal. Reconsider old spec-edit restrictions.
- **Scope:** Replace RouterTestingModule with supported testing APIs. Prove registration/rendering rather than silence stderr; warnings are not production defects. Reproduce async-arrow/mock-hoisting through the Angular builder and remove helpers only when fixed. Warning identities matter, not old totals; saveAs autoBom belongs to KL31.
- **Exit/evidence:** Assertions remain meaningful, SVG/router behavior is covered and runner workaround removal is demonstrated or explicitly held upstream.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or harness/runner choices; explain the needed response.
- **Commit:** Accepted tests and documented upstream hold committed with KL20/KL22 as `76be4a6` on 2026-12-01 under the explicit current-state Git request.

<a id="kl21-assessment"></a>
##### KL21 — Approved harness assessment and installed-runner reproduction (2026-12-01)

The user explicitly approved KL21 after accepting KL20. Four legacy smoke-test harnesses still import
`RouterTestingModule` (About, App, NotFound, Settings); the separately accepted routed/rendered guards
already use supported router providers and must retain their assertions. The accepted KL20 baseline
is 393/393 units on three hosts and six named lint warnings. Icon registration/rendering is a harness
coverage decision, not a demonstrated production icon defect or permission to mute stderr.

A two-case probe ran through the actual Angular unit-test builder in `duely-kl20:final`, offline,
using only that container's temporary probe specs. Correct top-level `vi.hoisted`/`vi.mock` plus an
async arrow still fails with the top-level-scope diagnostic (**exit 1**); the equivalent async function
declaration passes (**exit 0**, one test). The installed runner workaround therefore remains required;
no runner/dependency upgrade or storage-helper removal is selected. Evidence is separate under
`.git/duely-batch-20261201/kl21/`: `assessment.cjs`, `assessment.json`, `hoisting-arrow.log` and
`hoisting-declaration.log`. Existing product/spec inputs and KL20 evidence were not changed by these
probes. KL22's independent probe ran concurrently in its own container and evidence mount.

**Selected choice (2026-12-01):** the user selected **Real provider (Recommended)**. Use the real
bundled icon initializer/registry and rendered SVG/path assertions in the affected harnesses, without
registry doubles or stderr suppression. Supported router replacements are within KL21's approval;
old institutional fixtures, accepted rendered assertions, lint rules and `saveAs` semantics stay intact.
The reproduced installed-runner hold remains; no blanket spec modernization or dependency upgrade
is authorized. Implementation is now verified below; shared builds remain serialized.

<a id="kl21-impl"></a>
##### KL21 — Meaningful harness delivery (2026-12-01; accepted)

The four legacy smoke fixtures now use `provideRouter([])`; their separately accepted real-route,
redirect, delayed-translation and rendered assertions remain intact. About/NotFound/Settings only
change those legacy router registrations. App's basic fixture and the four nested appointment-form
fixtures use the actual `provideDuelyIcons()` initializer. No product source, dependency, lint rule,
storage async helper, `saveAs` argument or institutional fixture changes for KL21.

The new `shared/icons/icon.provider.spec.ts` tests all **eight** catalog entries through the real
initializer, namespace, registry and Material SVG rendering: `viewBox`, namespace/name and exact
path data, with no HTTP providers or icon doubles. It checks missing/default/unrelated namespaces
explicitly. The App shell now checks its actual settings SVG/path, and four new nested-form cases
cover rendered chevrons, add/remove and nested icons. These are meaningful assertions, not log muting.

Offline image `duely-kl21:implementation` is
`sha256:e29f6e7a3728c3f988ea5ec26d27153a32c528470fa462f13168d6ece604f7a0`, derived from the accepted
KL20 dependencies with only client test source changed. Docker results:

| Gate | Actual result |
| --- | --- |
| Focused shell/provider/nested fixtures | exit **0**, **68/68**, six files |
| App/spec `tsc --noEmit` | two exits **0** |
| `npm run lint` | exit **0**, **0 errors / 2 warnings**, only the unchanged storage `saveAs` advisories |
| Full units: UTC / Europe/Berlin / America/New_York | each exit **0**, **27 files / 401 passed / 0 failed** |
| Positive icon-retrieval messages | **0** in each full run, previously 114 at KL20; no suppression |
| Registration-disabled negative control | expected exit **1**, registration and SVG tests both fail (2F/2P); source restored |
| Protected artifacts | **12,034** pre-existing KL20/dist/report/result/screenshot files hash-identical |

The eight new assertions/tests explain **393 → 401** units. The first focused attempt was **65P/3F**:
new fixture tests changed OnPush fields imperatively or left recurrence at NEVER, so the intended
controls were not rendered. The corrected tests use the rendered toggle/add buttons and an active
recurrence; no product behavior or accepted oracle changed. That failed log remains separate.

The correctly top-level mock/async-arrow probe still fails through the installed Angular builder;
the declaration form passes. This upstream hold is explicitly retained, with no runner upgrade or
storage-helper removal. Evidence under `.git/duely-batch-20261201/kl21/` retains the assessment pair,
the first focused failure, and `run-2/implementation-{preflight,gates}.json` plus every final/negative
log. Local evidence is Git-excluded, not portable. At this delivery checkpoint KL21 was verified but
not yet accepted or committed; only separately approved KL22 continued, and shared lifecycle/build
gates did not expand KL21's scope. The subsequent acceptance and combined Git checkpoint are below.

<a id="kl22"></a>
#### KL22 — Harden build-process termination and diagnostics
- **Status:** ACCEPTED (2026-12-01); selected lifecycle and all scoped Docker gates complete; committed as `76be4a6`; push authorized. **Owner:** coordinator with separate KL22 assessment/regression-design agent. **Needs:** KL01.
- **Sources:** (b.8); scripts/build.mjs disposal/signal and child-close handlers.
- **Decision gate:** Agree successful/rejected disposal, repeated-signal and signalled-child exit behavior before changing it.
- **Scope:** Handle disposal rejection without unhandled promises; retain child signal diagnostics and ensure failed/signalled builds never report success. Correct adjacent misleading comments only within scope.
- **Exit/evidence:** Docker tests demonstrate normal watch shutdown, deliberate disposal/signal failures and unaffected one-shot builds.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval, exit-contract choices or reproduction blockers; explain the needed response.
- **Commit:** Accepted lifecycle fixes, regression source and durable records committed with KL20/KL21 as `76be4a6` on 2026-12-01 under the explicit current-state Git request.

<a id="kl22-assessment"></a>
##### KL22 — Approved parallel lifecycle assessment (2026-12-01)

The user approved proceeding with KL22 where parallel work is feasible and then explicitly asked,
"Maybe you can start a second agent working on KL22 while you are working on KL21?" A separate
read-only agent took the lifecycle analysis/regression-design scope; coordinator-owned provisioning,
documentation and build gates remain serialized. KL21's test-harness source and KL22's
`scripts/build.mjs` path are disjoint; neither task authorizes dependencies or another register task.

The baseline offline probe in `duely-kl20:final` demonstrates that a deliberate rejected disposal
escapes the original async signal handler (exact handler evaluated with controlled contexts; **not**
a full watch-process reproduction). The actual build orchestrator, with only the Angular child-close
event injected as `(null, 'SIGTERM')`, exits **1** without printing success but reports only
`exited with code null`, losing the signal. These are negative diagnostic observations, not fixed
behavior. Separate evidence under `.git/duely-batch-20261201/kl22/` contains `assessment.cjs`,
`assessment.json`, `child-signal-preload.mjs` and `signalled-child.log`. No build-script source changed.

The independent agent also identifies by inspection: signal handlers are installed only after the
initial build; created watch contexts can escape cleanup on later startup/static failure; repeated
signals can start overlapping disposal. Its regression design includes real SIGINT/SIGTERM watch
shutdown, rejection with all contexts attempted, early child cancellation/forwarding, repeated signals,
partial startup failure and one-shot artifact/layout parity. These additional cases have not yet been
reproduced. The adjacent "in-process" CLI comment is inaccurate: the script spawns a child directly.

**Selected contract (2026-12-01):** the user selected **Graceful then force (Recommended)**. Preserve
exit **0** after successful established-watch shutdown; disposal/build/independent signalled-child
failures return **1**, naming each relevant cause. Initial-build cancellation returns **130/143**
(SIGINT/SIGTERM), forwards the signal to the active Angular child and never prints success, even if
the child traps cancellation and exits zero. Attempt every created context exactly once; cleanup
rejections and synchronous throws must not escape. A second signal during pending shutdown forces
**130/143** according to that signal, diagnoses escalation and terminates any live child. Forced exit
overrides failure; otherwise genuine failure overrides cancellation. There is no automatic timeout;
the second signal is the escape mechanism. Source implementation remains coordinator-owned; the
second read-only agent supplies process-level test details while KL21 implementation proceeds.

<a id="kl22-impl"></a>
##### KL22 — Lifecycle delivery and serialized verification (2026-12-01; accepted)

`scripts/build.mjs` now installs signal handlers before initial work and centrally owns created
esbuild contexts and the live direct Angular child. Contexts register before watch/rebuild awaits;
a completion barrier captures late creation after cancellation. Cached disposal attempts capture
rejections and synchronous throws; all created contexts are attempted and settled. Failures throw
into the lifecycle rather than bypassing cleanup. Child signals, numeric/spawn failures and the
output leg are diagnosed; a cancelled child exiting zero cannot resume a successful build. The
adjacent CLI comment correctly describes a direct subprocess, not an in-process build.

Successful established-watch shutdown returns **0**; initial cancellation returns **130/143**;
genuine build/cleanup/independent-child failure returns **1**. The second signal forces its own
**130/143**, starts any unattempted known disposals, SIGKILLs and reaps the live child without waiting
for stuck cleanup. Forced escalation wins over failure; otherwise failure wins over cancellation.
No automatic timeout or dependency, build-option, output-layout or manifest change is introduced.

The new portable `scripts/build.spec.mjs` uses native `node:test` and actual orchestrator subprocesses.
A test-only ESM preload substitutes esbuild operations and the Angular executable; OS signals,
child PIDs and child termination remain real. Event/release acknowledgments control late creation,
partial startup, synchronous/rejected/pending disposal, independent child signals/nonzero/spawn
failures, trapped-zero cancellation and repeated-signal force. No extracted-handler/VM-only check
is counted as final lifecycle proof. Run it inside the Docker toolchain with
`node --test scripts/build.spec.mjs`.

Combined offline image `duely-kl2122:final` is
`sha256:1da21811ea84116e46492bf6994139af1019360b01cd75518cbcd27c5e1753d2`, derived from the accepted
KL20 dependencies plus KL21 tests and KL22 script/tests. Shared provisioning and gates ran serially.

| Gate | Actual result |
| --- | --- |
| Native process regressions | exit **0**, **39/39**, no skipped/cancelled tests |
| Original lifecycle negative control | expected exit **1**, **3F/0P**: early signal, partial-context cleanup, independent child signal |
| Real esbuild + Angular established watch, SIGINT / SIGTERM | exits **0 / 0**, both Node contexts watching before each signal |
| Development all / server / Electron, baseline vs candidate | six successful executions; **85 / 83 / 85** files with identical paths and SHA-256 bytes |
| Production all / server / Electron, baseline vs candidate | six successful executions; **94 / 46 / 48** files with identical paths and SHA-256 bytes |
| Combined units (UTC) | exit **0**, **27 files / 401 passed / 0 failed**, no icon retrieval errors |
| Four project type-checks, dependency tree, lint | all exits **0**; lint **0 errors / 2 unchanged storage warnings** |
| Final production server build / Chromium full suite | exits **0 / 0**, **37/37**, retries **0** |
| Source parity / preservation | **147** source/config hashes match; **12,055** earlier protected artifacts unchanged |

The first injected lifecycle run was **34P/2F**: immediate parent exit after SIGKILL left the child
as an orphan/zombie under a non-reaping container PID 1. The fix waits only for the killed direct
child's exit/reaping event before the forced parent exit, not for stuck context disposal. Both
no-orphan force cases then pass; three additional first-signal/one-shot/multiple-failure guards bring
the suite to 39. The original failed run remains evidence. Final real-build gates additionally use
Docker `--init`; the corrected injected no-orphan cases already passed without it.

**Evidence:** `.git/duely-batch-20261201/kl22/` retains assessments, both injected regression runs,
`final-preflight.json`, `final-gates.json`, `final-output-parity.json`, every baseline/candidate and
watch/type/lint/unit/browser/negative log, browser result tree and runner/config sources. These are
local Git-excluded artifacts, not portable. The new native regression source is included in the
authorized combined checkpoint.
Earlier KL20/KL21/UI5 artifacts and the existing UI5 preview remain intact. No fresh install/audit,
Electron GUI/package, non-Chromium/real-device support, accessibility, full visual or new stats claim
is made; the unchanged E2E compiler file-list and development-browser gates are not rerun. KL21's
three-zone units and KL20's accepted development/motion evidence remain their own checkpoints.

**KL21/KL22 acceptance and combined Git authorization (2026-12-01):** the user stated, "I accept your
results. Please commit and push the current state." This accepts both delivered results and authorizes
one combined checkpoint containing the 16 modified tracked files and two new regression specs present
at that request: KL20's provider/package/browser/dependency-graph changes, KL21's real-provider/router
tests, KL22's lifecycle implementation/regressions, and both maintained documents. Local Git-excluded
evidence and personal notes remain outside the commit; hooks remain enabled. Push authority covers the
existing `dev-v2` branch on its configured `origin` fork remote, not a direct canonical-repository
push. No successor task is authorized. The original 19-task AHEAD marker became 17 when KL21/KL22
opened and remains 17 after their acceptance.

### Product metadata, localization, theme and accessibility

<a id="kl23"></a>
#### KL23 — Calendar metadata defaults and blank-PRODID behavior (2026-12-02)

- **Status:** ACCEPTED 2026-12-02 and committed as `4158ed2`. **Owner:** coordinator. **Needs:** KL06,
  satisfied. **Authorization:** 2026-12-02 — "Please continue working on Tasks ... I approve that you
  start working on the next logical Task"; KL23 was selected as that task because its prerequisite was
  met and KL24 depends on it. **Acceptance:** 2026-12-02 — "I accept the KL23 calendar metadata
  result, please commit." The commit is authorized; the same message opens [KL24](#kl24). No push is
  authorized before [KL32](#kl32) finishes.

**The gate, answered 2026-12-02**

| Question | Answer |
| --- | --- |
| Defaults | **Keep the neutral values** — `Duely` / `//Duely//EN` / `https://duely.example.org`; no institutional, origin-derived or build-time hoster configuration |
| Blank values | **Validate and guard** — Settings requires a visible Name and Product ID, and the export boundary resolves blank/whitespace stored values to the app defaults |
| Legacy stored values | **Leave them untouched** — no migration; a blob that still stores the institution keeps emitting it |
| Calendar URL | **Optional** — a blank value omits the URL property |

**What changed (8 files)**

| File | Change |
| --- | --- |
| `client/app/storage/storage.service.ts` | the three defaults are exported constants; the settings seed uses them and the comment records that stored values are never rewritten |
| `client/app/validation/custom-validators.ts` | `trimmedRequired()` rejects null, empty and whitespace-only text; `Validators.required` would accept `"   "` |
| `client/app/settings/settings.component.ts` | Name and Product ID carry the validator; an invalid submit marks the fields touched and persists nothing; visible values are trimmed on save |
| `client/app/settings/settings.component.html` | `mat-error` with the existing `REQUIRED` copy on the two required fields; the URL is documented as optional |
| `client/app/creator/appointments.service.ts` | one module-level `calendarMetadata()` resolves blank/whitespace Name and Product ID to the exported defaults and drops a blank URL before `ical()` |
| `client/app/settings/settings.component.spec.ts` | blank/whitespace save refusal, corrupt stored blank state, blank optional URL and trimmed reload |
| `client/app/creator/appointments.service.spec.ts` | exact `PRODID`/`NAME`/`X-WR-CALNAME`/`URL` lines for blank, whitespace and trimmed values, including the absence of `sebbo.net` |
| `e2e/app.e2e.spec.ts` | every downloaded production calendar asserts `PRODID:-//Duely//EN`, `NAME:Duely` and the default URL |

**Behaviour now**

- A blank or whitespace-only Product ID exports `PRODID:-//Duely//EN`; a whitespace-only Name exports
  `NAME:Duely` / `X-WR-CALNAME:Duely`. The library's `//sebbo.net//ical-generator//EN` cannot appear.
- A blank URL omits `URL:` only; it is not replaced with a non-resolving default at export.
- The URL default remains `https://duely.example.org`. It still does not resolve; KL23 does not invent
  a deployment URL.
- Saved values are not rewritten. An existing blob that stores `//TU Braunschweig//Duely//EN` or the
  old host keeps exporting it, which is the approved no-migration decision rather than an oversight.

**Gates (`run-2/`, image `duely-kl23:implementation`, network `none`)**

| Gate | Actual result |
| --- | --- |
| Focused unit (Settings + `AppointmentsService`) | exit **0**, **96/96** |
| App / spec type-checks | exits **0 / 0** |
| Lint | exit **0**; **0 errors / 2 unchanged `file-saver` storage warnings** |
| Full units UTC / Europe/Berlin / America/New_York | **27 files / 408 passed / 0 failed** in each |
| Negative control: export fallback removed | expected exit **1**, **2 failed / 82 passed** — the blank and whitespace Product ID guards |
| Production server build | exit **0**; stylesheet **27.32 kB**, initial total **812.89 kB** |
| Production Chromium suite | exit **0**, **37/37**, retries **0** |
| Source parity / preservation | **128** `client`+`e2e` files match the image; **12,191** protected artifacts unchanged |

Run 1 (same image, before the count-parsing fix in the runner) produced the same exit codes; both runs
are retained. The negative control failed on the missing `PRODID:-//Duely//EN` assertion, not on a
compile error.

**Evidence:** `.git/duely-batch-20261201/kl23/` retains `Dockerfile.implementation`,
`implementation-gates.cjs`, `playwright.config.cjs`, the run-1 logs and the final `run-2/` preflight,
gate JSON, every log and the browser result tree. These are local Git-excluded artifacts, not portable.

**Scope boundaries:** no dependency, route, storage key or export-format change; no migration of
stored values; no deployment/hoster configuration; no claim that the default URL resolves. KL24's copy
and legal-instruction decisions remain separate.

- **Commit:** committed 2026-12-02 as `4158ed2` — ten files (eight code/test, this register and the
  Testing Guide); the following docs checkpoint records the acceptance and hash. No push request was
  made.
- **Push hold (2026-12-02):** "I would like to push only after KL32 is finished, so all 'product'
  tasks are in one push." No push happens before [KL32](#kl32) is accepted; commits for each product
  task continue locally and are pushed together once that task lands.

<a id="kl24"></a>
#### KL24 — Confirm Settings copy and correct legal customization instructions
- **Status:** DONE 2026-12-02 ([record](#kl24-impl)). **Owner:** coordinator. **Needs:** KL23 decided on 2026-12-02 without a new configuration route, so no dependency remained; KL23 did not change Settings copy.
- **Sources:** (j.1/j.4/j.5), (j.3 U1–U4); both locale JSON files and legal source.
- **Decision gate:** Approve six Settings values/capitalization and EN/DE legal-hint replacements. Ask whether source customization suffices or a separately scoped hoster feature is wanted; no in-app legal editor exists today.
- **Scope:** Replace nonexistent generated-bundle/editor instructions with approved actionable copy. Preserve names/endonyms/licence names; reconsider Open Source terminology if requested. Keep conflicting historical approval provenance rather than inventing past consent.
- **Exit/evidence:** Approved parity-preserving copy works on cold load/language switch and points to a real customization workflow.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or exact bilingual wording choices; explain the needed response.
- **Commit:** After approval and acceptance, commit locale copy, content guards and related documentation under the commit contract.

<a id="kl24-impl"></a>
#### KL24 — Approved Settings copy and a legal hint that names a real file (2026-12-02)

- **Status:** ACCEPTED 2026-12-02 and committed as `e8485b5`. **Owner:** coordinator. **Needs:** KL23 and
  this task's own copy gate, both satisfied. **Authorization:** 2026-12-02 — "I accept the KL23
  calendar metadata result, please commit. Continue with KL24." **Acceptance:** 2026-12-02 — "I
  accept KL24 - please commit and continue with KL25." The same message opens [KL25](#kl25); no push
  is authorized before [KL32](#kl32).

**The gate, answered 2026-12-02**

| Question | Answer |
| --- | --- |
| Six Settings labels | **Keep them as they stand** — EN `Calendar name`, `Product ID`, `Calendar URL`; DE `Kalendername`, `Produkt-ID`, `Kalender-URL` |
| Legal hint | **Source key plus rebuild step** — name the shipped locale files and the `LEGAL DEFAULT MESSAGE` key |
| Hoster route | **Also propose an override** — the copy ships now; [KL41](#kl41) carries the feature as PROPOSED and unstarted (it was implemented and gated on 2026-12-04 — [record](#kl41-impl)) |
| About terms | **Keep U1–U4** — `Open Source` stays an untranslated loan term; licence name, developer names and endonyms unchanged |

**What changed (3 files)**

| File | Change |
| --- | --- |
| `client/assets/i18n/en.json` | `LEGAL EDIT HINT` now names `client/assets/i18n/en.json`, `client/assets/i18n/de.json` and the `LEGAL DEFAULT MESSAGE` key, then the rebuild step |
| `client/assets/i18n/de.json` | the same instruction in German; no key added or removed, so key parity is unchanged |
| `client/app/i18n-parity.spec.ts` | new `KL24 approved copy` block: pins the six approved label values, requires both locale paths and the key in each hint, rejects `main.bundle`/`static/`, and requires the German hint not to equal the English one |

**Behaviour now**

- `/legal` renders the notice heading, the placeholder notice and, in English, "To publish your own
  legal notice, change the LEGAL DEFAULT MESSAGE text in client/assets/i18n/en.json and
  client/assets/i18n/de.json, then rebuild the app." (KL41 later replaced that sentence with the
  one-file instruction; this paragraph describes the KL24 tree.) The German page renders `Impressum`,
  the German placeholder and the German sentence; both screenshots are in the evidence.
- The old instruction (`static/main.bundle.js`) is gone from both locales; nothing points at a Webpack
  artefact the esbuild pipeline never emits.
- The six Settings labels are unchanged on screen. Pinning them settles the conflicting provenance by
  explicit approval instead of another documentation claim.
- No runtime editor exists. That gap is now [KL41](#kl41), proposed and not started. The legal body is
  still injected with `innerHTML`, so any future runtime source has to answer injection safety first.
  KL41 answered it on 2026-12-04 by reading one deployed file and leaving the sanitizer in place; still
  no editor.

**Gates (`run-3/`, image `duely-kl24:implementation`, network `none`)**

| Gate | Actual result |
| --- | --- |
| Focused copy specs (parity + legal) | exit **0**, **11/11** |
| App / spec type-checks | exits **0 / 0** |
| Lint | exit **0**; **0 errors / 2 unchanged `file-saver` warnings** |
| Full units UTC / Europe/Berlin / America/New_York | **27 files / 411 passed / 0 failed** in each |
| Negative control: retired path restored in the EN hint | expected exit **1**, **1 failed / 4 passed** — the approved-copy guard |
| Production server build | exit **0**; stylesheet **27.32 kB**, initial total **812.89 kB** (unchanged: copy only) |
| Production Chromium suite | exit **0**, **37/37**, retries **0** |
| Real-browser legal copy, EN and DE cold loads | exit **0**, **2/2**; `legal-en.png`, `legal-de.png` |
| Source parity / preservation | **128** `client`+`e2e` files match the image; **12,406** protected artifacts unchanged |

Two iterations are retained rather than hidden. Run 1 failed the focused gate because the English
hint said "…en.json and de.json", which resolves to only one full path for a reader and left the guard
with nothing to match; the copy now spells both paths out. Run 2 passed every unit, type, lint and
build gate but its browser check assumed a seeded `settings` blob, which the app only writes when
Settings is saved; run 3 seeds a language-only blob through `addInitScript`, which `loadSettings()`
completes from the shipped defaults.

**Evidence:** `.git/duely-batch-20261202/kl24/` retains `Dockerfile.implementation`,
`implementation-gates.cjs`, both Playwright configs and the browser spec, the run-1/run-2 logs that led
to the corrections, and the final `run-3/` preflight, gates JSON, every log, both browser result trees
and the EN/DE screenshots. These are local Git-excluded artifacts, not portable.

**Scope boundaries:** copy and guards only. No locale key was added, removed or renamed; no route,
storage key, dependency or export format changed; no Settings label was reworded; no hoster feature is
implemented; no legal-compliance claim is made. [KL41](#kl41) is proposed, not approved — as of
2026-12-04 it is implemented and gated instead, and nothing in KL24's copy changed with it save the
hint KL41 had to reword (see [its record](#kl41-impl)).

- **Commit:** committed 2026-12-02 as `e8485b5` — the two locale values, the parity guard and both
  maintained documents (5 files); this checkpoint records the acceptance. No push before [KL32](#kl32).

<a id="kl25"></a>
#### KL25 — Reconsider the supposedly permanent untranslated document title
- **Status:** DONE 2026-12-02 ([record](#kl25-impl)); verified, awaiting acceptance. **Owner:** coordinator. **Needs:** KL02's relevant browser intent, satisfied.
- **Sources:** (j.3 U5); index.html and bootstrap/translation lifecycle.
- **Decision gate:** Choose static English versus runtime translation and approve EN/DE wording; route-specific titles are separate optional scope.
- **Scope:** If selected, use Angular Title or a supported equivalent on initial language/change, with static fallback and lifecycle cleanup. Otherwise retain as product choice, not architectural impossibility.
- **Exit/evidence:** Browser/Electron title correct after cold load/language switch, or explicit revised retention rationale.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or title scope/copy choices; explain the needed response.
- **Commit:** After approval and acceptance, commit the chosen title feature/tests or revised rationale under the commit contract.

<a id="kl25-impl"></a>
#### KL25 — Runtime route titles with approved copy (2026-12-02)

- **Status:** ACCEPTED 2026-12-02 and committed as `4275813`. **Owner:** coordinator. **Needs:**
  KL02's relevant browser intent, satisfied. **Authorization:** 2026-12-02 — "I accept KL24 - please
  commit and continue with KL25." The same message accepted and committed [KL24](#kl24-impl).
  **Acceptance:** 2026-12-02 — "I accept KL25. Please commit. I approve KL26." The same message opens
  [KL26](#kl26) and authorizes no push before [KL32](#kl32).

**The gate, answered 2026-12-02**

| Question | Answer |
|---|---|
| Static English or runtime translation? | Runtime translation through Angular's `Title` service. |
| Dash and brand? | En dash in both locales, brand first: `Duely – …`. |
| Route-specific titles? | Included, not deferred. |
| Route copy? | Reuse the on-screen page names where they match the approved wording; About and Legal get their own title nouns (`Über`, `Imprint`) and Settings and 404 need new strings. |

- **Approved copy.** EN: `Duely – iCal generator`, `Duely – Settings`, `Duely – About`,
  `Duely – Imprint`, `Duely – Not found`. DE: `Duely – iCal-Generator`, `Duely – Einstellungen`,
  `Duely – Über`, `Duely – Impressum`, `Duely – Nicht gefunden`.

**What changed**

| File | Change |
|---|---|
| `client/app/shared/document-title.service.ts` | New root service: applies the deepest declared `titleKey` on `NavigationEnd`, re-applies on `onLangChange`, and only writes when the table resolved the key (the static fallback is never blanked or replaced by a raw key). |
| `client/app/shared/document-title.service.spec.ts` | Five tests: root title, deepest key, fallback for a route without data, language change, and the no-raw-key/no-empty-title boundary. |
| `client/app/app.routes.ts` | One `data: {titleKey}` per route; keys are identifiers, copy stays in the locale files. |
| `client/app/app.component.ts` | Starts the service once, after `translate.use(...)`; the shell lives as long as the window. |
| `client/index.html` | Static `<title>` becomes `Duely – iCal generator`, documented as the pre-bootstrap fallback only. |
| `client/assets/i18n/en.json`, `de.json` | Five new `DOCUMENT TITLE*` keys each (151 → 156 keys, key sets still identical). |
| `client/app/i18n-parity.spec.ts` | KL25 block pins every approved title and rejects an ASCII hyphen separator returning. |
| `e2e/app.e2e.spec.ts` | Three cases: all five routes in EN, all five in DE, and a live language change without reload. |

**Behaviour.** Cold load and every navigation set the route's title in the active language; a language
change rewrites it without a reload. Because Electron's window adopts the page title, the desktop title
bar follows the same value. Route data is untyped, so the service narrows it before use; `instant()` is
`any` upstream, so its result is treated as unknown and checked with `typeof`.

**Gates (Docker, `--network none`, run-5)**

| Gate | Result |
|---|---|
| Focused specs (parity, title service, shell) | exit 0, 24/24 in 3 files |
| App/spec types | 0/0 |
| Lint | 0 errors / 2 unchanged `file-saver` warnings ([KL31](#kl31)) |
| Full units ×3 hosts | 28 files / 418 passed / 0 failed |
| Negative control | ASCII hyphen in the German Settings title → expected exit 1, 2 failed / 5 passed |
| Production build | exit 0; 27.32 kB stylesheet, 813.91 kB initial total (+1.02 kB) |
| Built fallback | `dist/server/static/browser/index.html` carries `<title>Duely – iCal generator</title>` |
| Production Chromium | 40/40, retries 0 |
| Route titles EN/DE | 2/2 cold loads, per-route JSON evidence plus Settings screenshots |
| Sources/preservation | 130 sources hashed; 12,642 protected artifacts unchanged |

**Attempts.** Run-1 failed lint: `titleKey` read from untyped route data (one error). The first repair
typed that read, but run-2 reproduced the error on the other `any` in the method — `translate.instant()`
— which the second repair casts to `unknown`. Run-3 passed every unit/type/lint/build gate but failed
three browser cases: the new cases called `creator()`, which touches localStorage before any app origin
exists. Run-4 seeded only the language through `addInitScript` and hit one strict-mode ambiguity
(`Deutsch` also matched the country option `Deutschland`); run-5 fixes that with an exact match and is
fully green.

**Evidence.** `.git/duely-batch-20261202/kl25/run-5/` holds the preflight with all 130 source hashes,
the gate JSON, every log, browser results, and `titles/titles-en.json`/`titles-de.json` plus the two
Settings screenshots. Runs 1–4 retain their logs as the attempt history.

**Boundaries.** No route path, guard, storage key, dependency or export byte changed. U1–U4 remain
untranslated by [KL24](#kl24)'s decision. The title is text only: no per-route icons, no `<html lang>`
change, no native window-title API. Three older records that quote the historical
`Duely - iCal generator` measurement keep their dates. The static fallback's hyphen-to-en-dash edit is
the only shipped English string this task changed.

- **Commit:** committed 2026-12-02 as `4275813` — the nine code files plus both maintained documents
  (11 files); this checkpoint records the acceptance. No push before [KL32](#kl32).

<a id="kl26"></a>
#### KL26 — Update date-picker locale when language changes
- **Status:** DONE 2026-12-02 ([record](#kl26-impl)); ACCEPTED and committed as `e874497`. **Owner:** coordinator. **Needs:** KL06 and KL08 where typed-date interpretation matters.
- **Sources:** (i.12.1), (j.2); app.config.ts, DateAdapter and Settings language changes.
- **Decision gate:** Confirm immediate switching and handling of existing ambiguous typed values; never silently reinterpret an appointment.
- **Scope:** Update the active adapter via supported runtime API rather than assume a factory re-resolves. Preserve picked/model dates and drafts.
- **Exit/evidence:** EN→DE→EN without reload, ambiguous typed dates, labels, existing/new forms and exported dates verified; remaining ambiguity explicitly recorded.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or typed-value interpretation choices; explain the needed response.
- **Commit:** After approval and acceptance, commit locale behavior and typed-date/export regressions under the commit contract.
- **Current-source addendum (2026-12-01):** the separately approved [UI5 migration](#ui5-picker-impl)
  replaces Material's DateAdapter with a live UI5 configuration boundary. Its unit guards preserve
  model dates across language changes, and its browser matrix covers cold EN/DE loads. This does not
  constitute KL26's broader EN→DE→EN/draft-ambiguity acceptance; its status remained PROPOSED until
  the 2026-12-02 approval above, and its original DateAdapter sources above are retained as historical
  context.

<a id="kl26-impl"></a>
#### KL26 — A language change drops the draft instead of reinterpreting it (2026-12-02)

- **Status:** ACCEPTED 2026-12-02 and committed as `e874497`. Three client files and two records
  changed; no route, storage key, locale key, dependency or export format moved.
- **Authorization:** 2026-12-02 — "I approve KL26." for the work, then "I accept KL26. please commit."
  for the commit. The decision gate was answered before the first
  edit. The previous round's answers were lost with the session, so the gate was re-asked once, against
  freshly re-read code, and answered again rather than assumed.

**The gate, answered 2026-12-02**

| Question | Answer |
| --- | --- |
| Draft on a language switch | **Reset from model** — discard the uncommitted text, re-render from the model in the new format, and clear `invalid` plus its alert. Nothing is reinterpreted and the model stays the only owner of the value |
| Reach of the live switch | **Component plus settings round trip** — the mounted switch is guarded by unit specs, the app-level flow goes through Settings, and no new product control is added |
| Discard notice | **Silent reset** — no toast, no new locale string, no extra ARIA surface |

**What changed**

| File | Change |
| --- | --- |
| `client/app/shared/ui5-date-picker/ui5-date-picker.component.ts` | `onLangChange` calls `configure(true)`; `clearDraftError()` drops `invalid` and republishes the validator before `syncPicker()` rewrites the text; the theme observer stays on `configure()` |
| `client/app/shared/ui5-date-picker/ui5-date-picker.component.spec.ts` | Three new specs: invalid draft and alert cleared on a switch, EN→DE→EN keeps the same day, a theme change does *not* count as a language change |
| `e2e/app.e2e.spec.ts` | `downloadICS` takes a file name; new `KL26 language switch round trip` case types the same wall clock in EN, DE and EN again and compares the exported lines |
| `docs/2026_KNOWN_LIMITATIONS.md`, `docs/TESTING_GUIDE.md` | This record and the scoped verification section |

**Behaviour**

- A language change is the only event that may drop a draft. `syncPicker()` already re-rendered the
  text from the model, so the defect was that `invalid` survived it: the field showed a valid date next
  to the "invalid date" alert, and the form stayed invalid for a value it no longer held.
- A theme toggle, a `writeValue` and a programme-driven `ngOnChanges` keep their previous behaviour;
  only the language path clears the error.
- Committed values were already safe: the existing spec proves EN→DE reformats `03/27/2032` to
  `27.03.2032` with the model untouched, and the new EN→DE→EN spec pins the round trip.
- The browser case proves the app never reloads (`window.kl26` survives both saves) and that the same
  wall clock exports as the same `DTSTART`/`DTEND` digits in both languages, plus the German
  `valueFormat` and the absence of any alert.

**Gates (Docker, `--network none`, run-4)**

| Gate | Result |
| --- | --- |
| Focused specs (picker boundary, runtime, parity) | exit 0, 41/41 in 3 files |
| `tsc` app + spec | 0 errors / 0 diagnostics |
| Lint | 0 errors / 2 unchanged `file-saver` warnings ([KL31](#kl31)) |
| Full units ×3 hosts | 28 files / 421 passed / 0 failed (UTC, Europe/Berlin, America/New_York) |
| Negative control | draft reset removed → 1 failed / 31 passed, exactly the new draft spec |
| Production build | exit 0; 27.32 kB stylesheet, 814.06 kB initial total (+0.15 kB) |
| Production Chromium | 41/41, retries 0 |
| Focused locale round trip | 1/1 |
| Sources/preservation | 130 sources hashed; 13,008 protected artifacts unchanged |

**Attempts kept honestly**

- run-1: focused 40/41 — the alert assertion ran before change detection
  (`expected <span> to be null`), while the component state was already correct. Fix: an explicit
  `fixture.detectChanges()` in the spec.
- run-2: units, types, lint and the negative control green; browser 40/41 — `SecurityError` reading
  `localStorage` on `about:blank`, because the new describe had no app origin yet. Fix: a `beforeEach`
  that navigates and clears storage.
- run-3: browser 40/41 — the returning creator showed the default appointment (`02.12.2026, 12:00:00`).
  `AppointmentsService` is provided by `CreatorComponent`, so an unsaved appointment cannot survive the
  navigation to Settings. That is pre-existing product behaviour outside KL26; the case now compares
  equivalent appointments and proves the export digits, not unsaved state (see Boundaries).
- run-4: every gate green.

**Evidence:** `.git/duely-batch-20261202/kl26/run-4/` — `implementation-gates.json`, per-gate logs,
`implementation-draft-negative.log`, `browser-results/`, `locale-results/`, image
`sha256:b047324486ef1569eb362bb61798ed95f0dedf68719f884ff04cc7591d80a203`; runs 1–3 retained as attempt
history.

**Boundaries**

- No mounted language switch is reachable in the product: Settings is the only control and saving
  navigates home, so the mounted-switch guarantee lives in the unit specs. Adding a creator-side
  switch was offered at the gate and declined.
- An unsaved appointment is discarded by the navigation to Settings, because `AppointmentsService` is
  component-scoped. Recorded here as observed behaviour; repairing it is not in any approved task.
- Cold EN/DE loads, calendar labels, all-day handling and time zones are unchanged and still covered by
  the existing matrix; this task does not remeasure them.
- **Commit:** Committed as `e874497` after acceptance (5 files); no push before [KL32](#kl32).

<a id="kl27"></a>
#### KL27 — Repair theme, contrast, native color scheme and brand visibility together
- **Status:** DONE 2026-12-01 ([record](#kl27-impl)). **Owner:** coordinator. **Needs:** KL02 and KL18,
  satisfied.
- **Sources:** (i.1–5/i.7), (b.10); theme/layout/palette/global styles, navbar/logo.
- **Decision gate:** Agree contrast target (recommend WCAG 2.2 AA), exact hexes versus tonal palettes, toolbar/logo and destructive red versus accent styling. Red may be deliberate semantics, not a defect.
- **Scope:** Derive approved surfaces/text/on-primary pairs; repair dark shell/cards, field/button/icon contrast, native color-scheme and light logo visibility. Remeasure old contrast numbers; primary alone does not derive every foreground.
- **Exit/evidence:** All eight accents/both modes meet the selected contrast target and approved representative interactions/visibility checks.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or accessibility/branding/color choices; explain the needed response.
- **Commit:** After approval and acceptance, commit coherent theme changes and contrast/visibility evidence under the commit contract.

<a id="kl27-impl"></a>
#### KL27 — Neutral surfaces, the whole primary role per accent, both modes at AA (2026-12-01)

- **Status:** DONE 2026-12-01 and committed with this record. **Owner:** coordinator. Ten client files
  changed; no dependency, route, storage key or export format moved.
- **Authorization:** 2026-12-01 — "I approve that you work on KL27." The decision gate was answered
  before the first edit.

**The gate, answered 2026-12-01**

| Question | Answer |
| --- | --- |
| Contrast target | **WCAG 2.2 AA** — 4.5:1 text, 3:1 large text and non-text graphics |
| Exact hexes or tonal palettes | **Material tonal palettes** |
| Toolbar and logo | **Surface toolbar with the logo swapped per theme** |
| Remove icon | **Follows the accent**; red is not a reserved destructive colour |

**Two root causes, not one palette that needed tuning**

- *The theme stamped one token.* `_theme.scss` overrode `--mat-sys-primary` per accent and left the
  rest of the role at red's values, so dark mode put `on-primary #690100` — a red-palette tone — on
  every accent's primary and measured **1.27:1**. A foreground does not follow a background unless
  something derives it: `on-primary`, `primary-container`, `primary-fixed*`, `inverse-primary`,
  `surface-tint` and `tertiary` all had to move with the accent.
- *Surfaces were raw hexes.* `body { background: #ddd }`, `.card { background: #ffffff }` and the
  Material "fill" field container came from the red palette, so every accent sat on pink-tinted
  surfaces and dark mode kept a light shell around dark content. The surfaces are now chroma-free,
  which is why the field fill is `#e3e3e3` rather than `#f5ddda`.

**What changed** (10 files)

| File | Change |
| --- | --- |
| `client/_palette.scss` | rewritten: `$accents` maps the eight stored names to published palettes, `$text-tone` picks 40 on light and 80 on dark, and 16 `.label-*` rules are emitted. The eight raw hexes, eight background classes and eight `.border-*` classes are gone |
| `client/styles/_theme.scss` | rewritten: a chroma-free neutral base, `duely-accent-role()` and `duely-accent-tokens()` stamping 18 role tokens per accent, and `color-scheme` on `:root` and `[data-theme='dark']` |
| `client/styles.scss` | `body` and the splash screen read surface tokens; the splash swaps logo per theme |
| `client/styles/_layout.scss` | `.card` reads `--mat-sys-surface-container-lowest` and `--mat-sys-on-surface` |
| `client/app/app.component.html` | the inert `color="primary"` is gone; both logo assets live in one `.brand` anchor |
| `client/app/app.component.scss` | toolbar container/text hooks, a hairline border, and a `:host-context([data-theme='dark'])` logo toggle |
| `client/index.html` | `<meta name="color-scheme" content="light dark">`, two splash images |
| `client/app/creator/creator.component.html` | `label-red` → `label-{{storage.getColor()}}` |
| `client/app/creator/appointment-form/appointment-form.component.scss` | palette import removed; `hr` reads `--mat-sys-outline-variant` |
| `client/app/app.component.spec.ts` | asserts both logo variants instead of one |

**The accent identity** (tone 40 light / tone 80 dark, read back from the built CSS)

| Accent | Hex before | Palette now | light `primary` | dark `primary` |
| --- | --- | --- | --- | --- |
| `red` | `#be1e3c` | red | `#c00100` | `#ffb4a8` |
| `green` | `#89a400` | chartreuse | `#326b00` | `#70e000` |
| `blue` | `#0080b4` | blue | `#343dff` | `#bec2ff` |
| `orange` | `#fa6e00` | orange | `#964900` | `#ffb787` |
| `violet` | `#760076` | violet | `#7d00fa` | `#d5baff` |
| `pink` | `#cc0099` | magenta | `#a900a9` | `#ffabf3` |
| `darkgreen` | `#007156` | spring-green | `#006d33` | `#00e472` |
| `darkblue` | `#005374` | azure | `#005cbb` | `#abc7ff` |

- The mapping was measured, not guessed: every published palette's ramp was dumped and the OKLCH hue
  distance computed against each stored hex. The hue-only optimum would have turned `green` into a
  mustard yellow; the final map keeps hue closeness, keeps names plausible and leaves no two accents
  identical. Only four accents have a namesake palette with a matching hue.
- AA is then structural rather than tuned: every tone 40 measures **6.43–6.50:1** on white and every
  tone 80 is the pastel Material uses for a dark `primary`.
- Material's published palettes carry no `tertiary` sub-map, so `mat.theme()` mirrors `tertiary` from
  `primary` — which is exactly why the mixin stamps `tertiary*` too. Otherwise a blue accent would
  still have had a red tertiary.
- The brand mark was not recoloured. `assets/duely.svg` keeps its own `#be1d3c`; the accent is the
  product's palette, the logo is the brand's.

**How it was measured** (images `duely-kl27-before:20261201` and `duely-kl27-after:20261201`;
`node:26-slim`, Node 26.13.1, Playwright 1.65.0, Chromium 158.0.8127.18, 800×900)

- Two images: the before side built from HEAD `fc95e99`, the after side from the working tree. The
  after image's copies of all ten changed files were hashed against the working tree and match, so
  the numbers describe the tree this record is committed with.
- `measure.cjs` seeds `localStorage['settings']` with each theme and accent, loads Creator with the
  appointment form expanded and Settings, and records computed colour, size, text and background
  chain for 17 named samples. `report.cjs` judges them offline against WCAG 2.2 — 1.4.3 at 4.5:1 (3:1
  for large text), 1.4.11 at 3:1 for icons, the field indicator and the brand mark — walking ancestors
  and alpha-compositing the effective background.
- Both runs cover the same matrix: 2 modes × 8 accents × 44 judged samples = **704 rows**. No sample
  group matched nothing and no colour failed to parse in either run; a silent hole counts as a
  failure, not a pass.
- The screenshots (`shots-before/`, `shots-after/`, 32 PNGs each) and PNG pixel samples back the
  computed values in one light and one dark capture: dark shell `#202020`, card `#0f0f0f`, toolbar
  `#0f0f0f`, field `#474747`; light shell `#eeeeee`, card and toolbar `#ffffff`, field `#e3e3e3`; the
  brand region of the light capture contains the red mark after the change and was white-on-white
  before.

**Contrast, before and after**

| Sample | Need | Before | After | Verdict |
| --- | --- | --- | --- | --- |
| `toolbar.logo` | 3 | **1.00** | 6.12 | FIXED |
| `button.filled` / `.icon` | 4.5 / 3 | **1.27** | 6.44 | FIXED |
| `radio.label` | 4.5 | **1.29** | 14.94 | FIXED |
| `footer.link` | 4.5 | **2.10** | 5.55 | FIXED |
| `field.indicator` | 3 | **2.25** | 7.24 | FIXED |
| `accent.section-label` / `button.stroked` | 4.5 | **2.85** | 6.44 | FIXED |
| 9 further samples (`body`, `h2`, `mat-label`, `text-div`, icons, `input.text`, `select.text`, `toggle.label`) | — | pass | pass | unchanged |

- Before: **144 of 704** judged samples failed, and all **16** combinations contained at least one
  failure. After: **0 of 704** fail, worst case **5.55:1** against 4.5. Eight samples were fixed and
  none regressed; seven moved down slightly (`body` 15.46 → 12.70, `h2`/`text-div`/`toggle.label`
  21.00 → 14.94, three of them by 0.05 or less) because the shell is now a token surface rather than
  `#ddd`, and all of them stay far above AA.
- `color-scheme` matches the theme in **16/16** combinations, from **0/16**.
- Exactly one brand mark is visible in **16/16** in both runs — the count was never the defect, the
  1.00:1 contrast was.
- `field.fill` is recorded, not judged: `#e3e3e3` on `#ffffff` measures **1.28:1** (it was `#f5ddda`
  at 1.29:1). The fill is a design surface, not a required boundary — the boundary is the
  `::before` line judged above at 7.24:1 — so it has no WCAG threshold and is reported as an
  observation rather than dressed up as a pass.

**Gates, both sides** (`gates-before.txt`, `gates-after.txt`, offline, same images)

| Gate | Before | After |
| --- | --- | --- |
| production client build | exit 0; `styles-TLKQQXXL.css` 20,949 B / `0c637f9d…` — the KL18 baseline reproduced byte-for-byte | exit 0; `styles-EJJAZWVQ.css` 27.17 kB \| 2.79 kB, initial total 1.03 MB / 219.39 kB, no budget warning |
| lint | 0 errors, 7 warnings | 0 errors, same 7 warnings |
| unit tests | 24 files, **355/355** | 24 files, **355/355**, same 94 jsdom icon-registry errors |
| E2E `--project=server` | 2 failed, 9 passed | **2 failed, 9 passed** — the same two ICS date assertions |

- The two E2E failures are identical on both images (`DTSTART`/`DTEND` for the fixed floating event
  and the bounded daily recurrence). They are date-related and pre-existing, not caused by a
  stylesheet; [KL08](#kl08) owns those semantics and this record does not touch them.
- The only build warnings are the three long-standing CommonJS notices (`file-saver`, `deepmerge`,
  `moment-timezone`), unchanged in count.
- The 704 judged samples belong to KL27's own build (`5d8e6a6`). The typography commit `1e29c40` came
  after it, added two `font-family` rules and no colour, and rebuilt the artifact; the KL18 re-record
  carries those figures. No judged ratio can move.

**What this replaces, and what it does not**

- (i.1)–(i.5) and (i.7) each now carry their measured outcome. (b.10)'s two unused helper families
  were deleted here rather than deferred again, because eight raw hexes could not answer what
  `on-primary` should be; its cleanup condition is met, not pending.
- The KL18 stylesheet baseline is re-recorded under its own heading: KL27 measured against the
  20,949 B / `0c637f9d…` artifact and replaced it with 27,168 B / `99088200…`. The typography commit
  `1e29c40` rebuilt it afterwards to 27,323 B / `410dd7a5…`; that re-record carries the numbers.
- (i.6) (the 8 px scrollbar), (b.9) (the stale `@import` comment), (i.8) (`showWeekNumbers`) and the
  remaining (b.10) cleanup scopes stay with [KL34](#kl34)/[KL36](#kl36); nothing about them changed.
- **Not claimed:** this is measured AA for the sampled pairs on two routes, not a full WCAG
  conformance statement. The six-route × three-viewport × two-theme × two-accent matrix is
  [KL36](#kl36)'s. No screen-reader or accessibility-tree work is included ([KL28](#kl28)); Electron
  was not launched (Chromium is the only verified engine, per [KL02](#kl02-impl)); the two failing E2E
  specs are reported, not fixed.

**Evidence retained** (git-excluded, `.git/duely-batch-20261201/kl27/`): `Dockerfile`, both build logs,
`measure.cjs`, `report.cjs`, `measure-before.json`, `measure-after.json`, the gate logs, the 64
screenshots, the palette/ramp probes and `map-accents.py`.

<a id="kl28"></a>
#### KL28 — Enable meaningful accessibility checks and complete action semantics
- **Status:** DONE 2026-12-02 ([record](#kl28-impl)); ACCEPTED and committed as `5534a82`. **Owner:** coordinator. **Needs:** KL02 and approved accessibility target; coordinate KL29's shared template.
- **Sources:** (c.8), (i.11), relevant (g) tooltip/expansion choices; lint/templates.
- **Decision gate:** Ask about the supported accessibility preset, useful help/tooltips and translated names. Tooltips alone are not accessible names.
- **Scope:** Inventory icon actions; implement names, keyboard/focus/expanded-state semantics and appropriate headers/decorative icons. Enable selected rules without blanket suppression or hiding findings as ignored warnings.
- **Exit/evidence:** Keyboard/browser accessibility-tree behavior verified. Actual screen-reader acceptance is separately labeled if user-assisted. Zero lint findings do not establish overall accessibility.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or standard/help/copy/manual acceptance choices; explain the needed response.
- **Commit:** After approval and acceptance, commit lint/interaction changes and clearly separated automated/manual evidence under the commit contract.

<a id="kl28-impl"></a>
#### KL28 — Enforced accessibility lint, named actions and a page language that follows the UI (2026-12-02)

- **Status:** ACCEPTED 2026-12-02 and committed as `5534a82`. Nineteen client and tooling files changed;
  no route, storage key, dependency or export format moved. **Owner:** coordinator. **Needs:** KL02 and
  the approved accessibility target; the shared-template overlap with [KL29](#kl29) is recorded under
  Boundaries. **Authorization:** 2026-12-02 — "Please continue with KL28." The decision gate was
  answered before the first edit. **Acceptance:** 2026-12-02 — "I accept KL28. please commit." No
  successor task was authorized and no push is allowed before [KL32](#kl32).

**The gate, answered 2026-12-02**

| Question | Answer |
| --- | --- |
| Lint preset | **All 11 accessibility rules** — the shipped preset is enabled as it is; no rule is disabled, downgraded or suppressed |
| Section rows | **Chevron button owns it** — the three row divs stop being click targets; the chevron takes the handler, a translated name and `aria-expanded` |
| Names and copy | **Translate all names** — every icon-only control announces a locale string, including the two that carried hard-coded English |
| Evidence | **Automated tree plus keyboard** — Playwright's own accessibility snapshot and keyboard operation; no screen reader was driven and none is claimed |

**What changed**

| File | Change |
| --- | --- |
| `eslint.config.js` | `mergePresetRules(angularEslint.configs.templateAccessibility)` spread into the template block above the existing four syntax rules; nothing overridden |
| `client/index.html` | `<html lang="en">` as the documented pre-bootstrap value |
| `client/app/shared/document-title.service.ts` | `applyLanguage()` writes `getCurrentLang()` onto `documentElement.lang` on every apply (start, navigation, language change); an empty language never writes |
| `client/app/shared/document-title.service.spec.ts` | Three specs (language on start, language after a switch, no write without a language); the TranslateService mock mirrors the library's real `getCurrentLang()` shape |
| `client/app/app.component.html` | Brand and settings links announce `DUELY HOME` / `SETTINGS`; brand images are `alt=""`, the settings glyph is `aria-hidden`, and both links carry a `data-identifier` so specs no longer depend on a translated name |
| `client/app/creator/creator.component.html` | Row click removed; the chevron owns the toggle with `TOGGLE APPOINTMENT` and `aria-expanded`; the remove button is named `REMOVE APPOINTMENT`; icons are decorative |
| `.../recurring-settings.component.html` | Row click removed; chevron named `TOGGLE RECURRENCE` with `aria-expanded`; caption becomes a span |
| `.../advanced-settings.component.html` | The same treatment with the existing `TOGGLE ADVANCED SETTINGS` name |
| `.../alarm-settings.component.html` | `ADD REMINDER` and `REMOVE REMINDER` names |
| `.../appointment-form.component.html`, `client/app/about/about.component.html` | Captions (`FROM`, `TO`, `LICENSE`, `DEVELOPER`, `ARCHITECTURE USED`) become spans; the all-day wrapper stays a `<label>` because it really contains its checkbox |
| `client/styles/_layout.scss` | `.field-row > .field-label` keeps the no-shrink place the appointment form used to give its own labels; the now-dead scoped rule is removed |
| `client/assets/i18n/en.json`, `de.json` | Seven keys each (156 → 163, key sets identical, CRLF preserved) |
| `client/app/i18n-parity.spec.ts` | KL28 block pins all seven names and rejects a German value that only repeats the English one |
| `client/app/app.component.spec.ts`, `client/app/about/about.component.spec.ts` | Toolbar links addressed by `data-identifier`, their names asserted in `expectLabels`; About captions read from `.field-label` |
| `e2e/app.e2e.spec.ts` | KL26's settings selector moves to `data-identifier`; new KL28 describe covers the language and toolbar names across a live switch, every named icon control, keyboard operation of both toggle kinds, and one full accessibility-tree snapshot |

**Behaviour**

- A `<label>` that contains no control is not a caption, and `label-has-associated-control` reported 20 of
the 24 findings. The captions are now spans; the one label that remains wraps its checkbox and keeps
the association.
- Four icon-only buttons had no name at all (both reminder buttons and both creator controls) and
three toggles had no state. Worse than the missing names, the *row* was the click target, so a
keyboard user had no reachable affordance for collapsing anything; the chevron now owns the toggle
and reports `aria-expanded`.
- Two names that did exist were hard-coded English (`Duely home`, `Settings`), so a German user heard
English. Both are locale keys now, and the specs address the links by `data-identifier` instead of
by the name they happen to show.
- Decorative glyphs are `aria-hidden`, so the tree no longer announces an image for every icon.
- The page language is static in `index.html` and then follows the active language at runtime, on
start, on navigation and on a switch. ngx-translate 18 exposes `currentLang` as a ReadonlySignal, not
a string: the first implementation read it, its `typeof === 'string'` guard never matched, and nothing
was written. `getCurrentLang()` is the string accessor the date picker already uses.

**Gates (Docker, `--network none`, run-7)**

| Gate | Result |
| --- | --- |
| Focused specs (shell, About, title service, parity, Creator and the three section components) | exit 0, 84/84 in 8 files |
| `tsc` app + spec | 0 errors / 0 diagnostics |
| Lint | 0 errors / 2 unchanged `file-saver` warnings ([KL31](#kl31)) |
| Effective template rules | 15 at `error`, of which **11** are the accessibility tier (read back from `eslint --print-config`) |
| Full units ×3 hosts | 28 files / 426 passed / 0 failed (UTC, Europe/Berlin, America/New_York) |
| Negative control 1 | `applyLanguage()` removed → exit 1, 2 failed / 6 passed, exactly the two language specs |
| Negative control 2 | one caption put back in a bare `<label>` → lint exit 1 on `label-has-associated-control` |
| Negative control 3 | chevron handler removed and rebuilt → the keyboard case fails on `aria-expanded` staying `true` |
| Production build | exit 0; 27.36 kB stylesheet, 814.92 kB initial total (+0.86 kB) |
| Built document | `dist/server/static/browser/index.html` carries `<html lang="en"` |
| Production Chromium | 43/43, retries 0 |
| Focused KL28 cases | 2/2 |
| Sources/preservation | 130 sources hashed; 13,358 protected artifacts unchanged |

**Attempts kept honestly**

- run-1: focused 84/84 and lint clean, then the harness stopped in its own probe — ESLint 10 reports a
  severity as the number `2`, not the string `'error'`. The probe normalises both.
- run-2: units ×3 and the unit negative control green; the lint negative control never ran because its
  needle matched all three About captions. It is narrowed to the LICENSE caption.
- run-3: everything green until the built-index assertion — the critical-CSS pass adds
  `data-beasties-container` to `<html>`, so the exact-tag regex missed. The regex now pins the
  attribute.
- run-4: browser 42/43. The new language case found a real defect: `<html lang>` stayed `en` after a
  German save because of the ReadonlySignal above, which the mocked unit spec had hidden. Service and
  mock fixed.
- run-5: every real gate green, but the browser negative control reported exit 0 while the chevron
  handler was removed: it had run against the bundle built before the edit. The control now rebuilds
  first.
- run-6: green, but the recorded rule count said 14 because it excluded only one of the four syntax
  rules. run-7 counts the accessibility tier alone and is the record.

**Evidence:** `.git/duely-batch-20261202/kl28/run-7/` — `implementation-gates.json`,
`implementation-template-rules.json`, the per-gate logs, all three negative logs,
`browser-results/` (including the attachment `kl28-aria-tree.yml`), `accessibility-results/`,
`negative-results/`, image
`sha256:2e27f68b44e385693feea4fce37bfd489de4ca23743b5d296d4b6334a1ae8859`; runs 1–6 are retained as
attempt history.

**Boundaries**

- No screen reader was driven. The claim is limited to the accessibility tree the browser computes and
  to keyboard operation; the approved gate answer says exactly that, and zero lint findings are not
  treated as overall accessibility ([KL36](#kl36) owns the final matrix).
- No tooltip, help text or visible label was added. The original decision gate offered help text; a
  tooltip alone is not an accessible name, so the names are real names and nothing else.
- Not remeasured here: contrast ([KL27](#kl27)), focus-visible styling beyond the browser default, and
  the live-region behaviour of the export-issues card. Nothing was found or fixed for them.
- `<html lang>` writes the bare `en`/`de` the locale files use, not a BCP 47 region variant.
- The three row divs are no longer click targets, which also stops a remove click from collapsing its
  own row as a side effect. Survivor expansion and focus after removal were left to [KL29](#kl29-impl),
  which delivered them on 2026-12-03.
- **Commit:** committed 2026-12-02 as `5534a82` — the nineteen code and tooling files; this checkpoint
  records the acceptance. No push before [KL32](#kl32).

<a id="kl29"></a>
#### KL29 — Prevent removal from unintentionally toggling another appointment
- **Status:** DONE 2026-12-03 ([record](#kl29-impl)); ACCEPTED and committed as `c5c7a0d`. **Owner:** coordinator. **Needs:** KL06; the shared-template edits it had to coordinate with [KL28](#kl28-impl) are delivered (2026-12-02).
- **Sources:** (i.12.3); Creator template/component.
- **Decision gate:** Confirm removal should preserve the survivor's expansion and focus context.
- **Scope:** Stop inappropriate propagation or use the approved semantic header; update assertions to approved behavior, not remove them.
- **Exit/evidence:** Multiple-card removal preserves data/form identity, expansion, keyboard/focus context and exported survivors.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or unexpected survivor/focus effects requiring direction; explain the needed response.
- **Commit:** After approval and acceptance, commit the interaction fix and regression guards under the commit contract.

<a id="kl29-impl"></a>
#### KL29 — Removal that removes only its own card, and hands focus to the survivor (2026-12-03)

- **Status:** ACCEPTED 2026-12-03 and committed as `c5c7a0d`. Four files changed: the Creator template
  and component, its spec and the browser case. No route, storage key, dependency, locale key or export
  format moved. **Owner:** coordinator. **Needs:** KL06 and the
  [KL28](#kl28-impl) template, which is delivered: the header row is no longer a click target, so the
  bubbling half of (i.12.3) is already gone. **Authorization:** 2026-12-03 — "Please proceed with
  KL29." The decision gate was answered before the first edit. **Acceptance:** 2026-12-03 — "I accept
  KL29. Please commit the current state." No push is allowed before [KL32](#kl32).

**The gate, answered 2026-12-03**

| Question | Answer | Effect |
| --- | --- | --- |
| What happens to the surviving cards? | *Keep state, focus toggle* | Every survivor keeps its own expansion and its own model; focus moves to the toggle of the card that took the freed position, or to the previous card's toggle when the last card was removed. The existing one-card rule (no remove control) stays. |

The recorded finding had two halves, and they are fixed at different layers. The *bubbling* half —
"the remove button's click bubbles to the card-header toggle, so removing an appointment also collapses
the survivor" — was removed by [KL28](#kl28-impl) when the row stopped being a click target. The
*survivor* half — what a removal leaves behind for the cards that stay — needed a rule, and that rule is
the answer above.

**What changed**

- `creator.component.html`: the header comment records that the chevron is also the focus target, and
  the button gains the `#appointmentToggle` template reference. No binding, label or state moved.
- `creator.component.ts`: `removeAppointment()` now hands focus to
  `Math.min(pos, visible.length - 1)` — the card that took the freed position, or the previous card
  when the last one was removed. `focusCard()` performs the focus in `afterNextRender`, because the
  button that was clicked has already left the DOM by the time the handler returns; the injector is
  injected for that hook. The `visible` array is top-filled by `alignVisibility()` at load and on add,
  so a card that was loaded rather than added cannot render collapsed while its neighbours are open.
  The splice is unchanged and still cuts the state array at the removed position.
- `creator.component.spec.ts`: three new specs and an extension of the existing add/remove/collapse/
  reopen spec — survivors keep expansion, model identity and rendered text after a middle removal; a
  collapsed card stays collapsed when its neighbour is removed, and only the survivor is exported; focus
  walks back when the last card goes; a card that was loaded rather than added still gets its state. The
  pre-existing assertions are kept, not weakened.
- `e2e/app.e2e.spec.ts`: a `KL29 removal of one appointment` block with two cases — three filled cards,
  remove the middle one, read back the expansion, the rendered text, the focus and the downloaded
  calendar; and a keyboard-only removal of the last card.

**Behaviour, stated plainly**

- Removing a card removes that card. Surviving cards keep their own expanded/collapsed state and the
  appointment they were showing; no survivor adopts the removed card's text or controls.
- The removed card's remove button no longer exists, so focus cannot stay on it: it moves to the
  chevron of the card that now occupies that position, or to the previous chevron when the last card
  was removed. The next Tab continues from there.
- The one-card rule is unchanged: with a single appointment there is no remove control at all.
- The exported calendar contains the surviving appointments and nothing else.

**Gates (Docker, `--network none`, image `sha256:10d9b3d2...`)**

| Gate | Result |
| --- | --- |
| Focused specs (Creator plus the three form components, 4 files) | 53/53 passed |
| Lint | 0 errors, 2 unchanged `file-saver` warnings |
| Application and spec type-check | 0 errors / 0 errors |
| Units on UTC, Europe/Berlin and America/New_York | 429/429 passed on each host |
| Production build | 0 errors; the shipped document still carries `<html lang="en"` |
| Full Chromium run | 45/45 passed, retries 0 (43 accepted + 2 KL29) |
| KL29 focused browser run | 2/2 passed |
| Protected artifacts | 13,877 files unchanged |
| Source inputs | 130 files hashed against the image and re-hashed afterwards |

**Negative controls, each attributable**

1. *Focus hand-off removed (unit).* Exactly 2 of the 18 Creator specs fail — the middle-removal focus
   assertion and the last-card focus assertion — and the other 16 pass.
2. *Positional cut removed (unit).* Exactly 2 of the 18 Creator specs fail, because the visibility array
   no longer follows the appointments it describes.
3. *Clickable row restored (browser).* Re-adding `(click)` to `.field-row` in the template and
   rebuilding reproduces the recorded finding: the KL29 case fails on
   `rac-appointment-form` count 2 versus 1 because the survivor collapsed when the remove click
   bubbled into its row. The clean production build afterwards restores the bundle.

**Evidence:** `.git/duely-batch-20261202/kl29/run-1/` — preflight hashes, the gate JSON, every gate log,
three browser result trees, the negative-control results and the attached `kl29-survivors.ics`.

**Boundaries.** No route, storage key, dependency, locale key or export format changed; the change is
one template reference, one component method pair and the guards. Focus is asserted through
`document.activeElement` and Playwright's `toBeFocused`, not through a screen reader. The card list is
still tracked by `$index`, which is why the two arrays must stay index-aligned — the new
`alignVisibility()` keeps that invariant at the two places cards appear, and neither array is replaced
by a copy. `afterNextRender` was chosen over a timer so the focus call is ordered after the DOM write;
KL30's picker retention did not touch this path.

**Commit:** committed 2026-12-03 as `c5c7a0d` — the four code and test files; this checkpoint records
the acceptance. No push before [KL32](#kl32).

<a id="kl30"></a>
#### KL30 — Reassess the chosen time picker before adding a dependency
- **Status:** DONE 2026-12-03 ([record](#kl30-impl)); ACCEPTED and committed as `be080e3`. **Owner:** coordinator. **Needs:** KL02/KL08, KL12 if needed and KL20's Material contract.
- **Sources:** (i.10/i.4); appointment/alarm time inputs.
- **Decision gate:** Compare repaired native inputs, a supported first-party Material picker if available and prior ngx-mat-timepicker choice. Check peers/maintenance/security/locales/accessibility/payload; ask whether to replace and include alarms.
- **Scope:** Implement only the selected controls/dependency scope; the old choice is not an automatic installation command. Retaining native inputs is valid if safer benefit is not demonstrated.
- **Exit/evidence:** HH:mm/wall clocks, keyboard/touch/locales, validation, model/export equality and offline Electron verified.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or picker/package/scope choices; explain the needed response.
- **Commit:** After approval and acceptance, commit selected controls/dependencies/guards or revised native retention under the commit contract.

<a id="kl30-impl"></a>
#### KL30 — The approved UI5 picker is retained, and the stale citation is corrected (2026-12-03)

- **Status:** ACCEPTED 2026-12-03 and committed as `be080e3`. One new spec and record corrections only:
  no product file, dependency, lockfile or config moved. **Owner:** coordinator. **Needs:** KL02/KL08,
  KL20's Material contract and the [UI5 picker migration](#ui5-picker-impl), all delivered.
  **Authorization:** 2026-12-03 — "Work on KL30 next." The decision gate was answered before the first
  edit. **Acceptance:** 2026-12-03 — "I accept KL29, please commit and proceed with KL32." KL29 was
  already committed as `c5c7a0d`, so the only uncommitted work the instruction could reach was this
  task; the acceptance is recorded against KL30 and the commit is labelled KL30. No push before
  [KL32](#kl32).

**The gate, answered 2026-12-03**

| Question | Answer | Effect |
| --- | --- | --- |
| Replace the time control, or retain it and prove it? | *Retain UI5, record why* | No control change and no dependency. The stale (i.10) citation is corrected, the retention is recorded with its reason, and the retained control's time behaviour is proved where the exit criteria point. |

Three facts drove the answer. All were checked in the installed tree with the network off:

- The (i.10) text — start/end remain `<input matInput type="time">` at
  `appointment-form.component.html:51,72` — describes a file that no longer exists in that shape. The
  separately approved [UI5 picker migration](#ui5-picker-impl) replaced those rows: each boundary is
  one `rac-ui5-date-picker`, binding `ui5-datetime-picker` when timed and `ui5-date-picker` with
  `dateOnly` in all-day mode. `client/` contains no `type="time"` at all.
- A first-party picker *is* available: `@angular/material` 22.2.6 declares a `./timepicker` export
  (`MatTimepicker`, `MatTimepickerInput`, `MatTimepickerToggle`, `MatTimepickerModule` and a test
  harness) with no experimental or deprecated marker in its typings, and it needs no new dependency.
  Adopting it would still be a behaviour change rather than a repair, and the shipped control already
  meets the exit criteria.
- Alarms have no time-of-day input to extend: they carry a relative delay in minutes, hours, days or
  weeks. The "include alarms" half of the gate had nothing to attach to without inventing a feature.

**What changed**

- `creator.component.spec.ts`: one new spec, `verifyRetainedTimeControl()` — both timed boundaries mount
  the UI5 datetime element, no native `type="time"` or `type="datetime-local"` input exists anywhere in
  the rendered creator, and switching all-day on swaps in the date-only element and back. The control
  the decision retains is now pinned by a test rather than by a comment.
- `docs/2026_KNOWN_LIMITATIONS.md`: (i.10) is corrected and resolved rather than deleted, so the stale
  claim and its replacement are both readable; its RISK line says what remains unmeasured; the
  remediation row and the UI schedule point at this record.
- `docs/TESTING_GUIDE.md`: the scoped-verification section records the gates below.

**Behaviour, stated plainly**

- Nothing a user sees changes. Start and end stay one UI5 picker each, date and time in the same
  control, and all-day stays a date-only control.
- The parked `ngx-mat-timepicker` choice is superseded rather than forgotten: it was never installed,
  and the control that replaced the native inputs was approved separately and already covers the
  locale, keyboard, touch and export requirements this task asked for.

**Gates (Docker, `--network none`, image `sha256:6267a344...`)**

| Gate | Result |
| --- | --- |
| Focused specs (Creator, picker and runtime, recurrence, alarms; 5 files) | 82/82 passed |
| Lint | 0 errors, the 2 unchanged `file-saver` warnings [KL31](#kl31) owns |
| Application and spec type-check | 0 errors / 0 errors |
| Units on UTC, Europe/Berlin and America/New_York | 430/430 passed on each host |
| Production build | 0 errors; the shipped document still carries `<html lang="en"` |
| Full Chromium run | 45/45 passed, retries 0 |
| Retained-control browser subset — `complete UI5` and `UI5 wall clocks` | 14/14 passed (8 locale/theme/viewport matrix, 6 three-host DST and date-only) |
| Dependency surface | `package.json`, both lockfiles, `angular.json` and the configs byte-identical to KL29 |
| Protected artifacts | 14,004 files unchanged |
| Source inputs | 130 files hashed against the image and re-hashed afterwards |

**Negative control, attributable**

1. *Native time input added (unit).* Inserting `<input type="time">` into the appointment form fails
   exactly 1 of the 19 Creator specs — the retention spec — and the other 18 pass. The guard cannot rot
   silently back into the control the decision replaced.

**Evidence:** `.git/duely-batch-20261202/kl30/run-1/` — preflight hashes, the gate JSON, every gate log,
including the 14-case retained-control browser run, and both browser result trees.

**Boundaries.** No product file changed: no template, component, style, locale, route or export. No
package was added, removed or upgraded, so the payload is unchanged by construction. Nothing was
packaged or launched either: with the build inputs unchanged, the desktop artifact keeps the state the
[UI5 picker migration](#ui5-picker-impl) and [KL17](#kl17-impl) left it in, and this record does not
re-open them. The browser behaviour was re-measured rather than assumed; the evidence remains
Chromium-only, like the rest of the suite, and "keyboard and touch" is asserted at the matrix and
locator level rather than with an on-device touch stack. Screen-reader judgement stays
[KL36](#kl36)'s. The picker popup is UI5's own component, so it is exercised through the real element
in Chromium instead of being simulated in jsdom.

**Commit:** committed 2026-12-03 as `be080e3` — the retention spec; this checkpoint records the
acceptance. No push before [KL32](#kl32).

<a id="kl31"></a>
#### KL31 — Decide whether FileSaver remains necessary
- **Status:** DONE 2026-12-03 ([record](#kl31-impl)); accepted and committed as `efbc5b4`. **Owner:** coordinator. **Needs:** KL06/KL02, satisfied; KL33's native-save contract is left open and untouched.
- **Sources:** (b.3), (c.7) autoBom, (a.1); web/Electron storage and save flow.
- **Current state (2026-12-02):** the only lint warnings in the application are the two
  `FileSaver.saveAs(textFile, undefined, true)` calls in `client/app/storage/web-storage.service.ts:34`
  and `client/app/storage/electron-storage.service.ts:35`. `@typescript-eslint/no-deprecated` flags the
  boolean `autoBom` argument; the library wants `{autoBom: ...}`. This task owns repairing them or
  justifying a replacement — no other task does, and the count has been 0 errors / 2 warnings since
  KL20.
- **Decision gate:** Compare supported FileSaver options, browser Blob/object-URL download and separate Electron bridge; CJS warnings alone do not prove a defect.
- **Scope:** Preserve filenames, calendar MIME, Unicode/content, BOM policy, user initiation, applicable cancel/errors and URL cleanup. Remove FileSaver/types only after all consumers disappear; no warning-suppression allowlist merely to hide bailouts.
- **Exit/evidence:** Supported-browser downloads and actual ICS bytes verified; deprecated API repaired or replacement justified.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or download/BOM/API choices; explain the needed response.
- **Commit:** After approval and acceptance, commit chosen downloads/guards or supported API repair under the commit contract.

<a id="kl31-impl"></a>
#### KL31 — The download is one first-party function, and FileSaver is gone (2026-12-03)

- **Status:** ACCEPTED 2026-12-03 and committed as `efbc5b4`. Eleven files: three new
  modules under `client/app/storage/`, both storage services and their specs, the Creator spec, the
  end-to-end spec and the two manifests. No route, storage key, locale key, export format or generated
  byte moved. **Owner:** coordinator. **Needs:** KL06, satisfied; KL02's browser target; KL33's
  native-save contract is left open and untouched. **Authorization:** 2026-12-03 — "Please work on
  KL31", after KL32 was accepted and committed. The decision gate was answered before the first edit.
  **Acceptance:** 2026-12-03 — "Please commit KL31. As we touched already the realm of KL33 and so on,
  please continue there with product. The push is posteposed until KL35 is assepted." The same
  instruction commits this task, opens KL33 and moves the push hold from KL32 to KL35.

**The gate, answered 2026-12-03**

| Question | Answer | Effect |
| --- | --- | --- |
| Repair the two `saveAs` calls, replace FileSaver, or record a measured hold? | *Replace file-saver now* | The dependency and its typings leave the manifests, and one first-party function performs the download the Chromium path was already performing. |

**Why the warning was hygiene, not a defect**

Four facts were verified in the built image before the gate was put. Together they made "repair the
call" a non-answer:

- `file-saver@2.0.5` ships `dist/FileSaver.min.js` as CommonJS — `main` only, with no `module` or
  `exports` field — beside `@types/file-saver@2.0.7`. That pairing is why the old suites had to mock a
  package name instead of a module.
- The third `saveAs` argument is the deprecated `disableAutoBOM` boolean, superseded by a required
  `FileSaverOptions.autoBom`. The library reads it only in its `msSaveOrOpenBlob` branch.
- In the branch Duely actually uses — browsers where `'download' in HTMLAnchorElement.prototype`, which
  is every Chromium build — that argument is never read at all: `saveAs` creates an object URL, sets
  `download` and `rel`, clicks after 0 ms and revokes after 40,000 ms.
- Both call sites passed a `text/calendar` blob with no charset parameter, so even the BOM branch's
  regex could not have matched.

So `saveAs(file, undefined, true)` and every repaired alternative produced the same bytes. The warnings
were API hygiene, and the answer was to remove the API rather than the argument.

**What changed**

- `client/app/storage/browser-download.ts` (new): `DOWNLOAD_URL_LIFETIME_MS = 40000` and
  `downloadFile(file)`, which creates the object URL, builds a detached anchor with `download` and
  `rel="noopener"`, clicks it and revokes the URL after that lifetime. The anchor is never inserted into
  the document.
- `client/app/storage/browser-download.spec.ts` (new): three specs pin the boundary — one anchor carrying
  the file's name, a revoke only after the lifetime (checked one millisecond before it and at it), and one
  revoke per overlapping save.
- `client/app/storage/browser-download.testing.ts` (new): a probe that replaces `URL.createObjectURL`,
  `URL.revokeObjectURL` and `HTMLAnchorElement.prototype.click` for a test and records the real `File`s
  it is handed. It captures — rather than schedules — the lifetime timer, so an Angular zone stays stable.
- Both storage services call `downloadFile(textFile)`. The Electron comment no longer claims a Node.js
  filesystem API: it shares this boundary and leaves the native dialog to [KL33](#kl33).
- `creator.component.spec.ts` and the two service specs: the `vi.mock('file-saver')` seam is replaced by
  the probe. That was forced as well as chosen — Angular's unit-test builder rejects `vi.mock` for
  relative imports, which is exactly why the old seam had to name a package. Thirteen assertion sites now
  read `downloads.files` instead of a mocked `saveAs` argument.
- `e2e/app.e2e.spec.ts`: every calendar saved through the shared `downloadICS()` helper and the KL29
  inline save now assert the first three bytes are not `efbbbf`. A new `KL31 download boundary` case
  asserts the default name `duely.ics`, `BEGIN:VCALENDAR` as the first 15 bytes and the exported summary.
- `package.json` / `package-lock.json`: `file-saver` and `@types/file-saver` removed — 13 lines, lock
  entries 949 → 947, regenerated offline with `npm install --package-lock-only --offline` on a copy of the
  manifests so the delta could be read before it was applied.

**Behaviour, stated plainly**

- A saved calendar is named `duely.ics` unless the caller names it, keeps `text/calendar`, and reaches
  the disk byte for byte as UTF-8 with no byte-order mark. That was already true; the suite now asserts
  it instead of inferring it.
- The object URL stays alive for 40 seconds, as the library had it, so a slow save cannot lose its blob
  and a second save inside that window does not revoke the first one's URL early.
- Nothing about the Electron build changes: it still uses the renderer's download. A native save dialog
  remains [KL33](#kl33)'s contract, and this task does not pre-empt it.
- Lint stands at **0 errors / 0 warnings**, the first run with no advisory since KL20 opened the count.

**Gates (Docker, `--network none`, image `sha256:8535d73e...`)**

| Gate | Result |
| --- | --- |
| Focused specs (download boundary, both storage services, Creator, appointment form, locale parity; 6 files) | 53/53 passed |
| Lint | exit 0 and no summary line at all — **0 errors / 0 warnings**, the KL31 exit criterion |
| Application and spec type-check | 0 errors / 0 errors |
| Units on UTC, Europe/Berlin and America/New_York | 433/433 passed on each host |
| Negative control, hand-off removed | expected exit 1, 2 failed / 0 passed |
| Negative control, lifetime set to 0 | expected exit 1, 1 failed / 2 passed |
| Production build | 0 errors; the shipped document still carries `<html lang="en"` |
| Full Chromium run | 49/49 passed, retries 0 (45 accepted + 3 KL32 + 1 KL31) |
| KL31 focused browser run | 1/1 passed |
| Negative control, BOM injected | expected failure, on the byte assertion (`efbbbf`) |
| Manifest and install | no `file-saver` in `package.json`, the lock or `node_modules`; `npm ls --depth=0` clean |
| Protected artifacts | 14,296 files unchanged |
| Source inputs | 133 `client`+`e2e` files hashed against the image and re-hashed afterwards |

**Negative controls, each attributable**

1. *Hand-off removed (unit).* Replacing `downloadFile(textFile)` with `void textFile` in the web service
   fails exactly the two specs in that file and nothing else, because both read the probe's `File`.
2. *Lifetime set to 0 (unit).* Releasing the object URL immediately fails the lifetime spec and leaves
   the other two boundary specs passing.
3. *BOM injected (browser).* Wrapping the blob so it starts with `0xFEFF` fails the KL31 case at
   `expect(bytes.subarray(0, 3).toString('hex')).not.toBe('efbbbf')` and at nothing else.

Each control restores the source and re-hashes it, and the harness compares all 133 source hashes with
the image after the last gate, so a control cannot leak into the accepted tree.

**Evidence:** `.git/duely-batch-20261202/kl31/run-4/` — the preflight hashes, the gate JSON, every gate
log and both browser result trees. Three earlier attempts are kept because each stopped on a harness
defect, not a product gate: `run-1/` because ESLint prints no `N problems` line at all when there is
nothing to report, so my parser recorded `null` and asserted against it; `run-2/` because Vitest omits a
zero segment (`Tests  2 failed (2)`), which the same parser misread as no failures; `run-3/` because the
Playwright config was mounted beside the evidence instead of at the `/evidence` path the argument named.

Those attempts also caught a real defect in my own test before the accepted run. The new browser case
seeded `localStorage` before any navigation, so it ran on `about:blank` and failed with a `SecurityError`.
It now navigates in a `beforeEach` like its siblings, and the image was rebuilt for that edit, so
`run-4/`'s preflight hashes the corrected tree.

**Boundaries.** Chromium stays the only verified engine, like the rest of the suite: Electron is not
launched here, so the shared boundary is proven for the web build and by unit specs for the Electron
service, while the native dialog, its cancel path and its write errors remain [KL33](#kl33). The 40-second
lifetime is asserted with fake timers rather than by waiting. The BOM assertions cover every calendar the
end-to-end suite saves, not every conceivable code path. Chromium's download has no caller-visible
cancel, so cancel semantics are not modelled. No BOM policy is introduced — the policy is UTF-8 without a
BOM, now enforced rather than assumed.

**Commit:** `efbc5b4` (11 files, no push); this acceptance checkpoint follows it. The push hold now runs
to [KL35](#kl35), which is where the batch stops before it ships.

<a id="kl32"></a>
#### KL32 — Reconsider native blocking invalid-input feedback
- **Status:** DONE 2026-12-03 ([record](#kl32-impl)); accepted and committed as `38a8d3e`. **Owner:** coordinator. **Needs:** KL06, KL12 where relevant and KL28 expectations.
- **Sources:** (b.7); Creator validation/save feedback.
- **Decision gate:** Choose focused inline feedback, accessible snackbar or native alert retention; agree dismissal/focus/translations.
- **Scope:** Implement selected feedback without losing drafts or adding a snackbar solely for appearance.
- **Exit/evidence:** Invalid forms never generate/save; feedback, repeated validation, focus, keyboard and EN/DE behavior guarded.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or feedback/copy choices; explain the needed response.
- **Commit:** After approval and acceptance, commit chosen feedback/negative-export guards or retention rationale under the commit contract.

<a id="kl32-impl"></a>
#### KL32 — Invalid input is reported in the page, and focus lands where the fix is (2026-12-03)

- **Status:** ACCEPTED 2026-12-03 and committed as `38a8d3e`. Four files changed: the Creator template,
  its component and both test suites. No dependency, route, storage key, locale key or export format
  moved. **Owner:** coordinator. **Needs:** KL06, KL28's accessible-name and keyboard expectations, and
  the KL10 export-blocker card this reuses. **Authorization:** 2026-12-03 — "I accept KL29, please commit
  and proceed with KL32." The decision gate was answered before the first edit. **Acceptance:**
  2026-12-03 — "I accept KL32. Please commit but do not push. Please work on KL31." The same
  instruction names the successor, so KL32 ends here and KL31 opens separately.

**The gate, answered 2026-12-03**

| Question | Answer | Effect |
| --- | --- | --- |
| How should a refused Save report invalid input? | *Inline card, focus field* | The native alert is removed. The refusal renders the same `role="alert"` card shape the export blockers already use, with the existing translated sentence, and focus moves to the first invalid control — or to the card itself when no native control is invalid. |

Four facts drove the shape of the answer, all verified before the edit:

- The alert was the only `window.alert` in `client/`, on the invalid branch of `generateAndSaveICAL()`.
  The finding's citation (line 70) was already stale; the call sat at line 82.
- The app already owned a themed inline blocker: `exportIssues` renders a `role="alert"` card headed
  "EXPORT NOT POSSIBLE". The invalid path returned before `prepareExport()`, so it never reached it.
- The sentence the alert showed ("You made some invalid inputs. Those are highlighted in the form.")
  is already translated in EN and DE, so the inline card needed no new locale key.
- Both UI5 pickers already announce their own parse errors through `role="alert"` spans, so the new
  card carries the form-wide statement only, not a second copy of a field error.

**What changed**

- `creator.component.html`: a `validationBlocked` card above the export blockers — `role="alert"`,
  `tabindex="-1"`, `data-identifier="validation-blocked"` — carrying the existing `INVALID INPUTS`
  sentence in an `h2`, matching the export card's shape.
- `creator.component.ts`: the invalid branch no longer calls `alert()`. It sets the flag, clears
  `exportIssues`/`exportNotices` so two blockers never compete, marks the view and calls
  `focusFirstInvalid()`. A valid attempt clears the flag before the export plan runs.
  `focusFirstInvalid()` runs in `afterNextRender` and picks the first `input`/`textarea`/`select` inside
  an `.ng-invalid` container, falling back to the card. The component host is injected for that query.
- `creator.component.spec.ts`: the shared invalid-form spec now asserts the card, its `role`, the
  translated sentence, the focus target, that `window.alert` is never called, that a second refused
  attempt keeps one card, and that fixing the field clears the card and lets the export run. The
  catalogue-unavailable spec asserts that an export-plan blocker is not a validation blocker. The spec
  name changed from "shouldn't call saveText..." to what it now proves; every assertion it already had
  was kept.
- `e2e/app.e2e.spec.ts`: the two cases that dismissed a dialog now read the card in both locales, and a
  `KL32 inline validation feedback` block adds three cases — refusal with focus and no download across
  a repeated attempt, recovery to a real download, and the German sentence.

**Behaviour, stated plainly**

- Pressing Save on an invalid form no longer interrupts with an OS dialog. The page shows a themed card
  saying the input is invalid and that the fields are marked, and focus lands in the first field that
  needs attention.
- Nothing is saved while the form is invalid. The block is per attempt: the card disappears on the next
  Save that succeeds.
- A blocked export plan keeps its own separate card. The two never appear together, because a refused
  Save drops the stale plan findings before it reports.
- Drafts are untouched: appointment models are not rebuilt and every field keeps its value.

**Gates (Docker, `--network none`, image `sha256:8c7ec07d...`)**

| Gate | Result |
| --- | --- |
| Focused specs (Creator, appointment form, both storage services, i18n parity; 5 files) | 50/50 passed |
| Lint | 0 errors, the 2 unchanged `file-saver` warnings [KL31](#kl31) owns |
| Application and spec type-check | 0 errors / 0 errors |
| Units on UTC, Europe/Berlin and America/New_York | 430/430 passed on each host |
| Production build | 0 errors; the shipped document still carries `<html lang="en"` |
| Full Chromium run | 48/48 passed, retries 0 (45 accepted + 3 KL32) |
| KL32 focused browser run | 3/3 passed |
| Source assertion | no `alert(` remains in the Creator component |
| Protected artifacts | 14,160 files unchanged |
| Source inputs | 130 files hashed against the image and re-hashed afterwards |

**Negative controls, each attributable**

1. *Focus hand-off removed (unit).* Exactly 2 of the 19 Creator specs fail — the two that drive the
   shared invalid-form helper — and the other 17 pass. The refusal is still reported; only the focus
   assertion fails.
2. *Native alert restored (unit).* Replacing the flag assignment with the old `alert(...)` call fails
   the same two specs, because the guard asserts that no dialog is opened. The source is restored and
   re-hashed after each control.

**Evidence:** `.git/duely-batch-20261202/kl32/run-2/` — preflight hashes, the gate JSON, every gate log
and both browser result trees. `attempt-1/` is kept because the first harness run carried my wrong
expectation for control 1 (one failure instead of two); its product gates were green and its logs name
the two failing specs, so the correction is auditable rather than asserted.

**Boundaries.** The card is not a live region beyond `role="alert"`: it is announced on insertion and
the focus move is the second signal, which is also what makes it work for a keyboard user. The block is
reported per Save attempt and does not clear while the user types, because the Creator holds no form
reference and this task does not add one. Focus prefers a native control, so when only a UI5 picker is
invalid the card takes focus and the picker's own `role="alert"` names that field. Screen-reader
behaviour was not driven; the assertions use `document.activeElement` and Playwright's `toBeFocused`,
and [KL36](#kl36) owns the accessibility matrix. The browser evidence is Chromium-only, like the rest
of the suite.

**Commit:** `38a8d3e` (4 files, no push); this acceptance checkpoint follows it. KL31 was the remaining
product task of the batch at that point, and no push happened before it was authorized separately.

### Desktop saving and scoped cleanup

<a id="kl33"></a>
#### KL33 — Implement Electron saving through a narrow secure bridge
- **Status:** DONE 2026-12-04 ([record](#kl33-impl)); accepted and committed as `5a20ea8`. **Owner:** coordinator. **Needs:** KL06, accepted KL17 runtime, stable export/async outcomes and KL31 contract.
- **Sources:** (f), (c.4), (b.4), resolved (i.9); Electron main, storage/factory, app.config.ts and build script.
- **Decision gate:** Separate native ICS saving from localStorage settings persistence. Choose capability detection versus target build and needed DI changes. Do not blindly flip isElectron: it also changes LocationStrategy/APP_BASE_HREF and could undo app://duely path routing.
- **Scope:** If approved, replace pong with a typed minimal preload/contextBridge and main dialog/write API. Validate caller origin/arguments; expose no general filesystem/IPC. Preserve sandbox/isolation, disabled Node integration, navigation restrictions and root-base resolution.
- **Exit/evidence:** Development/packaged Linux really save ICS; cancel/overwrite/errors and selected settings persistence work; web unchanged. Verify rejection controls and saved/generated byte equality. Current ElectronStorageService duplicates FileSaver, not native filesystem access.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval, bridge/persistence/routing choices or native dialog/permission intervention; explain the needed response.
- **Commit:** After approval and acceptance, commit approved preload/main/storage/build integration and secure-save guards under the commit contract.

<a id="kl33-impl"></a>
#### KL33 — The desktop writes the calendar it was asked to save, through one function (2026-12-04)

- **Status:** ACCEPTED 2026-12-04 and committed as `5a20ea8`. Nineteen files: five new modules —
  `electron/save-channel.ts`,
  `electron/preload.ts`, `electron/save-ics.ts`, `client/app/storage/save-file.ts` and its spec — and
  fourteen edited: both storage services and their specs, the abstract `saveText` contract, the Creator
  template, component and spec, `export-plan.ts`, both locale files, `electron/main.ts` and the two
  build scripts. No dependency, route, storage key, export format, server file or packaging manifest
  moved. **Owner:** coordinator. **Needs:** KL06, satisfied; the accepted [KL17](#kl17-impl) runtime
  (Electron 45.5.0); [KL31](#kl31-impl)'s download boundary, which the browser build still owns.
  **Authorization:** 2026-12-03 — "Please commit KL31. As we touched already the realm of KL33 and so
  on, please continue there with product. The push is posteposed until KL35 is assepted." Both
  decision gates were answered before the first edit. **Acceptance:** 2026-12-04 — "I accept KL33.
  Please commit."

**The gates, answered 2026-12-03**

| Question | Answer | Effect |
| --- | --- | --- |
| How does the renderer reach a native save dialogue? | *Capability bridge* | The preload script exposes one frozen object carrying one function; the main process owns both the dialogue and the write. |
| Where is a refused desktop write reported? | *Inline export card* | The Creator reports it in the same `role="alert"` card as a blocked export, without an appointment prefix. |

**Why the build flag was not the answer**

The task named the trap: `environment.isElectron` also selects `LocationStrategy` and `APP_BASE_HREF`,
so flipping it to obtain a save dialogue could undo the `app://duely` routing that [KL02](#kl02-impl)'s
desktop record relies on. Two further facts settled it:

- Both builds ship one client bundle, and the packaged app has always compiled `environment.prod.ts`
  with `isElectron: false` — the `environment.electron*.ts` files are deliberately unwired — so
  `selectStorageService()` returns `WebStorageService` inside the desktop app. A fix inside
  `ElectronStorageService` alone could never have run there. Nothing under `environments/` moved, and
  the desktop gate's save went through the dialogue from the service the window actually holds.
- A renderer cannot write files under `sandbox: true` and `nodeIntegration: false` anyway, so the
  question was never "which build" but "which capability does this window have".

`nativeSaveBridge()` answers that at call time: it returns the bridge only when
`globalThis.duely.saveIcs` is a function, and `saveCalendar()` uses it when present and [KL31](#kl31-impl)'s
`downloadFile` otherwise. A browser that never loads the preload therefore keeps the exact bytes,
name and MIME type the previous task accepted.

**What changed**

- `electron/save-channel.ts` (new): the single channel literal `duely:save-ics`, shared by the main
  process, the preload and the gate, so the preload bundle carries a string rather than save logic.
- `electron/preload.ts` (new, 33 lines): one `contextBridge.exposeInMainWorld('duely', bridge)` whose
  object holds one function calling `ipcRenderer.invoke` on that channel. It imports no `fs`, no
  `path` and no privileged module, and it validates nothing — the main process owns the rules.
- `electron/save-ics.ts` (new, 153 lines, no Electron import): `MAX_SAVE_BYTES` (8 MiB),
  `MAX_NAME_LENGTH` (120), `MAX_TITLE_LENGTH` (80), `normalizeSaveName()` (basename only, control
  characters removed, `.ics` always re-appended, overlong stems truncated rather than the suffix),
  `parseSaveRequest()` (rejects a non-object, non-string text or an oversized text) and
  `saveIcs(request, deps)`, which asks the injected dialogue and writes `Buffer.from(text, 'utf8')`
  to the path the dialogue returned. `saved: false` is a cancel; a thrown write propagates.
- `electron/main.ts`: `webPreferences.preload` points at `preload.js` beside `index.js`;
  `ipcMain.handle(SAVE_ICS_CHANNEL, handleSaveRequest)` is registered before the window exists;
  `isTrustedSender()` requires the request to come from this window's own `webContents` **and** from a
  frame whose URL is the app origin; the placeholder `openSaveDialog`/`pong` pair is gone.
- `client/app/storage/save-file.ts` (new): the two destinations and `saveCalendar()`.
- Both storage services now take an optional dialogue title and return `Promise<void>`; the abstract
  `StorageService.saveText` contract changed with them. The desktop app is served by the web service,
  so sharing this one boundary is what makes the dialogue reachable at all; the Electron service no
  longer keeps a second copy of the download.
- `creator.component.ts` awaits the save, catches a rejection and reports `SAVE_FAILED`;
  `creator.component.html` renders that code without the "Appointment 1:" prefix;
  `export-plan.ts` extends `ExportAvailabilityCode`.
- `client/assets/i18n/en.json` and `de.json`: one new `EXPORT ISSUE SAVE_FAILED` message each, added
  with CRLF preserved (166 CRLF lines against 166 LF in each file).
- `scripts/build.mjs`: a third Node bundle, `electron/preload.ts` → `dist/electron/preload.js`, plus a
  layout assertion that fails a build whose preload is missing.
- `scripts/build.spec.mjs`: the three Node contexts are now `electron/main.ts`, `electron/preload.ts`
  and `server/app.ts`, so every disposal, partial-failure, deferral and signal expectation was
  renumbered, and the preload bundle is asserted in the emitted layout.

**Behaviour, stated plainly**

- Accepting the dialogue writes exactly the generated text: the 144-byte fixture landed byte-identical
  (sha256 `dae6f43d…`), eight CRLF sequences, no LF-only line and no byte-order mark.
- Cancelling resolves `{saved: false}` and writes nothing; it is not reported as a failure.
- Overwriting replaces the destination the dialogue was accepted on. This toolkit asks **no** second
  time, which is the dialog's own behaviour and is recorded as observed rather than assumed.
- A refused write rejects over IPC with the file system's own error
  (`EACCES: permission denied, open '/tmp/kl33-save/locked.ics'`) and the renderer shows the card.
- The dialogue title is the caller's translated action: the German run proves WM_NAME
  "Kalender speichern", not the English default.
- The form's own Save button produces a calendar through the same path: 547 bytes, 26 lines, one
  event, `PRODID:-//Duely//EN`, ending at `END:VCALENDAR`.
- The browser is unchanged: no bridge, so `downloadFile` and the KL31 assertions hold as they were.
- Settings persistence is untouched — still `localStorage`, not a config file — and the selected
  language and time zone survived both a reload and a full relaunch.
- The window keeps `sandbox: true`, `contextIsolation: true`, `nodeIntegration: false` and never runs
  with `--no-sandbox`; a root launch without the flag is still refused.

**Gates (Docker, `--network none`, image `sha256:69aa408f…`)**

| Gate | Result |
| --- | --- |
| Focused specs (boundary, both services, Creator, appointment form, locale parity; 6 files) | 60/60 passed |
| Lint | exit 0, **0 errors / 0 warnings** ("no problems reported") |
| Application, spec and Electron type-checks | 0 / 0 / 0 errors |
| Units on UTC, Europe/Berlin and America/New_York | 443/443 on each host (was 433) |
| `save-ics` Node gate (no window, injected dialogue and writer) | 8/8 checks |
| Negative control, desktop bridge ignored | expected exit 1, **7 failed / 2 passed** |
| Negative control, BOM injected before the text | expected exit 1, one node-gate failure |
| Negative control, cancel reported as saved | expected exit 1, one node-gate failure |
| Negative control, preload names the channel itself | wiring assertion fails on the literal |
| Electron production build | exit 0; preload carries `duely:save-ics` and `exposeInMainWorld`, and none of `showSaveDialog`, `writeFile` or `MAX_SAVE_BYTES` |
| Build-script suite | exit 0 with the three Node contexts |
| Production server build | exit 0; built document still carries `<html lang="en"` |
| Production Chromium suite, `--project=server` | 49/49 passed, retries 0 |
| KL31 browser subset | 1/1 passed |
| Source parity / preservation | **146** `client`+`e2e`+`electron`+`scripts` hashes match the image; **14,459** protected artifacts unchanged; lock still 947 entries, `npm ls --depth=0` clean |

**Negative controls, each attributable**

1. *Desktop bridge ignored (unit).* Making `nativeSaveBridge()` answer null fails exactly the seven
   bridge cases and leaves the browser save and the absent-bridge case passing, so the desktop
   detection is the only thing those seven read.
2. *BOM injected (Node).* Prefixing the written text with a byte-order mark fails the byte assertion in
   the `save-ics` gate and nothing else; the source is restored and re-hashed.
3. *Cancel reported as saved (Node).* Returning `{ saved: true }` for a cancelled dialogue fails the
   cancel assertions — the one place where "nothing happened" must not look like success.
4. *Channel named twice (wiring).* Writing the literal into the preload instead of importing it fails
   the shared-channel assertion, which is what keeps the main process and the bridge in step.

**Desktop acceptance (image `sha256:45a600bc…`, `--network none`, 14 checks)**

The image derives `FROM duely-kl33:implementation` and adds the GTK/Chromium runtime plus the Electron
binary, downloaded at build time and never at run time. The gate builds the app it is about to launch,
then drives the real window as uid 1000 under Xvfb — no Playwright, because its launcher adds
`--no-sandbox` and would hide the property being proved. `--security-opt seccomp=unconfined` is
required for Chromium's Zygote; without it the renderer never starts.

| Check | Observed |
| --- | --- |
| The image carries the workspace sources | 7 `electron`/`client`/`i18n` files hashed inside and outside the image |
| The build under test carries the one save channel | preload 580 B sha256 `5da076ed…`, main 4,472 B sha256 `dd7e40b0…`, German dictionary read from the built bundle |
| The runtime starts as a non-root user | `v45.5.0`; `chrome-sandbox` 0755 → 4755 root:root |
| A root launch is still refused | FATAL "Running as root without --no-sandbox is not supported" |
| The window exposes one bridge function | `Object.keys(window.duely)` = `['saveIcs']`, frozen; no `require`/`process`/`module`/`ipcRenderer`/`global`; href `app://duely/settings` |
| Settings are taken from the UI and survive a reload | time zone `Europe/Berlin` and language `Deutsch` through the real controls; label becomes "Kalender speichern" |
| Settings survive a relaunch | same stored object and same label after the process is replaced |
| Accept writes the exact calendar | dialogue 1124×822 at 0,0 with WM_NAME "Kalender speichern"; 144 B sha256 `dae6f43d…`, CRLF 8, LF-only 0, no BOM |
| Cancel writes nothing | `{saved: false}`; folder holds only the files that already existed |
| An existing destination is replaced | 133 B sha256 `088c2b3a…`, byte-identical to the second request, no second confirmation |
| A refused write reaches the renderer | rejection naming `EACCES … locked.ics` (a read-only **file** in a writable folder) |
| The Save button saves the form's calendar | 547 B, 26 lines, one event, `SUMMARY:KL33 desktop` |
| A refused Save shows the localized card | `role="alert"`, German copy, no "Termin 1:" prefix |
| The window stayed on its own origin | no console error, no exception, no external request, title `Duely – iCal-Generator` |

**Evidence:** `.git/duely-batch-20261202/kl33/run-4/` — preflight hashes, the gate JSON, every gate log
and both browser result trees — and `.git/duely-batch-20261202/kl33/desktop-1/` — `desktop-gate.json`,
the build, app, Xvfb and root-launch logs, and five screenshots (`01-dialogue-typed`,
`02-dialogue-overwrite`, `03-dialogue-form-save`, `04-dialogue-form-failure`, `05-export-card`).
`run-2/` stopped on esbuild resolution from `/evidence`, `run-3/` on my own wrong expectation for the
bridge control (five failures; the correct answer is seven), and the six probes under `kl33/dev/` are
what established the dialogue's keyboard behaviour before the gate encoded it.

**Boundaries.** The development build was launched; the `.deb` was not repackaged or installed here,
so packaging and installed-form evidence stay with [KL02](#kl02-impl) and [KL17](#kl17-impl). There is
no window manager on the synthetic display, so the dialogue is driven by window id and its title is
recorded from `WM_NAME` rather than photographed. The refusal case uses a read-only file inside a
writable folder because the dialogue itself rejects an unwritable folder — a different property. The
overwrite silence is the toolkit's, recorded as observed; the gate does not claim a confirmation that
it never saw. `MAX_SAVE_BYTES` is a runaway guard, not a product cap on a real export. Screen-reader
behaviour, visual matrices and the broader accessibility judgement stay with [KL36](#kl36); macOS and
Windows stay with [M1](#m1) and [KL37](#kl37). Chromium remains the only verified browser engine, and
the web path still has no caller-visible failure to report.

**Commit:** `5a20ea8` (19 files, no push); this acceptance checkpoint follows it. The push hold now
runs to [KL35](#kl35), which is where the batch stops before it ships.

<a id="kl34"></a>
#### KL34 — Remove proved dead artifacts and correct misleading source guidance
- **Status:** DONE 2026-12-04 ([record](#kl34-impl)); accepted and committed as `39c9f5d`. **Owner:**
  coordinator. **Needs:** KL07 for deletion evidence and KL33 for obsolete environment branches, only where applicable. KL27 is satisfied and already removed `_palette.scss`'s two unused helper families.
- **Sources:** (b.4/b.9/b.10), (c.5), (i.6/i.8), proved KL07 candidates.
- **Decision gate:** Ask before removing retained environments; decide if real week numbers are wanted. A week-number feature needs a separately scoped task. The unused-helper half of this gate is closed: KL27 deleted the two families and kept the labels, accent map and swatches.
- **Scope:** Prove static/dynamic unreachability; preserve needed configurations. Correct Sass wording/type-only imports. Reset body margin and measure overflow rather than hide it. Low-risk comment/margin/inert-attribute subscopes may be separately approved early with bounded acceptance and no automatic successors.
- **Exit/evidence:** Approved candidates removed without live consumer damage; focused build/layout guards prove the cleanup.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or retention/deletion/week-number choices; explain the needed response.
- **Commit:** After approval and acceptance, commit only proved approved cleanup and focused evidence under the commit contract.

<a id="kl34-impl"></a>
#### KL34 — The dead artifacts are gone, and the overflow is measured rather than hidden (2026-12-04)

- **Status:** ACCEPTED 2026-12-04 and committed as `39c9f5d`. Eleven files:
  four deleted — `client/environments/environment.electron.ts`,
  `environment.electron-prod.ts`, `environment.server.ts`, `environment.server-prod.ts` — and seven
  edited: `client/styles.scss`, `client/styles/_layout.scss`, the two surviving environment files,
  `client/app/creator/appointment.ts`, `client/app/creator/appointments.service.ts` and
  `e2e/app.e2e.spec.ts`. No dependency, route, storage key, export format, server file, packaging
  manifest or design token moved. **Owner:** coordinator. **Needs:** [KL07](#kl07)'s dead-code audit,
  satisfied; [KL27](#kl27-impl), which had already removed the unused palette helper families;
  [KL33](#kl33-impl)'s `isElectron` finding, which is what made the four variants describable; the
  [UI5 picker migration](#ui5-picker-impl), which had already removed the `showWeekNumbers` markup.
  **Authorization:** 2026-12-04 — "Please continue with KL34". **Acceptance:** 2026-12-04 — "I accept
  KL43, please commit." The register has no KL43; the only task awaiting acceptance was this one, so
  that instruction was applied here and the identifier is recorded as written.

**The gates, answered 2026-12-04**

| Question | Answer | Effect |
| --- | --- | --- |
| Delete the four retained environment variants? | *Delete all four* | The variants go, but only after two independent unreachability proofs; the two live environs stay. |
| Are real week numbers wanted? | *Yes, as a separate task* | KL34 stays cleanup-only; the feature was proposed as [KL42](#kl42) and declined later the same day. |

**Why the deletion is a proof, not an assumption**

Two measurements were taken on the unchanged tree before anything was deleted, and they agree:

- A zero-import scan over `client`, `e2e`, `electron` and `scripts` (`.ts/.mts/.js/.mjs/.cjs/.json/.html`)
  found no `from`/`import()` site naming any of the four variants; `angular.json` has one
  `fileReplacements` entry and it targets `environment.prod.ts`.
- Both build metafiles (`ng build --stats-json`) list **1,248** inputs for the development
  configuration and **1,251** for production. Neither lists a variant; the only environments input in
  each is `client/environments/environment.ts`.

The four files were then deleted, and the three type-checks and both production builds stayed green —
which they would not if anything had imported them. `client/environments/` now holds exactly
`environment.prod.ts` and `environment.ts`.

**The 8 px was measured on the shipped bundle, not asserted**

| Fact | Before | After |
| --- | --- | --- |
| `documentElement.scrollWidth` at a 375 px viewport | **383** (`body` 375 wide + the 8 px right margin) | **375** |
| Horizontal overflow, 12 route/viewport combinations | **8 px** on every one | **0 px** on every one |
| Horizontal overflow, four dark-mode captures at 1280 | **8 px** on every one | **0 px** on every one |
| Computed `body` margin | `8px 8px 8px 8px` | `0px 0px 0px 0px` |
| `date-input-polyfill` rule in the shipped CSS | present | gone |
| `#splashScreen` rule and its element | present | retained |
| `overflow-x: hidden` anywhere in the stylesheet | absent | absent — the reset is a margin, not a hidden box |

The guard belongs to the change set rather than to this run alone: `e2e/app.e2e.spec.ts` gained one
case that seeds stored settings (otherwise `AutoRedirectGuard` sends every route to `/settings`), walks
`/`, `/settings`, `/about` and `/legal` at 375, 800 and 1280 px, and asserts zero overflow **and**
`margin: 0px` on each. A control rebuild with `margin: 8px` restored fails that case `1/1`, and the
restored tree passes `1/1` again.

**What changed, and what the four corrected comments now say**

- `client/styles.scss`: the header names the two modules it loads and states the real rule (every
  `@use` at the top, before any other rule; there are no `@import`s left). `body` gained `margin: 0`
  with the reason written beside it. The dead `date-input-polyfill` rule and the commented-out
  `html, body, #splashScreen` block are gone; the live splash rules are not.
- `client/styles/_layout.scss`: the header claimed the eight classes were inert because "nothing binds
  to them yet". They are composed by every screen, so the header now says which class each screen
  uses. This was an unregistered finding, repaired here rather than left as a second misleading
  comment.
- `client/environments/environment.prod.ts`: the NOTE no longer points at a never-wired replacement
  target; it records the deletion and says the desktop capability is detected at call time by
  [KL33](#kl33-impl)'s bridge.
- `client/environments/environment.ts`: `isElectron` is documented as `false` in every reachable
  configuration and forbidden as a gate for a desktop capability.
- `appointment.ts` and `appointments.service.ts`: four whole-statement `import type` conversions — the
  two [KL34](#kl34) was given by (c.5) plus the neighbouring statement in each file, which was the
  same defect.

**Gates (Docker, `--network none`, image `sha256:cc913699…`)**

| Gate | Result |
| --- | --- |
| Units on UTC, Europe/Berlin and America/New_York | **443/443** on each host (unchanged) |
| Lint | exit 0, **0 errors / 0 warnings** ("no problems reported") |
| Application, spec and Electron type-checks | 0 / 0 / 0 errors |
| Build-script suite | exit 0 with the three Node contexts |
| Electron production build | exit 0; the preload still carries `duely:save-ics`, and the built document still carries `<html lang="en"` |
| Production server build | exit 0 |
| Production Chromium suite | **50/50** passed, retries 0 (49 accepted cases + the KL34 overflow guard) |
| Layout measurement | 1/1; 12 route/viewport combinations and 4 dark captures, overflow 0 everywhere |
| Control rebuild with the 8 px margin | expected exit 1, the committed case **1 failed / 0 passed** |
| Recovery after restoring the reset | 1/1 passed |
| Source parity / preservation | **142** `client`+`e2e`+`electron`+`scripts` hashes match the image; **14,656** protected artifacts unchanged |

**Negative controls, each attributable**

1. *A re-added import site (source).* Adding `import { legacy } from '../environments/environment.server'`
   to `app.config.ts` makes the zero-import guard report that exact file, so the guard reads imports
   rather than file names.
2. *The dead selector restored (source).* Putting `date-input-polyfill` back fails the stylesheet
   assertions, so removing it is what the check observes.
3. *The old Sass sentence restored (source).* Reinstating "the legacy `@import`s below" fails the
   wording guard, so the header asserts the corrected claim rather than merely being re-read.
4. *The 8 px margin restored (rendered).* Rebuilding with `margin: 8px` fails the committed browser
   case and nothing else; restoring the reset and rebuilding passes it again. This is the control that
   separates "the overflow is gone" from "the assertion is vacuous".

**Evidence:** `.git/duely-batch-20261202/kl34/run-3/` — the before-run: `before-gates.json`,
`before-metafiles.json` (1,248 / 1,251 inputs), `before-import-sites.json`, `measurement-before.json`
(8 px, margin 8px) and 16 screenshots including `ui5-calendar-open.png`. `run-5/` — the after-run:
`implementation-gates.json`, every gate log, `measurement-after.json` (0 px, margin 0px),
`browser-results/` with the 50-case suite and `after-results/` with the after captures. The unfiltered
runs are kept rather than overwritten: `run-0/` measured nothing because the first visitor is
redirected to `/settings`, `run-1/` and `run-2/` stopped on my own wrong expectations (16 px instead
of 8; `sap.m` class names instead of shadow-root traversal), and `run-4/` stopped on the gate's own
reading of ESLint's absent summary (`null !== 0`) after two earlier stops where the harness matched
itself — its workspace-wide scan read the file that quotes a fake import, and its `overflow-x` guard
matched the comment naming the property it refuses to use.

**Boundaries.** The Docker image store was reset between sessions: the KL24–KL33 evidence images and
the UI5 preview image were gone, so the after image is **not** derived from `duely-kl33:implementation`.
The base was rebuilt from the surviving official Node 26.13.1 image with `npm ci` and Playwright's
Chromium, which keeps the runtime version the earlier gates used but does not carry their layer
history; every claim above was re-measured in the new image rather than inherited. The measurement
uses the shipped production bundle in Chromium only — no other engine, and no native window. The
week-number measurement is a fact about the retained UI5 picker, not an implementation:
[KL42](#kl42) was proposed for the feature and declined, and [KL36](#kl36) still owns the
visual/density matrix. Screen-reader behaviour of the reset is unmeasured and stays with [KL36](#kl36).

**Commit:** `39c9f5d` (11 files, no push); this acceptance checkpoint follows it. The push hold still
runs to [KL35](#kl35), which is where the batch stops before it ships.

<a id="kl43-impl"></a>
#### KL43 — One caption per date row, above the field and 1.3x larger (2026-12-04)

- **Status:** ACCEPTED 2026-12-04 and committed as `84602ff`, four files. **Owner:** coordinator.
  **Needs:** [KL34](#kl34-impl)'s measured layout, satisfied; the `.field-row` / `.field-label`
  vocabulary from the Material conversion; the retained UI5 picker from [KL30](#kl30-impl).
- **Authorization:** 2026-12-04, verbatim: *"There are too many labels. One is "From: Select date and
  time" and one is in front "From". Same for "To". Please keep the bot labels above and increase the
  fontsize 1.3 times of what it is now. Remove the two labels in front."* The words are recorded as
  written; the work reads "bot labels" as *both captions*, because two were named and two were kept.
  **Acceptance:** 2026-12-04 — "I approve and accept all results so far."

The four committed files: `appointment-form.component.html`, `appointment-form.component.scss`,
`ui5-date-picker.component.ts` and `e2e/app.e2e.spec.ts` — three source files and the suite.

**What changed**

| File | Change |
| --- | --- |
| `appointment-form.component.html` | the `<span class="field-label">From</span>` and `…To…` captions are gone; the two rows keep the caption `[label]` they already bound and gain `date-row` |
| `appointment-form.component.scss` | one rule: `.date-row { --duely-picker-label-size: 1.1375rem; }`, with the arithmetic in a comment |
| `ui5-date-picker.component.ts` | `font-size: var(--duely-picker-label-size, 0.875rem)` and `data-identifier="picker-caption"` on the caption, which stays a `<label [attr.for]>` pointing at the control |
| `e2e/app.e2e.spec.ts` | one case, 50 → 51: one caption per row, its text, its place above the control, its computed size, and the scoped UNTIL caption |

0.875rem is 14 px at the default root size, so 1.3x is 1.1375rem, measured as **18.2 px** from
`getComputedStyle` rather than trusted. The enlargement rides on a custom property instead of a second
component or a style: the picker keeps one presentation and a caller that has no second caption can
raise it.

**Gates (Docker, `--network none`, image `sha256:19dda1d0…`)**

| Gate | Result |
| --- | --- |
| Units on UTC, Europe/Berlin and America/New_York | **443/443** on each host (unchanged) |
| Lint | exit 0, **no problems reported** |
| Application, spec and Electron type-checks | 0 / 0 / 0 errors |
| Build-script suite | exit 0 with the three Node contexts |
| Electron production build | exit 0; the preload still carries `duely:save-ics`, the built document still carries `<html lang="en"` |
| Production server build | exit 0 (it also builds the Angular client into `dist/server/static`) |
| Production Chromium suite | **51/51** passed, retries 0 (50 accepted + the KL43 caption case) |
| Source parity / preservation | **142** source hashes match the image; **12,126** protected artifacts unchanged |

**Negative controls, each rendered**

| Control | Expected | Actual |
| --- | --- | --- |
| The inline `From` caption restored in the start row | the case fails | exit 1, **1 failed**, and the source assertion names the restored caption |
| The caption set back to `0.875rem` | the 1.3x measurement fails | exit 1, **1 failed** |
| The property widened from `.date-row` to `form` | the UNTIL caption no longer measures 14 px | exit 1, **1 failed** |
| Everything restored | the case passes again | **1/1 passed** |

The third control is why the case measures a second picker: without it, "1.3x" could be satisfied by
growing every picker in the app, which is not what was asked.

**Evidence:** `.git/duely-batch-20261202/kl43/run-1/` holds `implementation-gates.json`, one log per
gate, the 51-case result tree and the three control runs. `run-0/` is kept: it stopped on my own gate
reading the CRLF component stylesheet with plain newlines (`1 !== 2`), before any gate ran.

**Boundaries:** the size is measured in Chromium at the suite's default 1280 px viewport, in the
theme the case opens with; a theme cannot change a `rem` size, but that is an argument and not a
measurement, and the visual matrix stays [KL36](#kl36)'s. No screenshot is attached for this task. The
size is in `rem`, so it still follows a reader's root font size. Nothing here is a claim about the
desktop window, where the same bundle is reused but was not opened.

**Commit:** `84602ff` (4 files, no push); this acceptance checkpoint follows it. The push hold still
runs to [KL35](#kl35).

<a id="kl35"></a>
#### KL35 — Reevaluate harmless modernization and every rejected alternative
- **Status:** ACCEPTED 2026-12-04 and committed as `995f6a5` (2 files, no push): **all 18 rows retained**, two standing deferrals with written triggers, three stale facts corrected, **no source file changed**. **Owner:** coordinator. **Needs:** [KL34](#kl34-impl)'s corrected source and the KL43 tree, both satisfied.
- **Sources:** (c.1–6), every (g) table row and related historical architectural choices.
- **Decision gate:** Present keep/change/defer recommendations and measured benefits before reversals. Removing migration-era restrictions does not authorize wholesale rewriting.
- **Scope:** Revisit class/functional guards, standalone flags, signals/zoneless/current updates, factory new/DI, import type and constructor/inject. Rescore MatTable, MatExpansion, icons/fonts/CDN, Roboto, all-component themes, MatGridList, dialog/chips/tooltip/sidenav/menu, exclusion-row, standalone:false and Bootstrap grid against present offline/lifecycle/accessibility/maintenance/size needs. Old KB estimates are not current measurements.
- **Exit/evidence:** Decision matrix covers every alternative. Delivered AOT/esbuild/lazy routes/catalogue extraction/change-detection/Playwright/ESLint/dead-tool/prod-environment/parity/i18n/ARIA repairs remain historical. KL13 governs trimmed data. Substantial optional rewrites become separately written/approved follow-ups; retaining harmless choices is valid.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or reversals/retain/defer confirmations; explain the needed response.
- **Commit:** After approval and acceptance, commit decisions and explicitly approved small changes only, with no speculative imports/wholesale rewrite, under the commit contract.
- **Delivery:** [KL35's decision record](#kl35-impl) — the matrix, the measured bundle and the triggers.
- **Follow-up:** [the dead-import removal](#kl35-forms) — the one observation the user approved afterwards, and the only source change this task authorised.

<a id="kl35-impl"></a>
#### KL35 — Every alternative re-scored against a measured build (ACCEPTED 2026-12-04)

- **Status:** ACCEPTED 2026-12-04: all 18 rows retained, two deferrals with triggers, three
  corrections, no code change. **Owner:** coordinator. **Needs:** [KL34](#kl34-impl)'s corrected
  source and the KL43 tree, satisfied.
- **Decision:** 2026-12-04, verbatim: *"retain all, defer signals/zoneless and tooltip, apply the
  three corrections"* — given after the gate presented the matrix below with each row's measurement.
- **Acceptance:** 2026-12-04, verbatim: *"I accept KL35. Commit but do not push. Please work on KL41
  first."* It arrived before the commit, so the record below was committed as written and this line,
  the hash and the map change were added in the documentation commit that follows it.

**How the numbers were taken**

The task's exit criterion says the planning-era KB estimates are not measurements. The harness
`.git/duely-batch-20261202/kl35/` therefore built the shipped production bundle inside
`duely-kl43:implementation` with `--network none`, after proving the image source set is
byte-identical to the workspace (**146** files, hashes in `run-1/source-hashes.json`, and the same
image the KL43 gates accepted). Every size below describes this tree; none is inherited from a
planning pass, and the build wrote `stats.json`, so each initial chunk could be split by package.

| Measured | Value |
| --- | --- |
| Initial JS | 786,880 B raw / **208,228 B gzip** — main 552,987 / 130,847, vendor 195,521 / 63,435, polyfills 35,876 / 12,822, bootstrap 2,496 / 1,124 |
| Initial CSS | 27,328 B raw / **3,607 B gzip**, all eight accents included |
| Lazy JS | 2,862,703 B raw / 532,948 B gzip |
| Main chunk by package | Material **34.6%** (227,587), app 17.7%, router 91,637, forms 61,773, `ical-generator` 44,375, CDK 38,874 |
| Vendor chunk | Angular core 182,090, rxjs 28,127, `@ngx-translate/core` 24,587 |

The per-package column is the build metafile's byte attribution, which runs slightly above the
minified file size; it is used for shares only. The size column in the matrix is each alternative's
own Material entry point, gzipped whole: the code a consumer *could* keep before tree-shaking, so it
is a **ceiling** on the delta, not a promise.

**The matrix**

| # | Alternative | 2026 measurement | Decision |
| --- | --- | --- | --- |
| c.1 | class `CanActivate` guard | one class guard and one functional guard coexist; both supported; conversion ≈ 0 B | **retain** |
| c.2 | explicit `standalone: true` | **11 of 11** components | **retain** |
| c.3 | signals / zoneless | **0** signal APIs; zone.js 35,876 B raw / **12,822 B gzip** = 6.0% of initial gzip | **defer** (trigger below) |
| c.4 | `new` in the storage factory | 2 sites, both no-arg, at the provider boundary | **retain** |
| c.5 | `import type` | 23 statements; the rule flags **78** application statements, **50 identifiers are injection tokens** | **retain** (autofix fails AOT) |
| c.6 | `prefer-inject` | **54** constructor-injected parameters across 15 classes, 0 B of bundle | **retain** |
| g.1 | `MatTable` | ceiling 5,599 + CDK table 13,569 = **19.2 KiB gzip**; the collisions table is a plain two-column `<table>` | **retain** |
| g.2 | `MatExpansion` | ceiling 6,491 B gzip; the three collapse sections use `@if` (31 `@if` in templates) and keep 0 DOM when closed | **retain** |
| g.3 | icon webfont or CDN | 8 path literals in **2,205 B**; 0 `@font-face`, 0 woff files; `index.html` loads only the favicon | **retain** |
| g.4 | Roboto | named only as a *system* fallback in the stack; 0 font requests, 0 B | **retain** |
| g.5 | `all-component-themes()` | not called; the whole global sheet is 27,328 B / 3,607 B gzip | **retain** |
| g.6 | `MatGridList` | ceiling 4,003 B gzip plus CDK re-measure; layout CSS is 2,838 B in 8 classes | **retain** |
| g.7 | Dialog / Chips / Tooltip / Sidenav / Menu | 0 uses; ceilings 6,994 / 19,489 / **618** / 7,855 / 11,489 B gzip | **retain**; tooltip **defer** |
| g.8 | `exclusion-row` component | `@for` over the FormArray with `$index`; no template references | **retain** |
| g.9 | `standalone: false` | 0 sites; all-standalone is the end state | **retain** |
| g.10 | Bootstrap grid or class names | 0 live bindings (mentions are comments); vocabulary 8 classes / 2,838 B | **retain** |
| g.11 | Webpack/JIT and its neighbours | AOT/esbuild, lazy routes, catalogue extraction, `OnPush` and Playwright are delivered | historical |
| g.12 | ESLint/Protractor/environment/parity set | all closed in Phases 7, 8, 10 and 12 | historical |

**The two deferrals, with triggers instead of dates**

| Deferred | Trigger to reopen | Measured upside |
| --- | --- | --- |
| signals / zoneless | a task that needs fine-grained reactivity, or that actually removes zone.js | 12,822 B gzip plus the `zone.js` dependency; the change is behavioural, not cosmetic |
| `MatTooltip` | a request for hover/focus hints on the 8 icon-only buttons | 618 B gzip; [KL28](#kl28-impl) already supplies translated accessible names, so the deferral rests on need, not cost |

**The three corrections**

| Where | Was | Is |
| --- | --- | --- |
| (c.2) | "all 10 components" | **11** — `ui5-date-picker.component.ts` joined with [KL30](#kl30-impl) |
| (c.1) | "the guard" implied to be the only one | two idioms coexist: this class guard and [KL16](#kl16)'s functional `holidayCatalogueGuard` |
| (g.7) | "the 6 icon-only buttons" | **8** `mat-icon-button` tags in five templates |

The `consistent-type-imports` finding is the one that changed a decision's reasoning rather than a
count. The rule cannot distinguish a service that is only ever mentioned in a constructor parameter
list from a data type, so its autofix converts the injection token as well; the control run below
shows that this does not merely tidy the import, it stops the build.

**Verification**

| Check | Result |
| --- | --- |
| Production client build inside the image | exit 0; `stats.json` written; the tables above are its output |
| Baseline `npm run lint` | exit 0 with no output at all — KL31's zero stands |
| Overlay scan, `consistent-type-imports` and `prefer-inject` at `error` | 92 files; **106** type-import findings (78 application, 28 spec) and **54** `prefer-inject` findings |
| Per-identifier classification | 22 statements entirely injection tokens, 23 mixed, 33 entirely safe; **50** injection-token identifiers against **146** safe ones |
| Control: autofix `legal.component.ts`, then rebuild | exit 1 — `NG2003: No suitable injection token for parameter 'translate'`; the fix rewrote two injected services to `import type` in one file |
| Source parity | **146** source hashes identical between image and workspace |
| Matrix coverage | **18 of 18** rows decided: six (c) items and twelve (g) rows |

**What was deliberately not done:** no import was added, no component was rewritten, no dependency
changed, and `eslint.config.js` is untouched — `prefer-inject` stays `off` and
`consistent-type-imports` was never enabled. Enabling either is exactly the kind of substantial
optional rewrite the task says must arrive as its own approved follow-up.

**Observed, not scheduled.** Three items fall outside the matrix and are recorded without a
decision: `ical-generator` contributes 44,375 metafile units (6.8%) to the *initial* main chunk
even though only the export path calls it; the lazy holiday engine is one 1,442,144 B /
238,691 B gzip chunk (`moment-timezone` 862,159, `date-holidays` 535,722, `astronomia` 188,879);
and `settings.component.ts:9,33` still imported and listed `FormsModule` although its template is
entirely reactive — the one item the user approved afterwards, now removed in
[the follow-up record](#kl35-forms). None of the three is a defect.

**Evidence:** `.git/duely-batch-20261202/kl35/run-1/` — `bundle.json` (files, totals, per-package
split, entry points), `source-hashes.json`, `lint-scan.json`, `lint-baseline.txt` (empty output),
`type-import-classification.json` and `control.json` (the autofix diff, the build exit code and the
`NG2003` text). `run-0/` is kept rather than overwritten: it stopped in my own aggregation, which
concatenated esbuild's `{bytesInOutput}` objects instead of reading the number, so its per-package
table is corrupt while its file sizes are not.

**Boundaries.** This is a decision task: no source file changed, so no unit or browser suite was
re-run, the accepted KL43 gates remain the behavioural evidence, and this record makes no new
behavioural claim. The size column is a ceiling measured on each entry point whole, not a delta any
consumer pays; per-module tree-shaken builds were not made, and no decision depends on their exact
value. Gzip figures are zlib level 9 over the built artefacts and are comparable only within this
record. The lint scan ran with a temporary overlay config inside the throwaway container; the
repository config was never modified. Nothing was measured in the desktop window.

**Commit:** no code change, so there is no implementation commit; the decision and the (c)/(g)/map
corrections are `995f6a5` (2 files, no push), and this acceptance record is the documentation commit
that follows it. The push hold opened with KL31's instruction and ran to KL35's acceptance, so it is
discharged; pushing remains a separate instruction and was not performed. [KL41](#kl41) is the task
the acceptance instruction names next, and it starts only on its own approval.

<a id="kl35-forms"></a>
#### KL35 follow-up — the dead `FormsModule` declaration is removed (ACCEPTED 2026-12-04)

- **Status:** ACCEPTED 2026-12-04 and committed as `045cb8f` (1 file, no push), accepted by the same
  instruction that closed [KL41](#kl41-impl). **Owner:** coordinator.
  **Needs:** none; it is the one item [KL35](#kl35-impl) recorded as observed but not scheduled.
- **Authorization:** 2026-12-04, verbatim: *"Please do as you suggested: an then continue with
  KL35."* — given with the follow-up sentence selected, so it approves that one-line removal and
  nothing else. KL35's commit clause is what allows it: *"commit decisions and explicitly approved
  small changes only"*. **Acceptance:** 2026-12-04, verbatim: *"I accept KL41 and all outstanding
  result. Please commit."* — the words *all outstanding results* are what cover this gated record.
- **Change:** `client/app/settings/settings.component.ts` loses `FormsModule` from the
  `@angular/forms` import (line 9) and from the component's `imports` array (line 33). Two lines, one
  file, no other edit.

**Why it was dead.** The Settings template binds `[formGroup]="settingsForm"` and 11
`formControlName` attributes and carries no `ngModel`, `ngForm` or `[(ngModel)]`;
`ReactiveFormsModule` supplies every directive the screen uses, and `NgForm`'s selector excludes
`[formGroup]`, so the template-driven module never attached to this form.

**What it was worth.** Not nothing, which is why it was measured rather than assumed. Two production
builds from the same source, identical except for those two lines:

| Measured | Value |
| --- | --- |
| Shipped JS, all chunks | 3,649,583 → **3,649,344 B raw**; 741,176 → **741,166 B gzip** |
| Initial main chunk | 552,987 → **552,730 B raw**; 130,847 → **130,843 B gzip** |
| Output files whose content changed | **3** — the main chunk and two lazy chunks |
| Where the module lived | the main chunk, so the dead declaration was reachable from the initial bundle |

The saving is real but small: 239 B raw and 10 B gzip across the whole bundle, 4 B of it in the
initial gzip. The argument for the change is readability and a smaller import surface, not size.

**Verification** (`.git/duely-batch-20261202/kl35-forms/run-2/`, `--network none`, image
`duely-kl43:implementation` with the workspace source copied over the accepted tree and verified file
by file):

| Check | Result |
| --- | --- |
| Changed files against the accepted tree | **1**: `settings.component.ts`, both lines |
| Units on UTC, Europe/Berlin, America/New_York | **443/443** on each host, 30 files |
| `npm run lint` | exit 0, **no problems reported** |
| Three type-checks (app, spec, electron) and `scripts/build.spec.mjs` | exit 0 each |
| Production builds (electron, then server incl. the client) | exit 0 each |
| Production browser suite | **51/51** |
| Control 1 — the import and its declaration restored | only the source assertion fails; build and **51/51** stay green, which is what "dead" means |
| Control 2 — `ReactiveFormsModule` removed instead | client build exits **1** with `NG8002: Can't bind to 'formGroup'` |
| Control 3 — both controls restored | **51/51** again; protected `dist/`, reports, screenshots and the KL34/KL42/KL35 evidence hash-identical; the workspace unchanged during the run |

**Two mistakes of my own, kept rather than tidied.** `run-1/` failed before any gate ran because the
assertion tested `/FormsModule/` and `ReactiveFormsModule` contains that substring; the committed
harness uses the word-boundary form. The first two measurement attempts are **not** kept: they
measured empty directories because the script never invoked the build, so they hold no evidence at
all, and `measure-3/` is the run that produced the table above.

**Boundaries:** no locale key, storage key, export path or settings contract changed; no dependency
changed; `ReactiveFormsModule` stays; the desktop window was not opened; nothing was pushed. The
register's KL29 pointer, which had left this file "for KL34/KL35", now names this record instead of
an unassigned leftover.

**Commit:** `045cb8f` (1 file, no push): the two removed lines, and nothing else. This record, its
map entry and its testing-guide section are the documentation commit that follows it.

### Visual, platform and final acceptance

<a id="kl36"></a>
#### KL36 — Close the real visual/interaction coverage gaps (ACCEPTED 2026-12-04)
- **Status:** ACCEPTED 2026-12-04 and committed as `b0f8260` (5 files, no push); see the
  [delivery record](#kl36-impl). **Owner:** coordinator. **Needs:** KL02 and relevant approved
  UI/form/async fixes; preceding tasks still receive focused acceptance.
- **Sources:** (k.1/k.4), (i), resolved (i.9); screenshot tooling and E2E.
- **Decision gate:** Confirm the final matrix and density acceptance, including actual 800×600 interaction, before capture. Preserve pilot/reduced Phase 13 sign-offs as history.
- **Scope:** Exercise six route states at 375/800/1440 widths, both modes and at least two approved accents where settings exist; expanded forms, dropdowns, persistence, cancellation, downloads and keyboard at 800×600. Empty-storage redirect is one truthful default state, not mislabeled theme/accent variants. Use KL27's approved contrast scope.
- **Exit/evidence:** Correct capture parameters/state setup and retain durable, commit-able tooling. Use a new evidence directory and preserve earlier captures; ignored scripts/PNG counts alone are not committed coverage. Classify bounded Material icon rasterization without ignoring new text/layout differences or weakening assertions. Distinguish browser evidence from actual Electron acceptance.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval, matrix/density sign-off or material visual differences requiring input; explain the needed response.
- **Commit:** After approval and acceptance, commit approved verification tooling and durable summaries; preserve protected captures and report ignored evidence paths truthfully, under the commit contract.

<a id="kl36-impl"></a>
#### KL36 — A measured 63-cell matrix and a real 800×600 interaction pass (ACCEPTED 2026-12-04)

- **Status:** ACCEPTED 2026-12-04 and committed as `b0f8260` (5 files, no push); this record and the
  [testing-guide section](TESTING_GUIDE.md#kl36-verification) are the documentation commit that follows.
  **Owner:** coordinator. **Needs:** [KL02](#kl02-impl)'s Chromium-only browser policy and
  [KL27](#kl27-impl)'s contrast scope, both satisfied; independent of desktop closure.
- **Authorization:** 2026-12-04, the four gate answers *"63 cells"*, *"six interactions × four
  shells at 800×600"*, *"tooling + manifest + summary committed"* and *"browser only"*, all
  recommended.
  **Acceptance:** 2026-12-04, verbatim: *"I accept KL36"* — given before the commit, so the hash, this
  record and the map change land together in the commits that follow it.

**The gate, answered before capture**

| Question | Answer |
| --- | --- |
| 1 — how dense the matrix is | **63 cells:** the empty-storage redirect once per width as a truthful `default` state, plus five routes × two modes × two accents × three widths. The redirect is one state, not four theme/accent variants of one document |
| 2 — what "actual 800×600 interaction" means | **Six interactions in all four shells** (Chromium at 800×600, served production build) — expand and add, dropdowns and Escape, save and reload, discard a draft, a real `.ics` download, a keyboard pass — each asserted, not photographed alone |
| 3 — what gets committed | **Tool, spec, manifest and guide section.** The PNGs stay in the git-excluded `docs/migration-shots/`; the ignored script and the old PNGs stay as history |
| 4 — what the evidence is | **Browser only.** Chromium through the production server; no Electron window, no device scale, no desktop acceptance |

**What changed (6 files)**

| File | Change |
| --- | --- |
| `e2e/capture-matrix.cjs` | new: 63 cells of the served build, every label read back off the document, the real viewport sized to the content before a plain screenshot, PNG-header dimension check, `O_EXCL` writes, a manifest per run |
| `e2e/visual-matrix.spec.ts` | new: six cases in all four shells at exactly 800×600, density asserted on each, screenshots written to the run's output path |
| `docs/visual-matrix.json` | new: the manifest — 63 cells, per cell the requested label, the measured theme/accent/width/height/overflow, byte count and image SHA-256, plus `capturedOn` |
| `package.json` | `capture:matrix` script |
| `eslint.config.js` | the tool leaves the ignore list and is linted by the existing CommonJS block; the two historical capture scripts stay ignored |
| `docs/TESTING_GUIDE.md` | section 8 rewritten around the tool (this file only in the documentation commit) |

**What the old pass could not see**

- **Labels were intent, not measurement.** The ignored script named each file after the theme and
  accent it *meant* to set. On empty storage the app redirects to `/settings`, where the theme service
  has already written the defaults, so four differently named images could show one document. Every
  label is now read back from `data-theme` and `data-color`, and a disagreement aborts the run
  instead of producing a plausible filename.
- **`fullPage: true` photographed a page it had resized.** Playwright's full-page form resizes the
  layout viewport while the frame is painted, which re-runs `cdkTextareaAutosize`: the description
  field measured 30 px of CSS height against 48 px autosized, and two identical runs differed in
  three creator cells. The tool now sets the real viewport to `document.documentElement.scrollHeight`
  and re-measures until it stops changing (five rounds at most, then it fails), takes a plain
  screenshot and refuses the file unless its header matches the requested size.

**Determinism**

Three independent captures — A, B, and a third after all four controls — produced the same manifest
bytes and **63 of 63 identical images** (`95c10839161eda51…`), 63 distinct hashes, **0 px** sideways
overflow in every cell. The creator page is **1106** px at 375 in both modes and both accents (the
field's autosize) and **988** at 800 and 1440. `docs/visual-matrix.json` is that byte sequence.

**Why the stored `after` set is not a pixel baseline**

The old `docs/migration-shots/after/` set shares 60 of the 63 filenames. Every stored image is 8 px
wider than the viewport it was taken at (383, 808, 1448) because the old pass photographed a page
still carrying the UA body margin — the very (i.6) defect [KL34](#kl34-impl) reset. Heights differ by
+8 px in 36 cells and +3 in 8; the four creator cells at 375 read 1433 against 1106; the about page
moved in all three widths (963 → 983, 1153 → 1127, 1259 → 1211); and the stored settings cells
disagree with each other (927 and 935), which is the resize artefact again. No pixel delta is claimed
against that set: it is history from another tool on an older tree, and the task's evidence is the
three byte-identical captures instead.

**Gates (Docker, `--network none`, image `sha256:19dda1d0…`)**

| Gate | Result |
| --- | --- |
| Attribution | HEAD `ef88c19`, branch `dev-v2`, exactly 3 added + 3 modified files, all six not ignored |
| Lint | exit 0, **no problems reported** (the new tool included) |
| Unit tests | **460/460** (31 files) under UTC; the change set is E2E tooling and adds no unit |
| Build-script suite | exit 0 |
| E2E type-check | exit 0 for both specs (`tsc --ignoreConfig`, since no tsconfig covers them) |
| Production server build | exit 0 |
| Production Chromium suite | **58/58** passed, retries 0 (52 accepted + 6) |
| Interaction outputs | **24** screenshots, **24** attachments, **4** `.ics` files, all KL36-named |
| Capture runs | 63 images + manifest, three times, byte-identical to the committed manifest |
| Preserved artifacts | **234** stored captures, `TODO-notes-he.md` and the old capture script hash-identical before and after |

**Controls, each rendered**

| Control | Expected | Actual |
| --- | --- | --- |
| The shell is not applied | all six cases fail on the document theme | exit 1, **6 failed**, each naming the theme it did not get |
| The save never reaches storage | exactly the save/reload case fails | exit 1, **1 failed**, only that case |
| Every capture seed pinned to light/red | the tool aborts on the first blue label | exit 1, `02-settings-0375-light-blue.png: labelled light/blue, measured light/red`, no manifest written |
| The page forced to 1200 px | density fails and the capture aborts | exit 1, the six density assertions fail, and `01-default-0375.png: the page overflows sideways by 825 px` |
| Everything restored | green again, same bytes | **6/6** passed and the capture reproduced the committed manifest byte for byte |

**Evidence:** `.git/duely-batch-20261202/kl36/run-6/` holds `gates.json`, one log per gate, the
58-case result tree, the three captures, the four controls and the recovery. `run-1…5/` are kept:
they stopped on my own harness (a trimmed porcelain space, two missing browser globals in the lint
block, an attachment count that ignored Playwright's copies, a Promise passed where a result was
expected, and a control sentence that named the wrong cell) before the value was accepted.
`smoke-1…7/` and `probe-1…6/` are kept too — they found the `fullPage` race, the two settings heights
and the label mismatch. **Reproduce:** `sh .git/duely-batch-20261202/kl36/run.sh RUN`.

**Boundaries:** browser evidence only — Chromium, one device scale, through the production server;
no Electron window was opened, so desktop acceptance stays with [KL33](#kl33-impl),
[M1](#m1), [KL37](#kl37) and [KL38](#kl38-impl). No screen reader or accessibility tree is driven; the
matrix photographs and asserts geometry, not assistive technology. The twelve creator cells are
date-bound: they render today's date, `capturedOn` records the day, and a recapture on another day
will differ in those images alone. The PNGs are not committed; the manifest's hashes are what makes a
future recapture comparable. Nothing here claims the stored `after` set was confirmed or replaced.

**Commit:** `b0f8260` (5 files, no push): the tool, the spec, the manifest, `package.json` and
`eslint.config.js`. This record, the map change, the definition's status line and the testing-guide
section are the documentation commit that follows it.

<a id="m1"></a>
#### M1 — macOS packaging acceptance, still separately gated
- **Status:** PROPOSED; existing acceptance remains DEFERRED until separately approved. **Owner:** coordinator with user-operated native steps. **Needs:** approved macOS support intent, explicit native execution exception/user-operated workflow, user present and final relevant desktop state. Does not block other tasks.
- **Sources:** (l), (d.6), (m.2); the existing M1 identifier and historical records are retained.
- **Decision gate:** Ask whether to proceed, architecture/format, and unsigned local acceptance versus distribution signing/notarization. No credentials or external publishing are assumed.
- **Scope:** Arm64 DMG first unless another target is requested; the user starts and observes each native build/mount/install/launch. Record sandbox/entitlements and base resolution, routes/empty storage/locales, and native saving if implemented. Never bypass Gatekeeper or claim macOS support from a Linux cross-build.
- **Exit/evidence:** Record codesign, spctl and launch output verbatim, step by step. Either native acceptance with precise signing/distribution limits or an explicit unsupported-distribution outcome with the blocker recorded.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval, required user-run/observed steps, permission/signing decisions or blockers needing input; explain the needed response.
- **Commit:** After approval and acceptance, commit approved packaging changes and truthful acceptance/unsupported records under the commit contract.

<a id="kl37"></a>
#### KL37 — Decide and verify Windows packaging only if wanted (DEFERRED 2026-12-04)
- **Status:** DEFERRED 2026-12-04 on its own gate answer, with a written trigger; see the
  [deferral record](#kl37-defer). **Owner:** coordinator. **Needs:** KL02's support decision, authorized Windows environment/native execution authority and final relevant desktop state. Independent of web/Linux closure.
- **Sources:** (f) Windows prerequisite, (d.6), (m.2).
- **Decision gate:** Ask whether Windows support is wanted, architecture/package format and native execution authority; otherwise defer with a trigger. Signing is a separate explicit choice.
- **Scope:** Empirically re-resolve required optional tooling without handwritten lock entries or trusting previously ineffective flags. Do not blindly overwrite the accepted Linux lock or infer failure/support from configuration.
- **Exit/evidence:** Audit/install/package/launch in the authorized environment, exercise routes/locales/saving/platform security and record measured acceptance, or explicit deferral with alternatives and trigger.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or platform/environment/signing choices; explain the needed response.
- **Commit:** After approval and acceptance, commit approved platform/lock changes and acceptance, or explicit deferral, under the commit contract.

<a id="kl37-defer"></a>
#### KL37 — Windows packaging deferred with a written trigger (DEFERRED 2026-12-04)

- **Status:** DEFERRED 2026-12-04. **Owner:** coordinator. **Needs:** [KL02](#kl02-impl)'s support
  decision, which deferred the Windows native exception to this task and is now satisfied by the
  deferral below; independent of web closure, of [KL38](#kl38) (deb-only scope) and of
  [KL40](#kl40). Reopens only on the trigger at the end of this record.
- **Gate, answered 2026-12-04:** *"Defer with a written trigger"* for the scope, *"Both, x64 only"*
  for an artifact if one is ever built, and *"Unsigned, local only"* for signing. The artifact and
  signing answers are recorded as **intent**, not as an approved change: nothing was built.

**What was measured before answering** (read-only; `.git/duely-batch-20261202/kl37/`)

| Fact | Value |
| --- | --- |
| Packaging configuration | `electron/package.json` declares `linux.target: ["deb"]` and a `mac.category`; there is **no `win` block** |
| Support decision | KL02's table: *Windows — unsupported; KL37 stays deferred behind its own gate*, and its gate kept the native Windows exception deferred |
| Execution environment | Docker on an arm64 macOS host; the gate image reports `linux arm64`, and **Wine is absent** (`which wine` exits 1, `--network none`) |
| Packaging toolchain present | `electron-builder` 26.18.1, `electron-builder-squirrel-windows` 26.18.1 and `electron-winstaller` 5.4.0 are installed in that image |
| Windows artifacts in the tree | none: no `.exe`, `.msi` or `.dmg` exists anywhere, and no Windows package has ever been built |

**The (f) prerequisite, re-measured rather than repeated.** The (f) block recorded that Linux lockfile
regeneration had pruned 13 Windows-only optional electron-builder nodes and that the lockfile named the
Squirrel Windows peer *without its package entry*. That specific gap is **not present in today's
lockfile**: `electron-builder-squirrel-windows` 26.18.1 and `electron-winstaller` 5.4.0 carry
`resolved` and `integrity` (both marked as peers), `@electron/windows-sign` 1.2.2 is an optional
entry, and the first two are installed in the gate image. There is no `nsis` or `winCodeSign` lock key
at all, because electron-builder fetches those at build time. This corrects the stale half of (f); it
does **not** make Windows supported and it does not prove a build would succeed — no build was run.

**Why the deferral is the honest outcome here.** The build could at best be attempted in a Linux
container, and the artifact could never be launched: no Windows host or VM exists in this workspace.
This register does not accept configuration, a container build or an unlaunched installer as platform
evidence — the same rule that keeps the Linux x64 deb a *committed, verified-by-emulation* case and
macOS behind [M1](#m1). A Windows claim therefore needs a Windows machine, which is not here.

| Alternative | Why not chosen now |
| --- | --- |
| Build both x64 artifacts in Docker and inspect them | Possible shape (the user selected it as intent), but it produces an installer nobody ran; it is only worth doing when the trigger asks for it |
| Native acceptance on a supplied Windows machine | Impossible today: it needs a Windows host and the user present to install and launch |
| Decline Windows permanently | Rejected by the gate answer: the user chose a deferral with a trigger, not a refusal |

**The trigger that reopens KL37** — any one of these:

1. a Windows x64 machine or VM under the user's control, with native execution authorized: build both
   artifacts, install the NSIS one, launch it, then exercise the five routes plus the empty-storage
   redirect, both locales, saving through the platform dialog and the sandbox/security read-back,
   recording every output verbatim;
2. a request for a build-only artifact: build the **NSIS installer and portable zip, x64 only,
   unsigned**, inspect both and record them as *built, never launched* — explicitly not support
   evidence, in the shape of [KL02 x64](#kl02-x64);
3. a hoster or upstream asking for a Windows distribution: the answers above then supply the shape.

**Not done:** no `win` target or installer configuration added, no lockfile or dependency change, no
build, no artifact, no signing configuration or certificate, no Windows support claim, and no change
to the deb-only scope, which stays [KL38](#kl38)'s to confirm.

**Evidence:** `.git/duely-batch-20261202/kl37/` holds `README.md`, `container.txt`, `config.txt` and
`lockfile.txt` — the commands above and their verbatim output from 2026-12-04. No gate ran because
nothing in the tree changed.

**Commit:** this record, the map change and the definition's status line are the whole change; there is
no code commit.

<a id="kl38"></a>
#### KL38 — Reconsider deb-only scope without automatically restoring AppImage (RETAINED 2026-12-04)
- **Status:** RETAINED 2026-12-04 on its own gate answer: the scope stays the deb, and that artifact was
  rebuilt from the current tree, installed and driven; see the [retention record](#kl38-impl).
  **Owner:** coordinator. **Needs:** KL02's distribution intent and the final desktop state, both settled
  by now.
- **Sources:** (m.2) and historical (g) packaging assumptions.
- **Decision gate:** Ask whether deb-only remains sufficient and why another format is needed; benefits must justify acceptance and maintenance cost.
- **Scope:** Retain deb-only with refreshed rationale, or add only an explicitly selected target and actually install/mount/run it in an authorized suitable environment. AppImage extraction alone is not normal mounted-form acceptance.
- **Exit/evidence:** Selected artifact contents, licences, sandbox, routes/locales/saving and installation/mount/run verified. Keep unavailable FUSE/native acceptance explicit; retention is a valid outcome.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or distribution-format/runtime-environment choices; explain the needed response.
- **Commit:** After approval and acceptance, commit selected packaging/evidence changes or refreshed deb-only decisions under the commit contract.

<a id="kl38-impl"></a>
#### KL38 — The deb-only scope retained, with the artifact rebuilt and driven (RETAINED 2026-12-04)

- **Status:** RETAINED 2026-12-04. **Owner:** coordinator. **Needs:** [KL02](#kl02-impl)'s distribution
  intent and the final desktop state — [KL33](#kl33-impl)'s native saving and [KL41](#kl41-impl)'s notice
  are both in the tree, so the artifact could be exercised as it ships. Does not depend on
  [KL37](#kl37-defer), [KL39](#kl39) or [KL40](#kl40).
- **Gate, answered 2026-12-04:** *"Retain deb-only"* for the scope, *"Fresh build replacing the `dist/`
  deb"* for the artifact, and *"Install, launch, routes, locales, saving"* for the verification. The
  first answer is the decision; the other two fixed how it would be measured.

**What the decision rests on** (measured in `.git/duely-batch-20261202/kl38/` before the gate was asked)

| Fact | Value |
| --- | --- |
| Target | `electron/package.json` declares `linux.target: ["deb"]`; no AppImage, rpm, snap or flatpak target exists |
| Mount capability | the container is `aarch64` / Debian 13 trixie with **no `/dev/fuse`** and **no `fusermount`** |
| What an AppImage could be here | `--appimage-extract` only — which (m.2) already rules out as normal mounted-form acceptance |
| The artifact in the tree | `dist/duely_2.0.0_arm64.deb`, 97,279,596 B, `d7c25bc1…`, from **2026-11-11**, i.e. Electron 45.2.3 and before KL25, KL33, KL34 and KL41 |

Retention is the outcome because the deb is the only Linux artifact this workspace can accept in the
form a user meets it — installed by `dpkg`, then launched — while a second format would either ship with
weaker acceptance than the deb has or leave the project maintaining a target nothing here can mount. The
weak artifact was the *deb itself*: two runtimes and four accepted tasks behind the tree, so it was
rebuilt rather than argued about.

**The rebuilt artifact** (build B3; `dpkg-deb -I` / `-c`, payload extracted and hashed)

| Fact | Value |
| --- | --- |
| Package | `duely_2.0.0_arm64.deb`, **97,137,736 B**, `sha256 c3a4b9f5…`, `Installed-Size 289,169` |
| Control fields | `duely` 2.0.0, `arm64`, `MPL-2.0`, maintainer `Till Affeldt <t.affeldt@tu-braunschweig.de>`, description present, and the nine `Depends` the previous deb declared |
| Client payload | **43** files, 4,049,735 B; every hash equals this tree's `--target electron` build; main bundle `dd7e40b0…`; `LICENSE` `2684de17…` |
| Launcher | `ELF 64-bit LSB pie executable, ARM aarch64`, 226,758,024 B; `chrome-sandbox` 0755 root in the payload |
| Desktop entry | `Exec=/opt/Duely/duely %U`, `Categories=Office;`, 180 B |
| postinst | 2,855 B, both branches present; on install it chose the **namespace branch** because `unshare --user true` succeeds |
| Install | `dpkg -i` exit 0, **164** files, `/opt/Duely`, `/usr/bin/duely` → `/opt/Duely/duely`, `/usr/share/applications/duely.desktop` |

**What the installed package did** (48 checks, `--network none`, uid 1000 under Xvfb, arm64 native)

- A root launch without `--no-sandbox` is still refused by Electron's own policy, and no process carries
  the flag; every app process runs as uid 1000.
- The runtime identifies itself as `Duely/2.0.0 Chrome/156.0.8078.109 Electron/45.5.0` on
  `X11; Linux aarch64` — the version the tree depends on, not the one the old artifact carried.
- The renderer carries **`Seccomp: 2`** and `NoNewPrivs: 1`. Unlike the emulated x64 run, the BPF filter
  itself is present here, so the sandbox claim needs no fallback.
- Seven route states render with their own shipped titles: the empty-storage redirect to `/settings`, the
  settings, about, legal and 404 states, a deep unknown path, and the seeded creator
  (`Duely – Settings`, `Duely – About`, `Duely – Imprint`, `Duely – Not found`, `Duely – iCal generator`).
  English and German labels come from the `en.json`/`de.json` inside the deb, including the German title
  `Duely – Einstellungen`.
- **36 of 36** requests stayed on `app://`, with 0 console errors, 0 page exceptions and 0 failed
  requests. The single network log entry is KL41's probe of `app://duely/assets/legal-notice.json`
  returning 404: the build ships only the example file, so the desktop app keeps the shipped placeholder,
  which is the documented default rather than a defect.

**The real GTK dialogue, driven four ways**

| Case | Measured |
| --- | --- |
| Accept | 137 B written, sha `e237f878…`, byte-equal to the requested calendar, no BOM, 8 CRLF, **0** bare LF; dialogue closed |
| Cancel | `{saved: false}`, folder unchanged |
| Overwrite | the second calendar replaces the first (sha `68c7f762…`), still byte-equal |
| Refused write | `EACCES: permission denied, open '/tmp/kl38-save/locked.ics'` reaches the renderer as a rejection |

**Determinism, and the one file that is not deterministic.** Three builds of the same tree:
B1 97,138,492 B `f9a2803c…`, B2 97,138,692 B `5eaff75e…`, B3 97,137,736 B `c3a4b9f5…`. Their payloads
hold **132** files; **131** are byte-identical build to build. The only difference is
`usr/share/doc/duely/changelog.gz`, whose gzip header carries the build time, so the `.deb` bytes differ
per build and only the payload claim is made.

**Controls, each rendered**

| Control | Expected | Actual |
| --- | --- | --- |
| The payload comparison | fails, naming the file | one byte appended to the first shipped client file → `assets/duely-small.png` reported, nothing else |
| The superseded 2026-11-11 deb, same driver | fails on its own build | `dpkg -i` succeeds and the driver stops at the version check: measured `Electron/45.2.3` against the tree's `45.5.0` |
| Root launch | refused | exit 1 with Chromium's own refusal message |
| A destination it cannot write | rejection, not success | `EACCES` as above |

**Runs I kept rather than tidied.** `package-3` failed on my own parser: `Description` is folded in
`dpkg-deb -I`, so the field read empty until the check asked for the value directly. `launch-1` failed on
a stale expectation from the copied KL02 harness — it asserted the single pre-KL25 document title — and
`launch-4` ran before its install existed because `package-3` had aborted. Each failure is beside the run
that replaced it.

**The artifact that was replaced:** `dist/duely_2.0.0_arm64.deb` held the 2026-11-11 build
(`d7c25bc1…`, 97,279,596 B). It now holds B3, byte-identical to `artifact/duely-b3.deb`. `dist/` is
git-ignored, so this is a local artifact and not a commit.

**Boundaries:** no AppImage, rpm, snap or flatpak was built, added or configured; no FUSE mount was
attempted because this environment has none, so the reason an AppImage cannot be accepted here stands as
measured rather than argued. No signing, no CI, no macOS or Windows work, no second device scale, and no
claim about native x86-64 — that remains [KL02 x64](#kl02-x64) under Rosetta. Nothing here restates a
contrast or visual comparison; [KL36](#kl36-impl) owns the browser matrix.

**Evidence:** `.git/duely-batch-20261202/kl38/` — `README.md`, the harness (`Dockerfile`, `run.sh`,
`packaging.cjs`, `installed.cjs`), `packaging.json` and `installed.json` (22 + 48 checks), the three
debs, the 10 screenshots, every log, the determinism comparisons and `control-old-deb/`.
**Reproduce:** `sh .git/duely-batch-20261202/kl38/run.sh build && …package && …launch`.

**Commit:** no product change — the decision was retention, so this record, the map change, the (m.2)
update and the testing-guide section are the whole commit.

<a id="kl39"></a>
#### KL39 — Final approved integration, acceptance and residual-risk reconciliation
- **Status:** ACCEPTED 2026-12-04; documentation only, no code commit (see the [delivery record](#kl39-impl)). **Owner:** coordinator. **Needs:** only named approved completed scopes; separately approved integration scope. Optional/deferred tasks are not silently included.
- **Gates, answered 2026-12-04:** *"Full final battery"*, *"Close the ledger with a standing watch item"*, *"No review"* (the T1 workflow was not reviewed), *"Register only"* (the Testing Guide is untouched by this task), and — after the audit measurement — *"Fix nothing, open a task"* for the four dev-scope advisories, which are [KL45](#kl45).
- **Sources:** All original sections and task records.
- **Decision gate:** Approve the named integration/gate scope and residual-risk outcome; pause for unresolved deltas. No blanket code review is assumed. If requested, separately define/approve its target and use one review agent covering completeness, correctness and impact.
- **Scope:** Integrate named disjoint candidates if any and use proportional Docker gates, including broad final gates for shared date/form/dependency/runtime changes. Reconcile the [18-finding audit ledger](#audit-remediation): each baseline identity and any new finding needs a verified remedy, explicitly accepted risk/deferral or visible pending owner/decision; do not declare all audit remediation complete while entries remain pending. Keep npm, emitted-code, embedded-runtime and OS/image scopes distinct. Reconcile stale ownership/baseline pointers without deleting provenance. Testing Guide procedures/results are updated only when explicitly included; this file keeps task ownership.
- **Exit/evidence:** Strict installs/dependency graph; app/spec/server/Electron/E2E types; lint; named unit outcomes in UTC/Berlin plus approved additional zones; builds; server/protocol probes; real content/persistence/download guards; scans; relevant final deb launch, licences and visual evidence. Account for every discrepancy. Every original issue has a verified repair, conscious retention, pending decision, upstream/environment blocker or disproved/historical outcome.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for integration approval, residual-risk acceptance or unresolved gate deltas requiring input; explain the needed response.
- **Commit:** After approval and acceptance, commit approved integration and final task/limitation/evidence reconciliation under the commit contract, then stop; no push or automatic successor.

<a id="kl39-impl"></a>
#### KL39 — The final battery on the assembled tree, and the audit delta it hands to KL45 (ACCEPTED 2026-12-04)

**Identity.** `f19ba6b`, clean at entry, with T1's packaging workflow already committed and never run on
a runner. Only Docker executes: `node:26-slim` for the dependency gate (Node 26.14.0, npm 11.21.3) and
the retained `duely-kl43:implementation` image for everything else, with `client/`, `e2e/` and
`playwright.config.ts` mounted over that image's snapshot. The mount is not decoration: without it the
browser suite silently covers 102 of 109 cases, which is [KL44](#kl44-impl)'s own finding. Root manifest
`64ffb0fc…`, root lock `8c9e3dc7…`. No source, manifest, lock, workflow or packaging input was changed by
this task.

**The battery, once.**

| Gate | Result |
| --- | --- |
| strict `npm ci`, full and `--omit=dev` (`--strict-peer-deps --engine-strict`, lifecycle off) | exit 0 / exit 0 |
| `npm ls --all`, both scopes | exit 0, no invalid or missing node |
| `tsc --noEmit`: app, spec, server, Electron, and both browser specs via `--ignoreConfig` | 0 errors in all five |
| deliberate negative control (`const n: number = "x"`) | exit 2, as designed |
| `npm run lint` | exit 0 |
| units, UTC / Europe/Berlin / America/Los_Angeles | 31 files, **466 passed** in each |
| `build:prod` / `build:electron:prod` | exit 0 / exit 0 |
| browser suite, first run | **109 passed, 7 skipped** of 116, 58 cases per project |
| browser suite, repeat run | 1 failure, the known picker flake (below) |
| HTTP matrix, licences, as-shipped and published-asset probes | 49 PASS, matrix **39/39**, licences 2 + 3 files, 0 failures |
| deb rebuilt from the tree | **22** packaging checks |
| deb installed and driven offline | **48** launch checks |
| full-scope npm audit | **4** findings |
| production-scope npm audit | **0** |

**The repeat, and what it does not say.** The second browser run failed one case: the UI5 picker's end
field on `America/New_York` in German came back with its value doubled
(`28.03.2032, 02:45:4528.03.2032, 02:45:45`). Three isolated runs of that case on this tree failed once,
and [KL44](#kl44-impl) measured 2 of 3 failures on its own tree against 1 of 3 on a pre-change client
snapshot. This is the pre-existing flake with a known rate, not a regression the assembled tree
introduced, and it is recorded here rather than retried until green. The other known flake — KL26's
download timeout — did not appear in either run.

**The deb.** Built in a copy of [KL38](#kl38-impl)'s harness retagged `duely-kl39:*`, so KL38's images and
records were not overwritten: 97,138,792 B, sha256 `f312456d…`, 164 payload entries, postinst exit 0 on
the unprivileged-namespace branch (`0755`), a clean `dpkg -i`, and `update-alternatives` wiring
`/usr/bin/duely`. Installed and launched offline under Xvfb it served **7 route states** and both
locales, answered **36 of 36** requests on `app://`, kept the renderer at seccomp 2 with `noNewPrivs` 1,
still refused a root launch without `--no-sandbox` (exit 133), and drove **4** save cases through the real
GTK dialogue: accept wrote 137 B equal to the request with 8 CRLF lines and no BOM, cancel left nothing,
overwrite replaced the file, and a refused name was refused. Its one error is explained: an absent
`assets/legal-notice.json` makes KL41's placeholder appear, which is the documented behaviour.

The payload hash `dd7e40b0…` is the **same** one KL38 measured from `ca947d2`, so the packaged application
is byte-identical across the two trees while the container differs by 1,056 B. KL38's three runs on a
single tree spanned 97,137,736 / 97,138,492 / 97,138,692 B with that same payload: the difference is
FPM's own changelog timestamp, which is also why the deb is not byte-reproducible. No size difference in
this record implies a code difference.

**The one delta this task does not close.** The registry audit is the only gate whose input is not in the
tree, and it moved: four development-scope advisories now name versions that have not changed since
[KL05](#kl05)'s zero, two of them versions this project holds by the overrides KL05 itself added.
`npm audit fix` was measured to take the count from 4 to 7 while proposing a downgrade of the packaging
chain. The findings, the two scoped candidates that were measured in resolution only, and the dated watch
item are recorded in the [audit qualification](#audit-remediation); the disposal is [KL45](#kl45), opened
as proposed and **not started**. The production scope is still zero.

**Also reconciled, without deleting provenance:** KL03's `79c5d95a…`/`b1ba0291…` baseline identity is
superseded by `64ffb0fc…`/`8c9e3dc7…`; KL03's "remain OPEN" ownership sentence is marked as its 2026-11-20
state rather than corrected in place; and KL05's revisit trigger gains the second condition that actually
fired. The T1 packaging workflow is registered in the map as a tree fact with no platform evidence behind
it, because no leg has run.

**Boundaries:** no integration was needed — the completed scopes were already disjoint and committed — so
no code was reviewed, merged or changed; the [Testing Guide](TESTING_GUIDE.md) is untouched on the gate
answer *register only*; nothing is committed before approval and no push is authorized.

**Evidence:** `.git/duely-batch-20261204/kl39/` — `README.md`, `deps.sh` with its logs, graph, identity
and both audit JSON files, `gates.sh` with every gate log, the picker isolation run, the three remediation
probes (`fixprobe.sh`, `fixprobe2.sh`, `fixprobe3.sh` and their audit JSON), `kl40-run.log` for the reused
HTTP and licence harness, and `deb/` for the retagged packaging harness with `packaging.json`,
`installed.json` and the ten launch screenshots.
**Reproduce:** `sh deps.sh <repo> <evidence>`, `sh gates.sh <repo> <evidence>`, then
`bash deb/run.sh all`.

**Commit:** one documentation file, this one. It carries this record, the map change, the two reconciled
pointers, the audit qualification and the KL45 definition; no code, manifest, lock, workflow or packaging
input changed, and nothing was pushed by the task itself. There is no code commit to name, which is why
this record cites none: a commit cannot contain its own hash.

<a id="kl40"></a>
#### KL40 — Correct server fallback policy and retain/distribute licence notices (ACCEPTED 2026-12-04)
- **Status:** ACCEPTED 2026-12-04 and committed as `52b915d` (2 files, no push); see the
  [delivery record](#kl40-impl). **Owner:** coordinator. **Needs:** KL01's regression evidence and
  [KL02](#kl02-impl)'s distribution intent, both satisfied; KL23's deployment-neutral metadata left no
  hoster configuration pending. Ran independently of client architecture.
- **Gate, answered 2026-12-04:** *"GET/HEAD, HTML, extensionless"* for the navigation rule, *"200
  with the SPA view"* for unknown routes, and *"Retain and verify only"* for the notices.
- **Sources:** (b.5/b.11); server/app.ts, Angular/build output and Docker/Electron packaging manifests.
- **Decision gate:** Ask which methods, Accept values, extensions/reserved asset paths and ambiguous extensionless requests qualify as SPA navigation. Decide unknown-route HTTP status separately from missing-asset 404s; a rendered not-found view does not establish server 404. Separately choose licence distribution and optional HTTP exposure; no compliance violation is presumed.
- **Scope:** Replace unconditional fallback only with approved policy. Retain/distribute required notices in server containers and Electron packages. If /3rdpartylicenses.txt exposure is selected, serve only that known artifact without broader filesystem access; preserve Express-5 alignment and deep/base routing.
- **Exit/evidence:** GET/HEAD/non-navigation methods, HTML/non-HTML Accept, missing/existing assets, nested routes, compression, true 404s and negative controls verified, with notice-distribution evidence.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for approval or HTTP-status/fallback/licence-exposure choices; explain the needed response.
- **Commit:** After approval and acceptance, commit approved server/packaging changes, probes and notice-distribution evidence under the commit contract.

<a id="kl40-impl"></a>
#### KL40 — The fallback corrected and the notices verified (ACCEPTED 2026-12-04)

- **Gate, answered 2026-12-04:** *"GET/HEAD, HTML, extensionless"* — only GET or HEAD, an Accept
  that negotiates to `text/html`, a last path segment without a dot and nothing below `/assets` may
  receive the application document. *"200 with the SPA view"* — the server keeps no route list, so an
  unknown extensionless route stays 200 and the client renders its not-found view. *"Retain and verify
  only"* — no HTTP route and no build change for the notices.

**The policy, as measured** (39 cases on the built production image, `evidence/http-matrix.json`)

| Request | Answer |
| --- | --- |
| `GET /`, `/settings`, `/about`, `/legal`, `/creator`, `/settings/connection/advanced`, `/settings/`, `/v1.2/settings` with `Accept: text/html` | 200, `index.html` byte-equal |
| `HEAD /` | 200, headers only |
| `GET /settings` with `*/*`, no Accept, or `TEXT/HTML` | 200, `index.html` (negotiation, not a substring test) |
| `GET /settings` with `Accept: application/json` or `text/plain` | 404 `text/plain` |
| `GET /definitely-not-here.txt`, `/missing.png`, `/main-DOESNOTEXIST.js`, `/.env`, `/.well-known/security.txt`, `/3rdpartylicenses.txt` with `Accept: text/html` | 404, never the page |
| `GET /assets/does-not-exist.png`, `/assets/nope`, `/assets/` | 404; `/assets` is still the static 301 to `/assets/` |
| `POST /settings`, `PUT /about`, `DELETE /creator`, `OPTIONS /settings` | 404 |
| Existing `styles-*.css`, `main-*.js`, `/assets/duely.svg`, `/favicon.ico`, `/index.html` | served as before, whatever the Accept |
| `GET /settings` or `/` with `Accept-Encoding: gzip` | 200, `content-encoding: gzip`, gunzips to `index.html` |

**Before and after, and the controls.** The same matrix against the unedited tree, built into the
same image, passes **23/39**; its 16 failures are exactly the requests that used to return 200 with
`index.html`. The pre-change `server/app.ts` (`sha256 52dc35d0…`), bundled with the same esbuild
settings and driven through the same cases, answers all 16 former-404 cases with 200 and `index.html`,
and keeps the other 23 — the matrix cannot pass vacuously. The image's own `CMD` and `USER node`
(uid 1000) answer root 200, `/settings` 200, and a missing asset, the licence path and a POST 404. A
written `assets/kl40-published.json` is served as `application/json` under either Accept, so KL41's
operator file is untouched by the policy; a missing `assets/*.json` is 404.

**Notices, retained and not exposed.** The production image carries `/app/LICENSE` (17,098 B,
`2684de17…`) and `/app/dist/server/static/3rdpartylicenses.txt` (112,001 B, `ba4793ee…`). The builder's
`dist/electron` — the directory electron-builder packages as `resources/app` — carries the same two
files, and [KL38](#kl38-impl)'s deb record shows them in the installed layout beside
`LICENSE.electron.txt` and `LICENSES.chromium.html`. No packaging input changed, and
`/3rdpartylicenses.txt` now answers 404 instead of the page, which is the gate's choice rather than an
omission.

**Gates on the committed tree:** four `tsc --noEmit` projects 0 errors, `npm run lint` 0, units
**31 files / 460 passed** in UTC and Europe/Berlin, E2E **109 passed / 7 skipped** — 58 on the
Express-served `server` project, 51 on `dev`, including KL41's published-notice case — and both
production images built from the pinned base.

**Runs I kept rather than tidied.** The first harness draft closed its own JSDoc on the `*/*` literal
and could not load; the first check for the new bundle looked for `isNavigation`, which production
minification renames — both were corrected before the recorded run, and the binary string checks
(`Not Found`, `/assets`) replaced the identifier test.

**Boundaries:** no licence route or directory access, no build or packaging change, no change to the
desktop `app://` protocol (it already answers a missing asset with 404 and a non-GET request with 405),
no new dependency, no route table. Unknown extensionless routes answer 200 by decision; a real 404 is
observable on any dotted or `/assets/` miss.

**Evidence:** `.git/duely-batch-20261202/kl40/` — `README.md`, the harness (`matrix.cjs`, `probe.cjs`,
`control-old.cjs`, `licences.cjs`, `default-user.cjs`, `published-asset.cjs`, `run.sh`), the before and
after matrices, the control, both licence inventories, the as-shipped run and every gate log.
**Reproduce:** `sh .git/duely-batch-20261202/kl40/run.sh all`.

**Commit:** `52b915d` — `server/app.ts` and one corrected client comment, no packaging change; this
record, the (b.5) resolution, the map change and the guide section are the documentation commit.

<a id="kl41"></a>
#### KL41 — Publish a legal notice without rebuilding (ACCEPTED 2026-12-04)
- **Status:** ACCEPTED 2026-12-04 and committed as `23cb868` (10 files, no push); see the
  [delivery record](#kl41-impl). **Owner:** coordinator. **Needs:** [KL24](#kl24-impl) delivered the
  honest copy this feature would point past; otherwise independent of web and desktop closure.
  Proposed by the KL24 gate, which chose source customization for the copy and a separate task for the
  operator route.
- **Sources:** [KL24](#kl24-impl)'s hoster-route answer; `client/app/legal/legal.component.ts` (`innerHTML` assembly), `storage.service.ts`, `server/app.ts` and the desktop storage boundary.
- **Decision gate:** Choose where an operator's notice lives — a persisted setting, a server-served document, or a build-time value — whether HTML or plain text is allowed, and who may set it. The page inserts the body with `innerHTML`, so the injection boundary has to be accepted explicitly, not discovered during implementation.
- **Scope:** Add only the selected mechanism, with a rendering path that escapes or sanitises (or forbids markup), EN/DE behaviour, desktop and server variants where reachable, and a fallback to the shipped placeholder. No legal-compliance claim and no silent replacement of an operator's notice.
- **Exit/evidence:** An operator publishes a notice without rebuilding; it renders in both locales on cold load and language switch; malicious markup is neutralised by test; a missing or unreadable source falls back to the placeholder; documents updated.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for the storage, rendering and authorization choices; explain the needed response.
- **Commit:** After approval and acceptance, commit the chosen mechanism, its tests and documentation under the commit contract; no push before [KL32](#kl32).

<a id="kl41-impl"></a>
#### KL41 — One deployed file, read at runtime, inside the sanitizer (ACCEPTED 2026-12-04)

- **Status:** ACCEPTED 2026-12-04 and committed as `23cb868` (10 files, no push); the record itself
  lands in the documentation commit that follows. **Owner:** coordinator.
  **Needs:** [KL24](#kl24-impl)'s copy, satisfied; the build's verbatim `assets/` copy and the existing
  `[innerHTML]` binding were already in the tree, so this adds no dependency and no server code.
- **Authorization:** 2026-12-04, verbatim: *"I follow your suggestion, please implement"*, with the
  three gate answers *"1A, 2A, 3A"* selected. **Acceptance:** 2026-12-04, verbatim: *"I accept KL41
  and all outstanding result. Please commit."* — given before the commit, so the hash, the map change
  and the definition's status line are in the documentation commit that follows.

**The gate, answered 2026-12-04**

| Question | Answer |
| --- | --- |
| 1 — where the notice lives | **A runtime file.** `assets/legal-notice.json` in the deployed tree, fetched at runtime and cached for the session; the language is chosen from the file; it is published by replacing that one file, with no rebuild, no server code and no new dependency; a later rebuild overwrites it |
| 2 — HTML or text, and through what | **One HTML fragment per locale** through the existing `[innerHTML]` binding and Angular's sanitizer, never bypassed; tests pin that `script`, `onerror=` and `javascript:` are removed while harmless markup survives |
| 3 — who may set it | **Whoever can write the deployed assets directory** — the server administrator on the web, the installing user on the desktop; no authentication, no in-app editor, no remote endpoint; absent means the shipped placeholder |

The shape follows from the answers: `{"en": "<fragment>", "de": "<fragment>"}`, one fragment per
language, a missing or blank language falling back to the other one and then to the placeholder,
`LEGAL NOTICE` staying the translated heading, and `LEGAL EDIT HINT` reworded to name the new file and
shown only in the placeholder state.

**What changed (10 files)**

| File | Change |
| --- | --- |
| `client/app/legal/legal-notice.service.ts` | new: `LEGAL_NOTICE_SOURCE = './assets/legal-notice.json'`, one `load()` memoised for the session, and `parseLegalNotice`, which rejects non-JSON, non-objects, arrays and blank values |
| `client/app/legal/legal.component.ts` | the placeholder is assembled synchronously as before; the fragment replaces the body when it arrives, the heading stays translated, `onLangChange` rebuilds without a second request, and an answer arriving after `ngOnDestroy` is ignored |
| `client/app/legal/legal-notice.service.spec.ts` | new, 7 cases: five parses and two service reads |
| `client/app/legal/legal.component.spec.ts` | 10 new cases: placeholder then notice, one request per session, the single-language fallback, five unreadable shapes, the sanitizer, and a late answer |
| `client/app/i18n-parity.spec.ts` | KL24's hint pin rewritten (see below) |
| `client/assets/i18n/en.json`, `de.json` | `LEGAL EDIT HINT` names `assets/legal-notice.json`, the JSON shape and the no-rebuild rule; 164 keys and CRLF preserved |
| `client/assets/legal-notice.example.json` | new: the documented shape with one fragment per locale; shipped as documentation, and nothing reads it |
| `e2e/app.e2e.spec.ts` | one case, 51 → 52, in the server project only |
| `INSTALL.md` | new "Publishing a legal notice" section: both deployment paths, the shape, the rules |

**Behaviour now**

- `/legal` still renders immediately. The placeholder, its default message and the edit hint are
  assembled in the constructor exactly as before, and the shipped placeholder returns whenever the
  file is absent, unreadable or unusable — so a missing or slow file cannot blank the page.
- With a file present the heading stays `Legal notice` / `Impressum`, the operator's fragment replaces
  the body and the hint disappears, because it no longer describes the page. A language switch
  re-selects the fragment from memory: the case counts requests and sees one.
- The two hosts answer absence differently and both are covered: the Express static root plus the SPA
  catch-all returns `200 text/html` for a missing asset, which `responseType: 'text'` lets
  `parseLegalNotice` reject, while a file protocol answers `404`. Declaring `responseType: 'json'`
  would have turned the first case into a parse error instead of an honest absence.
  [KL40](#kl40-impl) changed the server's answer on 2026-12-04 — a missing asset is now `404` — so the
  parse rejection stays only as a defence for other servers.
- One file, not two: an operator publishes one language or both, and a reader in the other language
  gets the published one rather than the placeholder. That is deliberate — a notice in the wrong
  language beats no notice.

**What the sanitizer actually does, measured**

The second gate answer described the tests, not the allowlist. A throwaway probe rendered one hostile
fragment in the container because my first fixtures used `id` attributes and failed: Angular 22 strips
`id`, `data-*` and `style` **attributes** while keeping `class`, drops `script` and `style` elements
together with their text, and removes `javascript:` URLs while keeping `p`, `b`, `em`, `img`, `a`,
tables and lists. The specs and the browser case therefore hook on classes, and one assertion states
that a `style` attribute does not survive — an assumption of mine that the measurement corrected.

**Gates (Docker, `--network none`, image `sha256:19dda1d0…`)**

| Gate | Result |
| --- | --- |
| Units on UTC, Europe/Berlin and America/New_York | **460/460** on each host (443 accepted + 17 new) |
| Lint | exit 0, **no problems reported** |
| Application, spec and Electron type-checks | 0 / 0 / 0 errors |
| Build-script suite | exit 0 |
| Electron production build | exit 0; the preload still carries `duely:save-ics` |
| Production server build | exit 0; `assets/legal-notice.example.json` is deployed and no `legal-notice.json` is shipped by the build |
| Production Chromium suite | **52/52** passed, retries 0 (51 accepted + the KL41 case) |
| Source parity / preservation | **149** source files matched the image after every gate; **12,480** protected artifacts unchanged |

**Negative controls, each rendered**

| Control | Expected | Actual |
| --- | --- | --- |
| The mechanism disabled (`publishedNotice()` ignored) | the notice cases fail | exit 1, **4 failed / 456 passed**, and the log names the four: placeholder-then-notice, one request per session, the single-language fallback and the sanitizer |
| The sanitizer bypassed (`bypassSecurityTrustHtml` plus a template swap) | only the sanitizer case fails | exit 1, **1 failed / 459 passed**, naming `neutralises script` |
| The mechanism disabled, in the browser | the KL41 case fails | exit 1, **1 failed**, `element(s) not found` for the published text |
| Everything restored | the case passes again | **1/1 passed** |

The five placeholder cases stay green under the first control on purpose: disabling the mechanism
changes what is rendered, not whether absence falls back, so they are not evidence of the feature and
their passing is not overclaimed.

**Evidence:** `.git/duely-batch-20261202/kl41/run-2/` holds `gates.json`, one log per gate, the 52-case
result tree, the three control runs and the recovery run. `run-1/` is kept: it stopped on my own
harness — the production build and the suite were given one name, so the second write to the same
evidence file would have failed — before any control ran. `smoke-1…3/` and `probe-1/` are retained
too: they found the null-language type error, the service-request ordering and the sanitizer allowlist
before a gate claimed anything.

**Boundaries:** the notice is read once per session, so replacing the file while `/legal` is open is
seen on the next visit or reload, not live. Nothing authenticates the publisher: whoever can write the
assets directory sets the notice, which is the third answer, not an accident. The web path assumes the
server's static root — the container serves `dist/server/static/browser`, so the file goes to
`…/assets/legal-notice.json`; a deployment served from a different root must place it in that root's
`assets/`. The desktop app resolves the same relative URL beside its `index.html`, but no Electron
window was opened for this task: that path is constructed and built, not driven, and the record says so
rather than implying a measurement. Rebuilding the application overwrites `assets/` and with it an
operator's notice. The example file ships in the deployed assets as documentation and is never read.
No screenshot is attached; the browser case asserts text and selectors, not appearance, and the visual
matrix stays [KL36](#kl36)'s. Nothing here is a legal-compliance claim.

**Commit:** `23cb868` (10 files, no push): the service, the component, both specs, the parity guard,
both locales, the example notice, the browser case and `INSTALL.md`. This record, the map change and
the definition's status line are the documentation commit that follows it, which also records the
[KL35 follow-up](#kl35-forms)'s acceptance and hash from `045cb8f`.

<a id="kl42"></a>
#### KL42 — Show the week number of the selected date (DECLINED 2026-12-04)

- **Status:** DECLINED on 2026-12-04, the day it was opened, on the user's judgement that the number
  is not wanted: *"The calender week above the date time picker is not necessary."* **Owner:**
  coordinator. **Needs:** the approved [UI5 picker migration](#ui5-picker-impl) and
  [KL26](#kl26-impl)'s locale behaviour, both in the tree.
- **What happened before the decline.** The KL34 gate answered *yes, as a separate task* for week
  numbers after the measurement below, and the instruction that accepted KL34 said to continue here.
  The four gate answers — **beside the label**, **ISO 8601 everywhere**, **the start date only**,
  **read-only text** — were implemented and gated: 469 units on three hosts, 51 production browser
  cases, three attributable negative controls and a recovery run. The result was then shown in the
  running app and judged unnecessary, so it was removed rather than tuned. The tree is byte-identical
  to `c6d3843`, and no gate result of that prototype describes the shipped product.
- **Where the withdrawn work lives.** One stash, `KL42 week-number readout: withdrawn 2026-12-04`,
  holding the eight files the prototype touched — the arithmetic and its spec, the picker presentation
  and its spec, the two start-field bindings, one `WEEK` key per locale and one browser case — plus the
  documentation written for it. It is a reference for a future decision, not a deliverable: restoring
  it would need a new approval and a fresh gate run.
- **Sources:** (i.8); `client/app/shared/ui5-date-picker/` (the wrapper, its runtime service and three
  specs), the date fields in `client/app/creator/appointment-form`, `client/app/creator/export-plan.ts`
  and both locale files.
- **Why this was a feature rather than the repair (i.8) declined.** (i.8) was a dead Material
  `@Input`; the UI5 migration had already deleted it, so KL34 had nothing to remove. What remained is a
  gap the register never claimed: with the date picker open, the calendar draws a `Week Number` column
  beside `Sun`…`Sat` — **two** such headers across **fourteen** rows, weeks 49–52 in the December 2026
  grid — so a week could be read off the grid, but nothing stated the week of the date actually in the
  field.
- **Scope that was implemented and withdrawn:** one presentation of the selected date's week number in
  the existing picker surface, in both locales, with the numbering system explicit and tested. No new
  dependency, no second calendar, no change to stored dates, ICS output or the recurrence vocabulary;
  UI5's own week column stayed as it was.
- **Exit criteria the prototype met, and the one that decided it:** the number matched an independent
  calculation at year boundaries (2026-12-31, 2027-01-01 and a 53-week year), after a language switch
  and in both themes; a spec pinned the chosen system; a negative control showed a Sunday- and a
  Monday-based expectation disagreeing on the same date. None of that answered the question that
  actually decided the task — whether the number is wanted at all — and that was answered *no*.
- **Commit:** none, and none is planned. A decline needs no code; this record is documentation only.

<a id="kl43"></a>
#### KL43 — One caption per date row, larger, instead of two (ACCEPTED 2026-12-04)

- **Status:** ACCEPTED 2026-12-04 and committed as `84602ff` (4 files, no push); see the
  [delivery record](#kl43-impl). **Owner:** coordinator. **Needs:** [KL34](#kl34-impl)'s measured
  layout and the `.field-row` / `.field-label` vocabulary the Material conversion introduced, both in
  the tree.
- **Sources:** the `From`/`To` rows of `client/app/creator/appointment-form/`, the caption inside
  `client/app/shared/ui5-date-picker/`, and `e2e/app.e2e.spec.ts`.
- **Why it is a defect rather than a preference.** Each date row printed its field's name twice: once
  as a `.field-label` span in front of the control, and once inside the caption the picker draws above
  it. Two names for one control, one of them not associated with anything, and the row reads as a
  prompted field while the picker's own label is already the field's accessible name.
- **Scope:** Remove only the two inline captions, keep the composed `From: Select date and time` line
  the picker already owns, and set that caption 1.3x its previous size on those two rows alone. No
  locale key, no other screen, no export path, no change to what a picker accepts or emits.
- **Exit/evidence:** One caption per date row, above its control, at 1.3x the previous size; a picker
  outside those rows keeps the old size; a control that restores the duplicate, reverts the size or
  widens the scope fails the case.
- **Commit:** `84602ff` (4 files, no push); this acceptance record follows it. The push hold still
  runs to [KL35](#kl35)'s acceptance.

<a id="kl45"></a>
#### KL45 — Remediate the four development-scope advisories the audit now reports (SUPERSEDED)
- **Status:** **SUPERSEDED by [KL48](#kl48) on 2026-12-05** and retained as history: it was opened by
  [KL39](#kl39-impl)'s measurement on 2026-12-04 and stayed PROPOSED and stopped; nothing was applied
  under this ID. **Owner:** coordinator. **Needs:** nothing beyond the committed
  tree; the findings, the two measured candidates and the rejected `npm audit fix` are already in the
  [audit qualification](#audit-remediation).
- **Sources:** (d.2), (d.6), (m.1); `package.json`'s `overrides`, `package-lock.json`, and the
  [explicit 18-finding audit requirements](#audit-remediation).
- **Decision gate:** choose a remedy for each of the four identities — `cross-spawn` 7.0.6, `glob` 14.0.4,
  `glob`'s nested `minimatch` 11.0.5 and `tar` 7.5.22 — after the alternatives comparison this register
  requires. The candidate that reached zero findings is a global major override of `tar` to 8.x, outside
  every parent's declared `^7.5.7`, so it needs an explicit decision about its packaging consequences; a
  fallback that leaves `tar` on 7.x needs an explicit residual-risk acceptance with a dated trigger. Ask
  before any override, lock regeneration or downgrade.
- **Scope:** The development-scope dependency tree only. These four are `dev: true`, so no product,
  server, Electron-runtime or OS/image scope changes follow from them; the production audit is already
  zero and must be measured again rather than assumed. No `npm audit fix --force`, no hand-edited
  lockfile, no downgrade of the packaging chain to the `latest` tag, no audit suppression.
- **Exit/evidence:** A strict install and graph of the changed manifests; both audits with finding
  identities before and after; the packaging consequence measured rather than argued — the deb rebuilt,
  installed and driven from the changed tree — plus the lint, type, unit, build and browser gates. If the
  `tar` line stays on 7.x, a written residual-risk acceptance naming the reachability argument and the
  revisit trigger.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for the remedy choice or the
  residual-risk acceptance; explain which identities each answer leaves open.
- **Commit:** After approval and acceptance, commit the overrides, the lock and the record, then stop; no
  push or automatic successor.

<a id="kl46"></a>
#### KL46 — Names in the Dockerfile, digests in Compose, Alpine runtime (ACCEPTED 2026-12-05)
- **Status:** ACCEPTED 2026-12-05, implemented and verified the same day; see the
  [record](#kl46-impl). The naming half — a pin supplied by the caller — was reversed on 2026-12-05 by
  [KL50](#kl50), which removed the digests from the tree; the Alpine runtime decision and the measurement
  behind it stand.
  **Owner:** coordinator. **Needs:** the measurement in `.git/duely-batch-20261204/base-probe/` and the
  committed tree at `aca5ed5`.
- **Sources:** [KL04](#kl04-impl)'s base decision and the trigger it wrote; the `Dockerfile`'s digest pin;
  the user's question of 2026-12-05 about names versus hashes and about the smallest attack surface.
- **Gates, answered 2026-12-05:** *"Digest outside the file"* — the Dockerfile shows names and the
  caller supplies the pin — and *"node:26-alpine"* for the production stage. The base refresh was
  excluded from this scope and became [KL47](#kl47).
- **Decision gate:** which naming policy the base follows, and which family the runtime ships on. A
  family change needs the measurement first and KL04's probes repeated afterwards.
- **Scope:** the `Dockerfile`'s three `FROM` lines and header, `docker-compose.yml`'s three build
  sections, the four sentences in README/INSTALL/TESTING_GUIDE that named one base for every stage, and
  the register. No application source, manifest, lock or workflow change; the deb path is untouched
  because it is built in `development`.
- **Exit/evidence:** all three Compose targets build with the pinned digests; a bare `docker build` is
  recorded as unpinned, including what it resolved to; the production image scans clean, serves the SPA,
  the assets, the 404 boundary and gzip, and passes the Compose healthcheck in both directions; the
  `dist/server` tree is byte-identical across bases.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for the naming or family choice and
  for acceptance; name which option each answer selects. All three were answered 2026-12-05 — "digest
  outside the file", "node:26-alpine", then acceptance.
- **Commit:** Accepted 2026-12-05; the commit that carries this definition also carries the Dockerfile,
  Compose, the three documentation corrections and the record, then stops; no push or automatic
  successor.

<a id="kl46-impl"></a>
#### KL46 record — what moved, and what the moved base measured (ACCEPTED 2026-12-05)

**Product change**

- **`Dockerfile`.** Two global arguments, `ARG NODE_BASE=node:26-slim` and
  `ARG NODE_RUNTIME_BASE=node:26-alpine`. `builder` and `development` build `FROM ${NODE_BASE}`;
  `production-server` builds `FROM ${NODE_RUNTIME_BASE}`. No instruction inside any stage changed, so the
  install, npm removal, licence copy, `USER node` and command are exactly as [KL04](#kl04-impl) left them.
- **`docker-compose.yml` supplies the pins.** `duely-dev` and `duely-build` pass `NODE_BASE`;
  `duely-prod` passes both, because its target still builds the `builder` stage. The values are
  `node:26-slim@sha256:abe7e5a8…` — the same digest KL04 verified, Debian 13.8, node 26.13.1 — and
  `node:26-alpine@sha256:454d0b04…`, Alpine 3.25, node 26.14.0.
- **Four documentation sentences** that named one base for every stage: `README.md`, `INSTALL.md`, and
  two in `docs/TESTING_GUIDE.md`. INSTALL now says to build through Compose, because a bare
  `docker build` is unpinned by design.

**What the new base ships**

- The built `duely-duely-prod` image scans **empty** — no critical, high, medium, low or unknown row —
  with **103** SBOM components on Alpine 3.25.0. The same recipe on the pinned Debian base, built with
  the same steps in the probe directory, reported **51 high / 79 medium / 83 low / 12 unknown** and 164
  components; the 51 reproduce KL04's figure on a newer database, which is the consistency check.
- Image size 275,754,633 B. The like-for-like pair from the probe — same recipe, same builder, different
  base — is 289,327,390 B on Alpine against 406,537,695 B on slim, 117 MB apart.
- The base candidates behind that choice, one database, arm64: pinned slim 76 high, today's slim tag 70,
  Alpine 19 (all of them `tar 7.5.22` inside npm's own tree), Chainguard 0, distroless 2 high / 42
  medium. The npm rows leave with npm, which is why Alpine's 19 do not reach the image.

**Probes**

- Routes: `/`, `/creator`, `/settings` and `/index.html` return 200 with 12,809 B of HTML;
  `styles-KKLBXHDM.css` 200 / 27,328 B, `polyfills-LVNOU2XZ.js` 200 / 35,876 B, `main-WFFR7VFP.js`
  200 / 530,030 B; `/assets/`, `/assets/missing.json` and `/nope.js` are 404s, not SPA views;
  `/missing-route` is 200 with an HTML `Accept` and 404 with a JSON one; `HEAD /` is 200; and
  `Accept-Encoding: gzip` returns `Content-Encoding: gzip` at 2,815 B.
- Healthcheck: the exact Compose command exits **0** against the running container and **1** with
  nothing listening; `docker compose up -d duely-prod` reached `healthy` on the third poll (about 15 s),
  logged `Server running in production mode`, and `docker compose down` was clean.
- Builds: all three targets through Compose, each log naming the pinned digest it resolved —
  `node:26-slim@sha256:abe7e5a8…` for `builder` and `development`, `node:26-alpine@sha256:454d0b04…` for
  `production-server`. The development image reports Debian 13, node 26.13.1, npm 11.20.0, Playwright
  1.65.0, so the dev toolchain is unchanged.
- Runtime identity: Alpine 3.25, node 26.14.0, uid 1000, `npm` and `npx` absent.
- **The served artefact did not move.** The 47-file `dist/server` tree, 4,203,304 B, hashes identically
  in the pinned-Alpine image and in a build whose `builder` stage resolved the slim tag to the newer
  26.14.0 base, so the change is base-only.
- **Unpinned control, measured:** `docker build --target production-server` with no arguments resolved
  the runtime to the same `454d0b04…` but the builder to `0266f6c9…` — node 26.14.0 / npm 11.21.3. That
  is the cost of moving the pin out of the file, stated as a measurement rather than a caveat.

**Errors found and fixed during the task (recorded, not hidden)**

- The first probe run reported **404 for every asset and no gzip**. Both were probe defects: the asset
  names came from the host's `dist/`, which is a different build, instead of the image's own `index.html`;
  and the container was started without `NODE_ENV=production`, which is the switch `server/app.ts` reads
  before it registers `compression`. Re-run with the image's names and the Compose service's mode: every
  asset 200, gzip present.

**Not claimed**

- No browser, unit or lint run: no application source changed, and the builder stage's
  `npm run build:prod` is the build gate it already was. [KL36](#kl36-impl) still owns visual coverage.
- The Alpine runtime was not exercised through the desktop shell. The deb and Electron paths are built in
  `development`, which did not change family.
- The runtime base is node 26.14.0 while the pinned builder is 26.13.1. That is the deferred refresh
  [KL47](#kl47), not a hidden mismatch: the bundle hashes identically on both.
- The 51-row baseline is a count at one database date, not a reachability argument; most of those rows
  are system libraries the server never calls.

**Evidence:** `.git/duely-batch-20261205/kl46/` — `README.md` (method, tables, the recorded probe
defects), `probe.sh`, `routes.txt`, `probe.log`, `prod-trivy.json`, `prod-summary.txt`,
`prod-sbom.cdx.json`, `build-prod.log`, `build-dev.log`, `build-build.log`, `build-unpinned.log`,
`bundle-*.sha256`, `compose-config.yml`, `compose-up.log`, `compose-health.log`, `compose-down.log`.
The candidate comparison this record builds on is `.git/duely-batch-20261204/base-probe/` with its
`scan.sh`, `prod.sh` and `README.md`.

**Commit:** accepted 2026-12-05; one commit carries the `Dockerfile`, `docker-compose.yml`, `README.md`,
`INSTALL.md`, `docs/TESTING_GUIDE.md` and this file — the commit that carries this line; no push, and
no successor.

<a id="kl47"></a>
#### KL47 — Refresh the pinned Node base from 26.13.1 to 26.14.0 (SUPERSEDED)
- **Status:** **SUPERSEDED by [KL48](#kl48) on 2026-12-05** and retained as history: the user deferred
  it on 2026-12-05 and merged it into KL48 before it started. **Owner:**
  coordinator. **Needs:** nothing — the comparison is already in
  `.git/duely-batch-20261204/base-probe/`.
- **Sources:** [KL04](#kl04-impl)'s rule that the next digest is adopted only with a fresh scan, and
  [KL46](#kl46-impl)'s measurement of both.
- **Decision gate:** whether to adopt `node:26-slim@sha256:0266f6c9…` — Debian 13.8, node 26.14.0, npm
  11.21.3 — for the build and development stages. It scans 70 high against the pinned base's 76 and
  carries the npm the KL39 probes already used. Ask before any evidence that names the old digest is
  regenerated.
- **Scope:** the `NODE_BASE` value in `docker-compose.yml` and the records that cite it. No source,
  lock, manifest or workflow change; the runtime base is not part of this task.
- **Exit/evidence:** the refreshed base built through Compose, both scans before and after, the deb
  rebuilt from the new `development` base and installed and launched, and the unit, lint, build and
  browser gates — the build and development toolchain moves a Node minor, so those are not assumed.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` for the adoption decision and
  acceptance; state which digest is adopted.
- **Commit:** After approval and acceptance, the Compose digest change and the record, then stop; no push
  or automatic successor.

<a id="kl48"></a>
#### KL48 — Refresh the pinned Node base and remediate the four development advisories in one tree (ACCEPTED 2026-12-05)
- **Status:** ACCEPTED 2026-12-05 — approved on the instruction *"Follow your recommendation"*, then
  implemented, measured and accepted the same day ([record](#kl48-impl)).
  Supersedes [KL45](#kl45) and [KL47](#kl47), whose definitions stay as history. **Owner:** coordinator.
  **Needs:** [KL46](#kl46-impl)'s merged base arguments and [KL39](#kl39-impl)'s audit delta.
- **Sources:** [KL46](#kl46-impl)'s deferred refresh; the base comparison in
  `.git/duely-batch-20261204/base-probe/`; and the registry reading of 2026-12-05 — `cross-spawn` 7.1.2,
  `glob` 14.0.7 and `minimatch` 11.0.9 sit inside every parent's declared range, while `tar` 8.1.2 is
  the current `latest` and no parent (`app-builder-lib` 26.18.x, `node-gyp` 12.4.0 and 13.1.0) accepts 8.x.
- **Gates, answered 2026-12-05:** combine the two tasks; **base first**, because the refresh moves the
  npm that would otherwise validate the overrides; two commits, one acceptance; `tar` may close as the
  major override if the packaging run is clean, otherwise as candidate C with a dated residual-risk
  acceptance naming its reachability and revisit trigger — the user's instruction permits either close.
- **Decision gate:** the `tar` fork, decided by the packaging measurement rather than by argument.
- **Scope:** `docker-compose.yml`'s `NODE_BASE` value, `package.json`'s `overrides`, `package-lock.json`
  and the records. No source, workflow or runtime-family change; the runtime stays
  `node:26-alpine@sha256:454d0b04…`.
- **Exit/evidence:** the refreshed base built through Compose with scans before and after; strict
  install, graph and both audits on the new base and again after the overrides; the five type projects,
  lint, units on UTC/Berlin/Los Angeles, the production and Electron builds and both browser projects;
  the deb rebuilt and driven from the changed `development` base; and the `tar` decision written with
  the measurement that decided it.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` only if the measurement leaves a
  choice to the user a second time; name the candidate and the identities it leaves open.
- **Commit:** After approval and acceptance, two commits — the base refresh, then the overrides and
  lock — with this record; no push and no automatic successor.

<a id="kl48-impl"></a>
#### KL48 — The refreshed base and the four development advisories, measured on one tree (ACCEPTED 2026-12-05)

**Identity.** Entry `e0b8e13`, clean. Four files carry the work — `docker-compose.yml`,
`package.json`, `package-lock.json` and this one — and nothing else moved: no source, test, workflow or
runtime-family change. Only Docker executes: the pinned bases for the builds and the dependency gates,
the retained `duely-duely-dev` image for the battery, and [KL38](#kl38-impl)'s harness copied and
retagged for the deb. Manifests as measured: `package.json` `e9d94656…`, lock `56fa3368…`, Compose
`b4bc8806…`.

**The base.** `node:26-slim@sha256:0266f6c9…` — Debian 13.8, Node 26.14.0, npm 11.21.3, published
2026-12-01 — replaces `abe7e5a8…` in all three Compose services; the runtime stays
`node:26-alpine@sha256:454d0b04…`. Offline scans of `docker save` tars on one database, both digests:

| class | before (`abe7e5a8…`) | after (`0266f6c9…`) |
| --- | --- | --- |
| `os-pkgs/debian` | 51 high / 79 medium / 83 low / 12 unknown | identical |
| `lang-pkgs/node-pkg` | 25 high / 15 medium / 1 low | 19 high / 5 medium |
| total | 76 / 94 / 84 / 12 | 70 / 84 / 83 / 12 |
| SBOM components | 225 | 225 |

The 17 rows that went are all `lang-pkgs/node-pkg` rows of the image's own Node tree, and they went
because those packages moved: `undici` 6.28.0 (4 high, 3 medium, 1 low), `ip-address` 10.5.0
(5 medium), `brace-expansion` 5.0.9 (2 high, 1 medium) and `postcss-selector-parser` 7.1.4
(1 medium). `tar` 7.5.22 keeps its 25 rows (19 high) on both bases — that is npm's own vendored copy,
not the project's, and it is absent from the shipped image because the production stage deletes npm.
The Debian rows are unchanged, so the refresh claims nothing about the OS layer.

**The base before the overrides.** `docker compose build` for all three targets, exit 0 each; the
development identity reads Debian 13.8, node v26.14.0, npm 11.21.3, Playwright 1.65.0. On that base
alone the intermediate gates were green — the app type project, lint, 466 units in UTC and
`build:prod` — and the production image still scans empty with 103 components on Alpine 3.25.0.

**The four advisories, four measurements.** Strict `npm ci` in a disposable container on the pinned
base's npm, so the override is validated by the npm that adopted it:

| case | overrides | findings |
| --- | --- | --- |
| base | [KL05](#kl05)'s set (`glob ^14.0.4`, scoped `app-builder-lib@26.18.1` `minimatch 11.0.9`, `tar ^7.5.22`) | **4** — `cross-spawn` critical 7.0.0–7.1.0, `glob` moderate ≤14.0.5, `minimatch` high 7.4.0–11.0.9, `tar` high ≤8.0.1 |
| C | + `cross-spawn ^7.1.2`, `glob ^14.0.7`, global `minimatch 11.0.9` | **2**, not 1: the database had moved and added a `minimatch` low for 11.0.6–11.0.9 |
| C′ | `minimatch 11.0.10`, the registry `latest` at measurement | **1** — `tar` |
| D | + `tar ^8.1.2`, which resolves 8.1.3 | **0** |

D is what the tree carries, production scope 0 in all four cases. Both scopes install clean with
`--strict-peer-deps --engine-strict`, both `npm ls` runs exit 0 with no `invalid` or `missing` node, and
the lock diff collapses the nested `minimatch` copies (13 insertions, 73 deletions in
`package-lock.json`). The scoped `app-builder-lib` override is gone because the global one covers it.

**The `tar` decision, decided by packaging rather than by argument.** `tar` 8 is above every parent's
declared range — `app-builder-lib` 26.18.1 and `node-gyp` 12.4.0 both say `^7.5.x` — so the remedy was
measured: the deb was built and driven twice, once from the refreshed base with the old overrides
(`tar` 7.5.22) and once from the final tree (`tar` 8.1.3), in copies of [KL38](#kl38-impl)'s harness
retagged `duely-kl48:*` and `duely-kl48-tar8:*`. Each run: **22 of 22** packaging checks and **48 of 48**
launch checks, `97,137,776 B` / `c431fe21…` against `97,138,696 B` / `a5173e99…`, the same payload
bundle `dd7e40b0…` — the hash KL38 and KL39 measured — `update-alternatives` wired to `/usr/bin/duely`,
postinst exit 0 on the unprivileged branch, **164** payload files, **7** route states and both locales,
**4** save cases through the real GTK dialogue, **36 of 36** requests on `app://`, renderer at seccomp 2
with `noNewPrivs` 1, and a root launch still refused with exit 133. The 920 B between the two artefacts
lies inside the 1,056 B span KL38 measured across three runs on one tree, so it is FPM's changelog
timestamp. `electron-builder` therefore produces the same application under `tar` 8 as under `tar` 7,
and no residual-risk acceptance is needed: candidate C is not taken.

**The battery on the final tree.** Five type projects clean; the deliberate negative control red with
`TS2322` as designed; lint exit 0; units 31 files / **466 passed** in UTC, Europe/Berlin and
America/Los_Angeles; `build:prod` and `build:electron:prod` exit 0.

**The one red gate, measured rather than retried.** Both browser runs failed only in `UI5 wall clocks`
— 2 and 1 of 12 cases, 107 passed / 7 skipped and 108 passed / 7 skipped of 116 — and every failure has
the same shape: the picker's end field comes back with its value doubled
(`28.03.2032, 02:45:4528.03.2032, 02:45:45`), a ten-second timeout, `app.e2e.spec.ts:194`. That is the
signature [KL39](#kl39-impl) recorded. Rather than assume the rate, the twelve cases were run five times
in isolation on this tree — **3 of 5 runs failed** — and five times on a baseline image built from
`e0b8e13` with the previous digest (`abe7e5a8…`, node 26.13.1, npm 11.20.0, `minimatch` 11.0.9,
`glob` 14.0.4, `cross-spawn` 7.0.6): **2 of 5 failed**, same doubling, same line. The production client
bundle is byte-identical to KL39's tree on every chunk the build log names (`main-WFFR7VFP.js`,
`styles-KKLBXHDM.css`, `polyfills-LVNOU2XZ.js`, every lazy chunk), so no client code moved between the
two trees and the flake is not attributable to this change. It is recorded, not green: this file's own
rule — do not call the suite green while a failure stands — applies, and the gate stays red until a task
removes it.

**Not claimed.** macOS and Windows untouched; the runtime family unchanged; no source, test or workflow
changed; a zero finding count is one database date. The database moved during the task, which is why C
measured 2 rather than 1, and both numbers stay in this record instead of the flattering one. The `tar` 8
override sits outside its parents' published ranges: it is a deliberate, measured deviation, not a
supported combination.

**Evidence:** `.git/duely-batch-20261205/kl48/` — `scan.sh` and the before/after trivy JSON, summaries
and SBOMs; `deps.sh` with `deps-base/`, `deps-c/`, `deps-c2/` and `deps-d/` (identity, both `npm ci`
logs, `npm ls`, both audits); the three Compose builds; `gates-intermediate.sh`; `prod-*` for the
production scan; `gates.sh` with its logs; `flake.sh` with `flake-run1…5` and `flake-base-run1…5`, the
baseline `baseline-src/` (`git archive e0b8e13`), `baseline-build.log` and `baseline-identity.txt`; and
`deb/` and `deb-tar8/` with their `packaging.json`, `installed.json`, screenshots and caches.
**Reproduce:** `sh .git/duely-batch-20261205/kl48/deps.sh <repo> <evidence>`, then `gates.sh <repo>
<evidence>`, then `flake.sh <repo> <evidence> 5 <image>`; the deb harness is `deb/run.sh
build|package|launch`.

**Commit:** two commits — the base refresh, then the overrides, the lock and this record — with the
hash recorded in the evidence directory instead, because a commit cannot contain its own hash. No push
and no automatic successor.

<a id="kl49"></a>
#### KL49 — Diagnose the browser gate's red case instead of tolerating it (ACCEPTED 2026-12-05)
- **Status:** diagnosed, implemented and accepted 2026-12-05 — *"Please work on KL49"*, then the
  decision gate *"I approve A now, C filed from this evidence, B left for its own approved product
  task, D refused"*, then *"I accept KL49, please commit and push"*. The gate answer put option A into
  the tree: one helper and thirteen calls in `e2e/app.e2e.spec.ts`, measured in [the record](#kl49-impl).
  C is drafted in the evidence directory for filing, B is [KL51](#kl51) and waits for its own product
  approval, D is refused. **Owner:** coordinator. **Needs:** the evidence [KL39](#kl39-impl),
  [KL44](#kl44-impl) and [KL48](#kl48-impl) already hold; nothing else.
- **Sources:** `e2e/app.e2e.spec.ts:168` — the twelve `UI5 wall clocks` cases, three host zones × two
  languages × two projects, over the US spring gap (2032-03-14, 02:xx), the EU spring gap (2032-03-28,
  02:xx) and the repeated fall hour (2032-11-07, 01:xx), all three Sundays (line numbers in this
  definition are the tree's before A's barrier, which moves this one to 203 and `downloadICS`'s wait to
  56); the wrapper
  `client/app/shared/ui5-date-picker/ui5-date-picker.component.ts` with `syncPicker`, `commit` and
  `writeValue`, against the pinned `@ui5/webcomponents` 2.29.0; the `downloadICS` helper's ten-second
  `waitForEvent('download')` at `e2e/app.e2e.spec.ts:26` — the wait the case that guards
  [KL26](#kl26-impl) uses three times, and the one [KL44](#kl44-impl) measured at 1 of 6 runs on both
  trees;
  and the three measurements already on record — [KL39](#kl39-impl)'s `flake-picker.log` (1 of 2 runs,
  1 of 3 isolated), [KL44](#kl44-impl)'s isolation (2 of 3 on its tree against 1 of 3 on a pre-change
  client), and [KL48](#kl48-impl)'s `flake-run1…5` against `flake-base-run1…5` (3 of 5 against 2 of 5;
  four failing cases of 60 against three).
- **Gates, answered 2026-12-05:** *prototype allowed* — a candidate fix may be drafted to prove the
  mechanism and is reverted before the record unless the decision gate adopts it; *captured interaction*
  — the user-visible claim must be settled by a recorded browser interaction in a real browser, not by
  DOM evidence alone; and *both cases, picker first* — the doubled value is diagnosed first and the
  download wait follows inside the same record rather than staying a separate item.
- **Decision gate, answered 2026-12-05:** *"I approve A now, C filed from this evidence, B left for its
  own approved product task, D refused"* — test-side synchronisation adopted and implemented, the upstream
  report drafted from the record's evidence for filing, the wrapper change opened as [KL51](#kl51) and the
  dated tolerance refused, each with its measured effect in [the record](#kl49-impl).
- **Scope:** the two failure modes that can redden the browser gate — the `end` field's doubled value and
  the download wait — and the code paths that produce them in `client/app/shared/ui5-date-picker/` and
  `e2e/app.e2e.spec.ts`. No assertion may be weakened and no expectation rewritten to the observed
  value. The other suites and the product's exported output are not in scope unless the gate says so.
  All execution in Docker.
- **Exit/evidence:** a record that names the mechanism rather than its correlation — the ordering of
  `input`, `change`, `writeValue` and `picker.value = …` proven by an instrumented run; the failing wall
  clock instant named for a gap hour and for the repeated hour, in both locales; the attribution between
  wrapper, UI5 2.29.0 and the test's input method, each with the decisive experiment that settles it;
  whether a deterministic reproduction exists, or why not; the user-visible impact stated separately from
  the test's own assertion; rates over at least five isolated runs and two full suite runs per tree; and
  a recommendation with the cost of every option, including "leave it and keep recording the rate".
  Evidence under `.git/duely-batch-<date>/kl49/`.
- **Attention:** Play `afplay /Users/heg20/Downloads/icq-message.wav` at the pre-start gates and at the
  post-diagnosis decision; state which option the answer selects and what it leaves open.
- **Commit:** accepted 2026-12-05; the commit that carries this record also carries A's barrier in
  `e2e/app.e2e.spec.ts`, and the instruction pushed it. The probe scripts, the gate scripts and their
  logs stay in `.git/duely-batch-20261205/kl49/`, which a commit cannot carry. No automatic successor.

<a id="kl49-impl"></a>
#### KL49 — One race, three symptoms: the doubled value, the text that vanishes, the export that is refused (ACCEPTED 2026-12-05)
- **Status:** DIAGNOSED, IMPLEMENTED and ACCEPTED 2026-12-05; the decision gate at the end of this record
  was answered the same day and adopted A, so `e2e/app.e2e.spec.ts` carries one helper and thirteen
  calls. No product file changed, no assertion was weakened. The commit that carries this record
  carries the barrier; the evidence stays in `.git/`, which a commit cannot carry.
  **Owner:** coordinator. **Same defect as:**
  [KL39](#kl39-impl), [KL44](#kl44-impl) and [KL48](#kl48-impl) each recorded a symptom of it;
  [KL26](#kl26-impl)'s missing download is the third symptom, not a second defect.

**The mechanism, in the order the browser performed it.** A page-side instrument — own `value` accessors
on the UI5 element and on its inner input, capture-phase listeners on every input event, and wrappers
around the adapter's `writeValue`, `syncPicker` and `commit` — recorded one failure end to end: the `end`
field of the 2032-03-28 case, Europe/Berlin, German, headed Chromium under Xvfb, times in milliseconds
after load.

| t (ms) | what happened | who wrote it |
|---|---|---|
| 416.8 | `focus` on the end field | the test |
| 421.9 | `select`, the whole 20-character text selected | `fill`, which selects in the page first |
| 423.7 | the element's `value` re-set to the text it already held, `28.03.2032, 02:45:45` | UI5 `DateTimePicker.onBeforeRendering` → `_render` → `RenderQueue.process` |
| 424.8 | the inner input's `value` written `14.03.2032, 02:45:45` → `28.03.2032, 02:45:45`; the assignment collapses the selection from `[0,20]` to `[20,20]` | the same render pass |
| 441.1 | `beforeinput` `insertText` of `28.03.2032, 02:45:45` at `[20,20]` | `fill`: one CDP `Input.insertText` after a 19 ms round trip |
| 441.3 | `input`, text `28.03.2032, 02:45:4528.03.2032, 02:45:45`, caret `[40,40]` | the browser, appending |
| 448.3 | `change` with `detail.valid` **false** | UI5 `_onInputChange` → `_updateValueAndFireEvents` |
| 449.0 | the element's `value` set to the doubled text | the same UI5 path, carrying it out |

The adapter's `commit` then sets `invalid = true`, so `validate()` returns `{ui5DateParse: true}` and the
field shows its error line, and it does **not** call `onChange`: the model keeps the previous instant and
`endValidation()` publishes `appointment.valid[0] = false`.

**Three symptoms, one race.** The write and the insert land in either order, and the value waiting to be
applied can be the text the user is typing or the end the product computed from the start:
- insert after the write → `X` + `X`, the doubled text every earlier record shows;
- insert before the write → the typed text is replaced by the waiting value, with nothing on screen to
  explain it (`03/14/2032, 02:45:45 AM` read back as `03/14/2032, 03:30:15 AM`);
- a waiting value produced by the start edit — the default one-hour duration — → two different halves in
  one text (`03/14/2032, 03:30:15 AM03/14/2032, 02:45:45 AM`).

All three appeared in the gate's own five isolated runs and in the probe.

**The instants.** Named for a gap hour and for the repeated hour, in both locales. The DST properties are
not the cause — the digits are typed, the product never converts them, and the same doubling appears at
`03:30:15`, which is no DST hour at all; these are the instants the gate's cases sit on, so these are
the ones it catches.

| instant | locale | what the field ended up holding | recorded in |
|---|---|---|---|
| `14.03.2032, 02:45:45` (US spring gap) | de | `14.03.2032, 03:30:1514.03.2032, 02:45:45` | isolated run 2, `[server] America/New_York de` |
| `14.03.2032, 02:45:45` (US spring gap) | de | `14.03.2032, 03:30:15` — the typed text gone | probe, `fill-tab` attempt 36 |
| `03/14/2032, 02:45:45 AM` (US spring gap) | en | `03/14/2032, 03:30:15 AM` — the typed text gone | isolated run 3, `[server] Europe/Berlin en` |
| `03/14/2032, 02:45:45 AM` (US spring gap) | en | `03/14/2032, 03:30:15 AM03/14/2032, 02:45:45 AM` | probe `en-gap`, attempt 20 |
| `28.03.2032, 02:45:45` (EU spring gap) | de | `28.03.2032, 02:45:4528.03.2032, 02:45:45` | [KL48](#kl48-impl)'s `flake-run1`, probe `repro-fill-tab` attempt 2 |
| `07.11.2032, 01:45:45` (repeated hour) | de | `07.11.2032, 01:45:4507.11.2032, 01:45:45` | isolated run 3, `[dev] UTC de`; probe attempt 14 |
| `11/07/2032, 01:45:45 AM` (repeated hour) | en | `11/07/2032, 01:45:45 AM11/07/2032, 01:45:45 AM` | [KL48](#kl48-impl)'s `flake-run4`; probe `en-gap` attempts 27 and 38 |

**Attribution, with the experiment that settles each claim.**

| suspect | verdict | decisive experiment |
|---|---|---|
| the Angular adapter | supplies the value, never writes the field | `ui5-focused-set`: `picker.value` set while the input has focus, no `fill` — the field shows the new text and stays valid, **0 of 2** |
| UI5 2.29.0 | applies it at render time, inside its own render queue, and owns the caret collapse and the rejection | the stack above: the inner write comes from `onBeforeRendering` → `_render` → `RenderQueue.process`, 2.9 ms after the select-all and 16 ms before the insert |
| the test's input method | turns the race into an append | `type-tab`, the same text key by key: **0 of 15**; `fill` is select-in-page + CDP `Input.insertText`, whose 19 ms separation is the vulnerable window |
| the Angular round trip alone | insufficient | `synthetic-change`: a hand-made `change` drives `commit`, `writeValue` and `syncPicker` with no `fill` — **0 of 2** |
| the blur | unnecessary | `fill-no-tab`: **1 of 15** |

**A deterministic reproduction exists.** `forced-race` forces the order instead of waiting for it: select
all, write the element's `value` out of band, wait two frames for the render, then `insertText` the way
`fill` does — `28.03.2032, 02:45:4528.03.2032, 02:45:45`; the same two inputs in the safe order (write
first, select second) read back clean. One run, both orders. What stays probabilistic is whether a given
run of the gate loses the race, not what happens when it does.

**The export half is the same race, measured.** KL26's missing download is not a download the browser
dropped: `generateAndSaveICAL()` returns early at `creator.component.ts:80-98` when any `valid[i]` is
false, so no download is ever requested and the ten-second wait in `downloadICS`
(`e2e/app.e2e.spec.ts:26`) expires with nothing to hear. Replaying the EN → DE → EN round trip with both
pickers instrumented: without a barrier, **1 of 8** attempts refused the German export — the start field
read `05.12.2026, 09:00:0005.04.2032, 09:00:00`, `invalid` was `true`, `appointment.valid` was
`[false,true,true,true]` and `appointmentForm.valid` was false at the click. Two hundred milliseconds
later the field read `05.12.2026, 09:00:00` with `invalid` cleared, while the blocked card stayed on
screen. With the barrier the same replay ran 40 attempts: **0 refused, 120 of 120 exports downloaded,
120 of 120 fills exact**.

**What a user sees, separately from what the test asserts.** A start edit legitimately rewrites the end to
keep the duration, and the language switch rebuilds the form; UI5 applies those values on a later render.
A user typing in the end field at that moment has their digits appended to the value the product computed
or silently replaced by it. The field turns red — `valueState` `Negative`, `aria-invalid="true"`, the
"INVALID DATE AND TIME" line underneath — and Export answers with the "some entries are invalid" card
even if the text has already corrected itself; a second press, after touching the field, succeeds. The
test's assertion is narrower: it expects the text it typed and receives the doubled string at
`app.e2e.spec.ts:194`. In every captured run the wrong text was **rejected, not exported**: no calendar
was written with a wrong instant.

**Rates.** One tree — the tree in `HEAD`; the two earlier trees are measured in [KL48](#kl48-impl) (3 of
5 and 2 of 5 isolated runs red).

| measurement | result |
|---|---|
| the gate's twelve wall-clock cases, five isolated runs, before A | **3 of 5 runs red**, 3 of 60 case runs |
| the gate, two full suites, before A | 109 passed / 7 skipped of 116, exit 0 both |
| KL26 round trip, `--repeat-each=12` | 24 of 24 passed |
| KL26 round trip, `--repeat-each=40` | **1 of 80** case runs refused the export |
| probe `fill` + Tab, Europe/Berlin de, 40 attempts | 2 mismatches (5 %) |
| probe `fill` + Tab, America/New_York en, 40 attempts | 3 mismatches (7.5 %) |
| probe `fill` + Tab with the barrier, 40 attempts | **0** |
| export replay, no barrier | 1 of 8 attempts refused |
| export replay with the barrier | **0 of 40** refused |
| `type-tab` / `fill-no-tab` | 0 of 15 / 1 of 15 |
| `ui5-focused-set` / `synthetic-change` | 0 of 2 / 0 of 2 |

**The decision gate, answered 2026-12-05.** On *"I approve A now, C filed from this evidence, B left
for its own approved product task, D refused"*: A was adopted and implemented in this task, C's report
is drafted from the evidence below for filing, B is opened as [KL51](#kl51) and does not start without
its own product approval, and D is refused. The four options as they were weighed, each with the effect
measured on this tree and what it costs:
- **A — test-side synchronisation.** Before a `fill`, wait until the inner input holds the value the
  element already reports, so no pending rewrite sits under the caret. Measured before adoption: the
  probe's 2 of 40 (de) falls to 0 of 40, and the export replay's 1 of 8 to 0 of 40; the 3 of 40 (en) was
  not re-run with the barrier. Cost: one helper in `e2e/app.e2e.spec.ts` and a call before every picker
  fill; no product change; no assertion weakened. What it does not do: the product race remains, and a
  user can still be corrected under the caret.
- **B — a wrapper change.** The adapter could stop writing `picker.value` while the inner input holds
focus, or restore the selection after the write. Cost: product code, the full battery (five type
projects, lint, 466 units on three zones, three builds, the browser suite, the deb), and a fresh
measurement of every rate above. It can only avoid triggering UI5's render, not remove it; and a write
that is skipped leaves stale text visible until the next render, which is its own hazard.
- **C — an upstream report.** UI5 2.29.0 applies `value` to the inner input during its render queue and
loses the selection; the stack in this record is enough to file it. Cost: nothing local, the gate stays
red until a release, and the twelve cases still need A or D in the meantime.
- **D — record the rate and retry.** Cost, measured: 3 of 5 isolated runs red here, 3 of 5 and 2 of 5 on
KL48's trees; a retry policy contradicts this file's own rule and hides a refusal a user meets as a dead
Export button.

**What A changed.** One helper in `e2e/app.e2e.spec.ts` — `settlePicker(host)` descends the picker's
shadow tree to its inner input and polls until the two values agree, five seconds, so nothing is pending
under the caret when the typing starts — and thirteen calls in seven places: both appointment helpers,
the UI5-modes test's three, the wall-clock test's four, the exclusion-only test, the popup test and
KL29's card helper. Two fills that follow a field holding the test's own invalid draft are deliberately
left unguarded — the model never took that text, so the two values differ by design and the poll would
expire — and each says so at the call site. No assertion changed, no expectation rewritten, no product
code touched. The line numbers elsewhere in this record are the tree's before A, which moves
`downloadICS` from 26 to 56 and the wall-clock expectation from 194 to 233.

**After A, on this tree.** Five type projects and `eslint e2e/app.e2e.spec.ts` clean; the twelve
wall-clock cases **5 of 5 isolated runs green** where the baseline lost 3 of 5, 60 of 60 case runs; the
KL26 round trip at `--repeat-each=40` **80 of 80 green** where it lost 1 of 80; and two full suites exit
0, 109 passed and 7 skipped of 116 in each. The gate is green because the test's window onto the race is
closed, not because the race is gone.

**C, the upstream report, drafted from this evidence.** UI5 Web Components 2.29.0's `DateTimePicker`
applies a programmatic `value` inside its own render queue (`onBeforeRendering` → `_render` →
`RenderQueue.process`), and the write to the inner `<input>` collapses the field's selection — `[0,20]`
became `[20,20]` in the run above — so text composed against the old selection lands at the wrong offset,
and the change handler then reports the result as invalid. The minimal case is `forced-race`: select the
field's text, set the element's `value` to a different string, wait two frames, insert text — the insert
appends instead of replacing, while the same two inputs in the safe order read back clean. It is drafted
as `.git/duely-batch-20261205/kl49/upstream-report.md`, with the stack, the ordering table and the
reproduction. This workspace has no upstream channel, so filing it is a separate step: nothing local
changes when it is filed, and the gate stays green through A.

**B, left for its own approval.** [KL51](#kl51) is the wrapper-side remedy — do not write `picker.value`
while the inner input holds focus, or restore the selection after the write — and it is `PROPOSED`, not
started: product code, the full battery and a fresh measurement of every rate above, and it can only
avoid triggering UI5's render, not remove it. **D is refused** for the reason the option gives.

**Not claimed.** Windows and macOS were not exercised, and the gate itself was not run on them. The UI5
version was not changed, so the render-time behaviour is 2.29.0's, not a claim about other versions. The
rates are per attempt under the dev server on this machine; the earlier failure logs and these runs
agree in shape, not in percentage points. No assertion was weakened: the only `e2e/` change is A's
barrier, and every expectation still reads what it read before.

**Evidence:** `.git/duely-batch-20261205/kl49/` — `picker.probe.spec.ts` and `download.probe.spec.ts`
with `playwright.probe.config.ts`; `captures/` holding `repro-fill-tab/` (the ordered log and the video),
`rates/{unguarded,barrier,type-tab,fill-no-tab}/`, `en-gap/`, `forced-race/`, `ui5-focused-set/`,
`synthetic-change/`, `download/` and `download-barrier/` — each attempt with its video, its `result.json`
carrying both picker states, and a `summary.json`; `e2e-run1.log` and `e2e-run2.log` (the two full
suites), `isolated-5.log` (the five isolated runs), `kl26-repeat.log`, `kl26-repeat40.log` and
`en-gap.log`; and `gate-after/` with `types.log`, `gates.log` (its five isolated runs and its KL26
repeat-40), `full-suite-1.log` and `full-suite-2.log`, run by `gate-after.sh` and `gate-after-types.sh`.
`upstream-report.md` in the same directory is C's draft, not filed.
**Reproduce:** inside `duely-dev` under `xvfb-run -a`, `npx playwright test -c
.git/duely-batch-20261205/kl49/playwright.probe.config.ts .git/duely-batch-20261205/kl49/picker.probe.spec.ts`
with `KL49_MODES`, `KL49_ZONE`, `KL49_LANGUAGE`, `KL49_ATTEMPTS` and `KL49_STOP_ON_MISMATCH`; the export
replay is the second spec in the same directory (`KL49_ATTEMPTS`, `KL49_DOWNLOAD_TIMEOUT`); the five
isolated runs were `npx playwright test --grep "UI5 wall clocks"` against the running dev server.

**Commit:** accepted 2026-12-05 on *"I accept KL49, please commit and push"*: the commit carries this
record, [KL51](#kl51)'s definition and A's barrier in `e2e/app.e2e.spec.ts`, and the instruction pushed
it; the hash goes into the evidence directory because a commit cannot contain its own hash. The probe
scripts, the gate scripts and their logs stay under `.git/`, which a commit cannot carry. No automatic
successor.

<a id="kl50"></a>
#### KL50 — Let the Node bases track their tags and drop the digests (ACCEPTED 2026-12-05)
- **Status:** ACCEPTED 2026-12-05 on the instruction *"I accept KL50. Please commit and push"*, after
  being implemented the same day on *"Please implement Option D"* — one of the four options offered when
  the user asked why `docker-compose.yml` carried the base digests, on the stated priority that
  *"Production is for me security and being up-to-date over reproducability"*. It reverses the pinning
  half of [KL46](#kl46-impl); that task's Alpine runtime decision and the measurement behind it stand.
- **What changed:** the three `args:` blocks in `docker-compose.yml` are gone — four digest values and
  twelve comment lines — leaving one note that no digest is pinned; the `Dockerfile` keeps both `ARG`
  declarations as tag defaults (`node:26-slim`, `node:26-alpine`) and its header states what a build now
  resolves; `README.md` and `INSTALL.md` no longer claim a pin; the register's present-tense statements
  follow, and no completed record was rewritten.
- **What it costs, stated plainly:** no build is bound to a digest any more. On the day of the change the
  tags resolved to exactly the digests the file had pinned — `node:26-slim` `0266f6c9…` (Debian 13.8,
  node 26.14.0, npm 11.21.3) and `node:26-alpine` `454d0b04…` — so the images are the same ones. The
  difference appears at the first build after a tag moves, silently and without a record. Every scan,
  SBOM and row count in this register describes the base at its own moment; `docker compose build --pull`
  forces the registry check, and a refresh still owes a before/after scan the way [KL48](#kl48-impl) paid
  it.
- **Measured:** `docker compose config` exits 0 with no build args and the three targets intact; four
  consecutive `docker compose build` runs exited 0, the first in 8 s, with `apt-get`, `npm ci` and the
  Playwright provisioning reported `CACHED` and only `COPY . .` and `npm run build:prod` re-running,
  because the edited files are copied into the image; BuildKit loaded metadata for the tags themselves
  (`load metadata for docker.io/library/node:26-slim` and `… node:26-alpine`) and landed on the digests
  above; two consecutive builds produced identical `RootFS.Layers` — 29 digests across the three images,
  9 builder, 11 development, 9 production-server, `diff` empty — while their image IDs changed
  (`2eaf3566a8fa` → `eec18feb993d`), because the config carries a fresh timestamp: the ID is not the
  identity, the layers are. Sizes unchanged at 2.22 GB, 4.25 GB and 276 MB.
- **Not claimed:** that the images are byte-identical to those built under the pin beyond identical layers
  and the same resolved base; no scan was rerun, because no layer changed; and nothing here measures what
  a moved tag does to the next build — that is the risk this task accepts.
- **Evidence:** `.git/duely-batch-20261205/kl50/` — `compose-config.txt`, `build.log` (first run, with the
  tag metadata), `build-again.log`, `build-third.log`, `build-fourth.log`, `images-after.txt`,
  `layers-a.txt` and `layers-b.txt`.
- **Attention:** acceptance, then every later base refresh, which now begins with `--pull` and ends with a
  scan instead of a hash edit.
- **Commit:** accepted 2026-12-05; the commit that carries this record also carries `docker-compose.yml`,
  `Dockerfile`, `README.md` and `INSTALL.md`, and the instruction pushed it; no automatic successor.

<a id="kl51"></a>
#### KL51 — Stop the picker's rewrite from landing under the caret (PROPOSED 2026-12-05)
- **Status:** PROPOSED 2026-12-05, opened by [KL49](#kl49-impl)'s decision gate on *"B left for its own
  approved product task"*. Not started, no gate answered, nothing built. **Owner:** coordinator (product
  lane). **Needs:** KL49's record and its `captures/` as the reproduction; nothing else.
- **Sources:** `client/app/shared/ui5-date-picker/ui5-date-picker.component.ts` — `syncPicker` (184-196)
  sets `picker.value` unconditionally, `writeValue` (227-231) calls it after clearing `invalid`, and
  `commit` (208-223) is an arrow-function property bound by `addEventListener` at initialization, so no
  later patch sees it; `@ui5/webcomponents` 2.29.0 applies that value inside `onBeforeRendering` →
  `_render` → `RenderQueue.process` and collapses the inner input's selection to the caret; the product
  callers that write at an awkward moment are `rac-appointment-form`'s duration-preserving rewrite of the
  end field (`appointment-form.component.ts:156-167`) and the language switch that rebuilds the form.
- **The two candidate shapes:** skip the `picker.value` write while the inner input holds focus and flush
  it on blur, or write and then restore the selection and the caret afterwards. Both avoid triggering
  UI5's render under the user; neither removes the render.
- **Gates, to be answered before any code:** is a product change wanted at all, given that [KL49](#kl49)'s
  barrier already takes the gate to green and the user-visible symptom needs a user typing in a field the
  product is rewriting; which shape, since a skipped write shows stale text until the next render and a
  restored selection can fight the user's own typing; and whether the duration-preserving rewrite should
  move the end field under the caret at all.
- **Scope:** the wrapper and the callers around it. No test expectation may be weakened, and
  [KL49](#kl49-impl)'s barrier stays — it guards the test's input method, which is a different defect from
  the product's timing. All execution in Docker.
- **Exit/evidence:** both shapes measured against KL49's probe and its `forced-race` case, the full
  battery (five type projects, lint, 466 units on three zones, three builds, the browser suite, the deb),
  and a recorded interaction showing the before and after a user meets; evidence under
  `.git/duely-batch-<date>/kl51/`. If the gate concludes that no product change is worth it, the outcome is
  a written refusal that cites KL49's rates, and nothing is built.
- **Attention:** this changes a form the user fills every day and it does not start from this register
  edit; it needs its own approval, its own gates and its own task.
- **Commit:** after approval and acceptance, the wrapper change with its record. No push and no automatic
  successor.

<a id="issue-coverage"></a>
### Complete original-issue coverage ledger

Every original subsection links to its owner below. A task can preserve a repaired historical boundary
as well as own a remaining issue. These links are not repair or acceptance claims. All entries are
also subject to [KL01](#kl01) factual reconciliation and [KL39](#kl39) final outcome accounting.

| Original entry | Task/outcome ownership |
|---|---|
| (a.1) | Repaired seam retained; [KL06](#kl06)/[KL21](#kl21)/[KL31](#kl31) guard it; KL01 preserves history. |
| (a.2) | [KL08](#kl08) decision and [KL09](#kl09) collision/oracle contract; loop repair remains historical. |
| (a.3) | [KL06](#kl06) positive coverage supersedes planned deletion under option C; [KL07](#kl07) broader audit. |
| (a.4) | Representation repair retained; unresolved UNTIL/all-day semantics [KL08](#kl08)/[KL10](#kl10). |
| (a.5–8) | Repaired boundaries retained in [KL01](#kl01) and affected date/form/export acceptance; no duplicate repair tasks. |
| (a.9) | [KL12](#kl12) explicit synchronization; [KL35](#kl35-impl) deferred signals/zoneless with a written trigger on 2026-12-04. |
| (a.10) | [KL07](#kl07)/[KL15](#kl15) public-behavior testing and method privacy. |
| (b.1) | [KL23](#kl23) keeps the neutral defaults and closes the blank-PRODID leak; stored legacy values stay by explicit decision (2026-12-02, committed `4158ed2`). |
| (b.2) | [KL21](#kl21) meaningful harness coverage; never a production defect. |
| (b.3) | [KL13](#kl13)–[KL16](#kl16) holiday footprint; [KL31](#kl31) FileSaver; KL01 historical specifier clarification. |
| (b.4) | [KL34](#kl34-impl) deleted all four variants on 2026-12-04 after a zero-import scan and both build metafiles found no consumer; [KL33](#kl33) supplied the desktop design that made them describable as unreachable. |
| (b.5) | [KL40](#kl40-impl) corrected the fallback on 2026-12-04 and verified notice retention; unknown extensionless routes stay 200 by decision and the licence is not exposed. |
| (b.6) | [KL02](#kl02) targets and [KL36](#kl36-impl) actual coverage, delivered 2026-12-04. |
| (b.7) | [KL32](#kl32-impl) inline blocker with focus hand-off delivered 2026-12-03; native alert removed. |
| (b.8) | [KL22](#kl22) lifecycle robustness. |
| (b.9–10) | [KL34](#kl34-impl) corrected the Sass header and removed two dead style rules on 2026-12-04; live palette/token behavior [KL27](#kl27). |
| (b.11) | Express alignment repaired; [KL01](#kl01)/[KL40](#kl40) preserve regression evidence. |
| (b.12–13) | [KL05](#kl05)/[KL19](#kl19) coherent upstream/configuration compatibility, not rollbacks. |
| (b.14) | [KL21](#kl21) builder-path reproduction/conditional helper removal; [KL05](#kl05) compatible runner maintenance. |
| (c.1–6) | [KL35](#kl35-impl) re-scored all six against a measured build on 2026-12-04: all retained, signals/zoneless deferred with a trigger, `consistent-type-imports` kept off because its autofix measurably fails AOT with `NG2003`; [KL34](#kl34-impl) converted four whole-statement imports to `import type` on 2026-12-04. |
| (c.7) | Router tests [KL21](#kl21); animation [KL20](#kl20); [KL31](#kl31-impl) replaced FileSaver with a first-party download boundary on 2026-12-03, so no advisory remains; future API removals [KL19](#kl19). |
| (c.8) | [KL28](#kl28-impl) accessibility scope/lint/real behavior delivered 2026-12-02: all 11 preset rules at `error`, names, keyboard and expanded state, computed tree plus keyboard evidence. |
| (d.1) | App Moment replacement retained; upstream remnant [KL13](#kl13)/[KL14](#kl14). |
| (d.2) | [KL05](#kl05) optional deprecated tooling; [KL17](#kl17) may change Electron's chain. |
| (d.3) | [KL20](#kl20) actual provider/animation dependency. |
| (d.4) | Engine alignment repaired; [KL02](#kl02)/[KL17](#kl17)/[KL19](#kl19) future runtime/platform acceptance. |
| (d.5) | [KL03](#kl03) maps all 3 production package findings; [KL13](#kl13)/[KL14](#kl14) compare and implement the approved upgrade/patch/replacement/older-release remedy, or explicit user-accepted deferral. [Audit requirements](#audit-remediation) govern downgrade consequences and alternatives. |
| (d.6) | [KL03](#kl03) maps all 18 npm findings (including the production 3); [KL05](#kl05) remediates the 15 moderate tooling findings; [KL13](#kl13)/[KL14](#kl14) own the production chain; [KL04](#kl04) image risk; [KL17](#kl17) embedded runtime; [M1](#m1)/[KL37](#kl37-defer)/[KL38](#kl38-impl) platforms. R2 repairs remain historical. [KL39](#kl39-impl) re-measured on 2026-12-04 and found four new dev-scope advisories against versions unchanged since KL05; [KL48](#kl48-impl) measured their remedy on 2026-12-05 — `cross-spawn` 7.1.2, `glob` 14.0.7, `minimatch` 11.0.10 and `tar` 8.1.3, zero findings in both scopes, and a deb built and driven on the `tar` 8 tree — and it was accepted the same day; [KL45](#kl45) carried that work and is superseded by KL48. [KL46](#kl46-impl) replaced the runtime base family on 2026-12-05 after measuring the families KL04 left unassumed; [KL48](#kl48-impl) then moved the pinned builder and development base to node 26.14.0, seventeen fewer rows in the image's own Node tree and the Debian rows identical. |
| (e) | Closed upgrade path stays closed; future compatible work [KL19](#kl19); native [M1](#m1) distinct. |
| (f), including disproved beliefs and old file:// risk | [KL01](#kl01) historical clarification; [KL33](#kl33) real native saving. Disproved archive/library/OS attributions need new evidence; observations and revisable product choices stay distinct. |
| (f) Windows prerequisite | [KL37](#kl37-defer) deferred on 2026-12-04 with a written trigger; the lockfile half was re-measured and no handcrafted restoration or unsupported build claim was made. |
| (g), every table row | [KL35](#kl35-impl) re-scored all twelve rows on 2026-12-04 against a measured production build and retained them; the two historical rows have nothing left to decide. Tooltips [KL28](#kl28), trimmed zones [KL13](#kl13), form lifecycle [KL12](#kl12). |
| (h.1–2) | [KL13](#kl13) strategy and [KL15](#kl15) safe ownership/shared types. |
| (h.3) | [KL08](#kl08) horizon; [KL13](#kl13)/[KL14](#kl14) correctness-preserving backend choice, no automatic trimming. |
| (h.4) | [KL16](#kl16) real lazy data boundary. |
| (h.5–6) | Budget duplication/healthcheck repaired; [KL01](#kl01) history, [KL04](#kl04) healthcheck control, [KL14](#kl14)/[KL16](#kl16) graph checks. |
| (i.1–5) | [KL27](#kl27) coherent theme/contrast/native scheme/brand visibility. |
| (i.6) | [KL34](#kl34-impl) measured the 8 px overflow on 12 route/viewport combinations and four dark captures, reset the body margin and committed the measuring case on 2026-12-04; [KL36](#kl36-impl) matrix acceptance followed the same day with 0 px in all 63 cells. |
| (i.7) | [KL27](#kl27) user-selected destructive/accent semantics, not an assumed bug. |
| (i.8) | [KL34](#kl34-impl) closed the markup half on 2026-12-04 — the dead attribute had already gone with the Material picker — and measured that UI5 draws a `Week Number` column; the selected date's week was proposed as [KL42](#kl42) and declined the same day, so the item closes with KL34's measurement only. |
| (i.9) | Repaired app://duely/base contract; [KL01](#kl01) history and [KL33](#kl33)/platform guards. |
| (i.10) | [KL30](#kl30-impl) freshly evaluated the picker and retained the approved UI5 control on 2026-12-03; stale citation corrected. |
| (i.11) | [KL28](#kl28-impl) names/keyboard/assistive-technology evidence delivered 2026-12-02 (no help text by decision; no screen reader driven). |
| (i.12.1) | [KL26](#kl26-impl) immediate locale behavior delivered 2026-12-02 (draft reset from the model). |
| (i.12.2) | [KL08](#kl08) temporal contract; [KL11](#kl11) VTIMEZONE/interoperability. |
| (i.12.3) | [KL29](#kl29-impl) propagation/survivor behavior delivered 2026-12-03, on the [KL28](#kl28-impl) template. |
| (j.1) | [KL24](#kl24) confirmed the six values as they stand (2026-12-02, committed `e8485b5`). |
| (j.2) | Locale guards retained; live-locale gap closed by [KL26](#kl26-impl). |
| (j.3 U1–U4) | Conventional names/endonyms retained; [KL24](#kl24) kept all four unchanged on 2026-12-02; no automatic proper-name translation. |
| (j.3 U5) | Delivered by [KL25](#kl25-impl) on 2026-12-02: translated route titles, no permanent impossibility; committed `4275813`. |
| (j.4) | [KL24](#kl24) accurate legal customization copy, no nonexistent app editor; [KL41](#kl41-impl) delivered the operator override without a rebuild on 2026-12-04, committed as `23cb868`. |
| (j.5) | Cold-load/provenance history preserved by [KL01](#kl01)/[KL24](#kl24); KL24 changed only the hint wording. |
| (k.1) | [KL36](#kl36-impl) truthful matrix and 800×600 interaction evidence delivered 2026-12-04; [KL02](#kl02) support scope. |
| (k.2) | Non-vacuous guards preserved/extended by affected tasks and [KL39](#kl39). |
| (k.3) | [KL06](#kl06)/[KL07](#kl07) coverage/dead-code audit and individually approved follow-ups. |
| (k.4) | [KL36](#kl36-impl) interpreted the bounded rendering region without a fake repair or a weakened assertion, and delivered it 2026-12-04. |
| (l) | [M1](#m1) separate interactive native acceptance. |
| (m.1) | Electron [KL17](#kl17) and Sass [KL18](#kl18) applied; TypeScript [KL19](#kl19) closed as a peer-gated hold; recheck registry facts at execution. |
| (m.2) | [KL38](#kl38-impl) kept the deb-only scope and rebuilt, installed and drove the deb on 2026-12-04; [M1](#m1) macOS; [KL37](#kl37-defer) Windows deferred, no inferred support. |

### Dependency schedule

- **First approved work:** [KL01](#kl01) facts/baseline; after its acceptance, separately approve [KL03](#kl03) for the complete 18-finding ledger, alternatives and downgrade-impact assessment, and [KL06](#kl06) positive coverage. [KL02](#kl02) support decisions can develop alongside those scopes in a named approved batch. [KL04](#kl04)/[KL05](#kl05) and the bounded [KL13](#kl13)/[KL14](#kl14) production-chain security scopes take priority according to measured exposure; approval of this amendment starts none of them.
- **Early independent scopes:** [KL22](#kl22) lifecycle and [KL23](#kl23) metadata are delivered and
  committed; [KL24](#kl24) copy is accepted and committed; [KL25](#kl25) titles are accepted and
  committed; [KL26](#kl26-impl) is accepted and committed 2026-12-02; [KL29](#kl29-impl) removal and
  [KL30](#kl30-impl) picker retention are accepted and committed; [KL40](#kl40)
  server/licences remains and still needs its own dependencies, decisions and approval, while
  [KL41](#kl41-impl) is accepted and committed as `23cb868`. [KL34](#kl34-impl) delivered the
  low-risk cleanup scope, was accepted on 2026-12-04 and is committed as `39c9f5d`; [KL42](#kl42), the
  week-number feature its gate produced, was declined the same day.
- **Dates:** KL06/KL07 → [KL08](#kl08) → [KL09](#kl09)/[KL10](#kl10) → [KL11](#kl11) and [KL12](#kl12) where contracts require it.
- **Holiday work:** KL03 → bounded security-only [KL13](#kl13) → separately approved [KL14](#kl14) if a safe remedy is selected. Backend/date-semantic changes also need KL08 and relevant coverage; no security urgency silently settles those contracts. KL13/KL14 outcome → [KL15](#kl15) → [KL16](#kl16); explicit form/export state and positive coverage precede async integration. Closed 2026-11-27: KL13 selected retention, [KL14](#kl14-remedy) applied no remedy, [KL15](#kl15-impl) and [KL16](#kl16-impl) landed.
- **UI:** KL02 plus accessibility/branding choices → KL20/KL26/KL27/KL28 → KL30/KL32; focused acceptance in each task, final matrix delivered by [KL36](#kl36-impl) on 2026-12-04. [KL27](#kl27-impl) closed 2026-12-01 with its contrast scope, which that capture uses. [KL28](#kl28-impl) closed the accessibility scope on 2026-12-02, accepted and committed as `5534a82`; [KL29](#kl29-impl) closed the removal/survivor behaviour on 2026-12-03, accepted and committed as `c5c7a0d`; [KL30](#kl30-impl) closed the picker question the same day by retaining the approved control and is accepted and committed as `be080e3`; [KL32](#kl32-impl) closed the invalid-input feedback question on the same day, accepted and committed as `38a8d3e`, so [KL31](#kl31) is the last product task before the push.
- **Downloads/desktop:** Stable export completion + [KL31](#kl31) + accepted KL17 → [KL33](#kl33), preserving routing/base behavior.
- **Currency:** KL17 and KL18 landed 2026-11-30 as independent package scopes ([KL17](#kl17-impl),
  [KL18](#kl18-impl)); [KL19](#kl19-impl) is closed as a hold because two published peer ranges
  exclude TypeScript 7, so reopening it needs both to widen first.
- **Platforms:** Final relevant client/runtime/storage state → separately approved [M1](#m1)/[KL37](#kl37-defer)/[KL38](#kl38-impl) where wanted. KL38 kept the Linux scope on the deb and re-verified that artifact on 2026-12-04; unwanted/unavailable formats stay explicitly deferred and do not block KL39.
- **Closure:** [KL39](#kl39-impl) ran the final battery on 2026-12-04, with [KL36](#kl36-impl) delivered, [KL37](#kl37-defer) deferred and [KL38](#kl38-impl) retained; its one open delta was the four dev-scope advisories, which [KL48](#kl48-impl) took together with [KL47](#kl47)'s base refresh and measured to zero findings on 2026-12-05 and accepted the same day. [KL46](#kl46-impl) moved the runtime to Alpine and the pin into Compose on 2026-12-05, and the base refresh it left is [KL48](#kl48-impl)'s first half.

### Acceptance and deferred outcomes

Each approved repair uses proportional Docker gates with explicit before/after results and explained
omissions. Shared date/form/export or dependency/runtime changes need broader acceptance than
copy/type-only cleanup. Deliberate negative controls must show important tests fail when behavior
breaks; conditional bypasses and screenshot counts are insufficient.

Security acceptance additionally follows the [explicit 18-finding audit requirements](#audit-remediation).
Each finding must have a verified remedy or an explicit user-accepted residual-risk/deferral record;
new findings and scope differences remain visible. A lower npm count, server-image dependency
omission, unsupported older toolchain or unchanged exploitability assumption is not sufficient.
A downgrade may be selected only after the alternatives and full consequences are presented and
its compatible, reproducible net-security outcome is accepted; no forced peers or silent loss of
holiday/data/platform behavior. KL03 acceptance alone does not close KL05/KL14 remediation.

Do not call the suite green until every remaining failure is actually removed under an approved
contract. Update intentional-behavior assertions and baselines through explicit decisions, not by
normalizing expectations to current code. Preserve the independent holiday-data oracle.

Every deferred outcome records **what remains broken or unsupported, why, the exact blocking
decision/upstream release/environment, available alternatives and mitigation, responsible owner,
and event/date for reconsideration**. Deferred is not resolved or forgotten. Explicitly accepting a
limitation can validly complete a task when no safe remedy exists; scoped documentation is still
committed only after approval under the commit contract.

### Planning and publication assumptions

- Only this documentation file is changed by publication; no remediation implementation, new test/build run, package installation, application-source edit, staging, commit or push is authorized or performed.
- At publication, historical measurements were source material, not newly reproduced verification, and KL01 was proposed. Its subsequent individual approval and fresh factual baseline are recorded above; original sections/provenance remain retained.
- Previous decisions can be revisited where a safer/useful fix could result. Proven/disproven technical observations require new evidence, not merely policy reversal.
- Optional features/modernization are not automatically required to close the plan. New findings are written here and separately approved before work starts.
- No credentials, signing purchase, external report, release, PR change or push is authorized. The supplied plan file is not edited.
