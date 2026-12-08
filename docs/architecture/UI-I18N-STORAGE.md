# UI, i18n and storage contract

The rules in this file are the ones a plausible-looking change breaks. Each is short on purpose; the
reasoning is in the [ADRs](../adr/), the affected tests, or the commit that introduced it.

## Change detection and forms

- Every component is `OnPush`. Zone-driven change detection is still on (`provideZoneChangeDetection()`
  in `app.config.ts`), because the app's promise callbacks predate zoneless Angular.
- When a value is written from a callback Angular does not own — an async loader, a DOM listener, a
  child's output fired outside the form — call `markForCheck()` at the write site.
- `recurring-settings.component.ts` must **not** mark for check inside `updateRepeatsBy()`: the method
  is also called from `ngAfterViewChecked()`, and an unconditional mark there dirties the view on every
  detection pass. The parent that drives the update marks instead.
- The form projects the model **one way** (KL12). The former `[(ngModel)]` mirrors are gone; do not
  reintroduce a second binding to keep a field in step. A control that needs a value writes it through
  the form, and a user edit updates the model in one handler.
- An inactive mode (alarm off, recurrence off) must never be able to block validity. The save path
  validates what is active.

## i18n

- `client/assets/i18n/en.json` and `de.json` hold **identical key sets**. `i18n-parity.spec.ts` fails
  on any symmetric difference and names the key, so adding a string means adding it twice.
- Templates and code reference keys, never literals. A user-visible string that is not in the locale
  files is a bug, except the four recorded non-translations (L-COPY-01).
- Each route declares `titleKey`; `DocumentTitleService` applies it on navigation **and** on language
  change. A route without a key is a defect, and the title is never blanked while the translation
  loads.
- Two blocks in `i18n-parity.spec.ts` pin wording on purpose — the KL24 approved copy and the KL25
  titles. They exist because the values carry explicit user approval. Rewording one is a two-locale
  change that must also update the pinned block; "fixing" a pinned string by loosening the assertion is
  forbidden.
- Locale changes reset pending picker input from the model (KL26). Nothing reinterprets a value the
  user typed under the previous format.

## Theme and accessibility

- Colours come from tokens (`--mat-sys-*`, `$accents`, `$text-tone`). Hardcoded hex values, `#ddd`
  shells or a literal `label-red` are how the dark theme broke before; the accent map now emits every
  surface and `on-primary` per accent and mode.
- `<html>` carries `data-theme` and `data-color`; the inline script in `index.html` sets them before
  the bundle parses, and `theme.service.ts` re-applies them after boot and on change. Both paths must
  stay in step, or the page flashes.
- `color-scheme` follows the theme, so native popups match.
- Every icon-only action carries an accessible name; a collapsible section is toggled by its own
  chevron, never by the whole row. The eleven template-accessibility lint rules are enabled; a new
  control must pass them.

## Storage

- `StorageService` is an abstract seam with one implementation, `WebStorageService`, bound with
  `useClass`; the second implementation and the factory that chose between them were deleted in
  `dac83e0`, because the desktop difference moved into `save-file.ts` (ADR-0005). Application code
  injects the abstract class, never `localStorage` directly.
- Stored settings are read defensively: a missing or blank value resolves to Duely's own identity at
  export, and a stored value is never rewritten in place. Legacy values that name an institution keep
  emitting it by decision (ADR-0006).
- A deployment pins identity through `GET /config.json` (T16, ADR-0009). A pinned value outranks the
  stored blob, the blob keeps its own value, and the settings page shows a pinned field as text.
  `color`, `language` and `themeMode` are never pinned.
- `AppointmentsService` is component-scoped: an unsaved appointment does not survive a navigation. That
  is the existing behaviour, not a defect to "fix" by promoting the provider.

## Saving a file

- `client/app/storage/save-file.ts` is the only save boundary. It detects the desktop **at call time**
  by looking for `window.duely.saveIcs`; there is no build-time flag, and `environment.isElectron`
  stays `false` (ADR-0005).
- The desktop path exposes exactly one function through `contextBridge`. Do not widen it: no file
  system, no path, no general IPC.
- Cancelling the desktop dialogue is a decision, not an error. A failed write rejects and the caller
  reports it.
- The browser path produces the same bytes, filename and MIME type. `file-saver` was removed; do not
  reintroduce a download library.
