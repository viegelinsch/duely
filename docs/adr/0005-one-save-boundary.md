# ADR-0005 — One save boundary, detected at call time

**Status:** accepted (KL31 2026-12-03, KL33 2026-12-04)

## Context

The web build saved through `file-saver`; the desktop build had an IPC handler that answered `pong` and
wrote nothing. The Electron storage path was selected by `environment.isElectron`, which is `false` in
the packaged app — and cannot be flipped, because the same flag also selects the router strategy and
the base href that make `app://duely` work. So the desktop had a save dialog in configuration and
nothing in behaviour, while the two builds shared one client bundle.

## Decision

- `client/app/storage/save-file.ts` is the only save boundary. `saveCalendar()` writes the bytes to a
  browser download or hands them to the desktop.
- The desktop is detected **at call time** from the single object the preload exposes:
  `window.duely.saveIcs`. There is no build-time flag and no second code path.
- `electron/preload.ts` exposes exactly one function through `contextBridge`; the window keeps
  `sandbox: true`, `contextIsolation: true` and no Node integration. Arguments are validated in the
  main process, once.
- Cancelling the desktop dialogue resolves; a failed write rejects.

## Alternatives rejected

- **Flip `environment.isElectron`.** It breaks routing and the base href in the desktop build, which is
  the reason the flag stays `false`.
- **Two client bundles.** Doubles the build and the test surface to select what one runtime check
  already answers.
- **Keep `file-saver`.** It is unmaintained, its `saveAs` options were already deprecated, and it
  decides the MIME type and BOM policy inside a third party. The first-party function asserts the
  bytes.
- **Give the renderer file-system access.** The renderer would gain the ability to name a path; the
  bridge deliberately cannot.

## Consequences

The bytes, filename and MIME type are identical on both paths and are asserted rather than inferred.
The desktop privilege is one function, reviewable in one file. Anything that needs a second privileged
operation has to widen that contract deliberately, with a decision.
