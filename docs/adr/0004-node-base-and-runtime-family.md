# ADR-0004 — Bases are named tags: slim for building, Alpine for running

**Status:** accepted (KL46 2026-12-04; its digest half reversed by KL50 2026-12-05)

## Context

The build and development stages need Debian tooling: apt packages, Xvfb and the GTK stack the deb
packaging and desktop checks depend on. The runtime stage does not. Measured on the same recipe, the
Debian slim runtime reported 51 scan rows and was 117 MB larger than Alpine on the same Node line.
Base images were briefly pinned by digest, and that turned every routine base refresh into a hash edit
touching the Dockerfile, Compose and the install documentation, with the digest repeated in three
places.

## Decision

- `Dockerfile`: `ARG NODE_BASE=node:26-slim` for build and development,
  `ARG NODE_RUNTIME_BASE=node:26-alpine` for the runtime stage.
- **No digests in the tree.** A build takes each tag as the registry resolves it; `--pull` forces the
  check. A base refresh is a rebuild followed by a rescan, not a hash edit.
- `docker-compose.yml` may override the default with a build argument; that is the one place a variant
  is expressed.

## Alternatives rejected

- **Digest pinning (KL46's first half).** Reproducible on paper, but it made every refresh a
  three-file edit and produced no measured protection: the digest was resolved from the same tag it
  duplicated. Reversed by KL50 on that measurement.
- **Debian slim for the runtime.** 51 scan rows against zero, and 117 MB more, for libraries the
  packaged app does not use.
- **Shipping the full `node_modules` in production.** Removed earlier: the server never loads dozens of
  packages, and npm itself left the image, taking the install layer from 192 MB to 10.3 MB.
- **One base for everything.** Either the build loses its apt/GTK toolchain or the runtime carries it.

## Consequences

Reliability comes from `package-lock.json` and a rebuild, not from the base tag. A tag moving forward
is therefore a normal event: rebuild, rescan and record the result, but do not assume the previous
scan rows still describe the image. The dev and prod images are deliberately different families, so a
library that works in one is not evidence for the other.
