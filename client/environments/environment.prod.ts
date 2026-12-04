/**
 * This files contains environment specific identifiers
 * that enable environment detection from within the code
 */

/**
 * Web production environment identifiers.
 *
 * This is the target of the `production` configuration's fileReplacements entry
 * in angular.json (`client/environments/environment.ts` -> this file), so it is
 * what `ng build --configuration production` compiles. `isElectron: false`
 * selects PathLocationStrategy and a '/' APP_BASE_HREF in app.config.ts.
 *
 * NOTE: angular.json has NO Electron build configuration and NO fileReplacements
 * entry pointing anywhere else, so the packaged desktop app compiles THIS file
 * as well. Consequently `isElectron` is `false` inside Electron, and nothing may
 * branch on it to reach a desktop-only capability: KL33 detects the preload save
 * bridge at call time (`client/app/storage/save-file.ts`).
 *
 * The four `environment.electron*.ts` / `environment.server*.ts` variants that
 * used to sit beside this file were deleted by KL34 (2026-12-04). They were
 * unreachable — no import site, no build configuration, and neither build
 * metafile listed them as an input — so they only described configurations that
 * do not exist. See `docs/2026_KNOWN_LIMITATIONS.md` (b.4).
 */
export const environment = {
  production: true,
  isElectron: false
};
