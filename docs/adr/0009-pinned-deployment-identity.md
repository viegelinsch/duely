# ADR-0009 — A deployment pins identity; the browser keeps presentation

**Status:** accepted (T16, 2026-12-08)

## Context

Duely stores its settings in `localStorage`. A hosted deployment cannot set them: every visitor starts
from the defaults, and the identity in an exported calendar is the visitor's own. Operators of a shared
deployment want one organisation identity in every calendar. `environment.production` is also `true` in
the packaged desktop app, so a build-time branch would strip the settings form from Electron, and a
build per deployment would need a new image for every identity change.

## Decision

- A deployment pins a field with one environment variable: `DUELY_CALENDAR_NAME`,
  `DUELY_CALENDAR_PRODID`, `DUELY_CALENDAR_URL`, `DUELY_TIMEZONE`, `DUELY_COUNTRY`, `DUELY_STATE`,
  `DUELY_REGION` and `DUELY_DEBUG` (`ACTIVATED` or `DEACTIVATED`).
- The host publishes the accepted map at `GET /config.json`: always 200 with `no-store`, and `{}` when
  nothing is pinned. A blank value, a control character or an unknown debug word is refused.
- The browser reads that document once, before the first component. Any failure — unreachable host, a
  document that is not JSON, a timeout — is an empty map.
- Precedence is pinned, then stored, then default. Loading never writes storage, and a save keeps the
  blob's own value for a pinned field, so withdrawing the pin restores the visitor's choice.
- The settings page shows a pinned field as text with a translated note. A pinned `timeZone` is refused
  unless it is `floating` or resolves in the runtime `Intl` database.
- `color`, `language` and `themeMode` are never pinned. A first-time browser still lands on the settings
  page, sees the pinned values, and chooses its language.

## Alternatives rejected

- **A build per deployment.** Every identity change would need a rebuild and a new image.
- **Rewrite the stored blob at start-up.** The pin would become invisible and irreversible, and
  ADR-0006 already refuses to rewrite stored identity.
- **Read the environment at build time.** `environment.production` is also true on the desktop, so the
  settings form would vanish from the packaged application.
- **A writable settings API.** It needs authentication and a server-side store, which this task
  excludes.
- **Pin colour, language and theme.** Those belong to the visitor's device, not to the deployment.

## Consequences

Start-up waits for one bounded request. A slow or absent host delays the first paint by at most two
seconds and leaves the stored settings in force. The desktop scheme answers 404 for `config.json`,
because a dotted path counts as an asset, so the packaged app keeps its own settings and logs no error.

A newly pinnable field must change four places: the server map, the client list, the settings row and
both locale files.
