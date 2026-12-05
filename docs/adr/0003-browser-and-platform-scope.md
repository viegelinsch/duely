# ADR-0003 — Chromium and the Linux deb are the only verified targets

**Status:** accepted (KL02 rework 2026-11-30, affirmed by KL36/KL38 2026-12-04)

## Context

The repository declared no browser target of its own: the only explicit declaration lived in a retired
PostCSS config and was already inactive. A CI packaging workflow exists for Windows, Linux and macOS,
but no leg of it has ever run on a runner, so nothing it could produce is platform evidence. Packaging
configuration (`electron/package.json` targets, the `app://duely` protocol, the base href) reads as
support that has never been observed.

## Decision

- The build target is declared once, in `package.json` (`browserslist`: Baseline widely available),
  deliberately not in a second `.browserslistrc`.
- **Chromium is the only verified engine.** Every browser case runs in Playwright's Chromium; phone
  contexts emulate layout and are not Safari or Firefox evidence.
- **The Linux deb is the only shipped Linux format.** It is the artifact that gets built, installed,
  launched and driven. arm64 is verified natively; x64 only under emulation.
- **No Windows or macOS support is claimed.** Both need their own task and their own host.

## Alternatives rejected

- **A `.browserslistrc`.** Two sources for one policy; the manifest wins because it is what the build
  reads.
- **Generic Browserslist defaults presented as support.** They describe a resolver, not a tested
  matrix.
- **AppImage as a second Linux format.** It could only be extracted in this environment (no fuse), and
  that is a weaker acceptance than the deb receives; a format is added when it can be accepted in its
  normal form.
- **Reading configuration as support.** Exactly the overclaim this decision prevents.

## Consequences

A request for another engine or another platform is a new task with a new host, not a configuration
change. The CI workflow that builds three platforms stays a packaging definition until a leg executes
and its artifact is installed and launched.
