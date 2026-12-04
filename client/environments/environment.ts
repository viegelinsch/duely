/**
 * This files contains environment specific identifiers
 * that enable environment detection from within the code
 */

/**
 * Default environment identifiers
 */
export const environment = {
  /**
   * Whether or not the app is running in production mode
   */
  production: false,
  /**
   * "Is this an Electron build". Every reachable configuration sets it to false:
   * the packaged desktop app compiles environment.prod.ts, which does the same.
   * It must therefore never gate a desktop capability — the native save path is
   * detected at call time (`storage/save-file.ts`, KL33). Kept because
   * app.config.ts picks the location strategy from it and storage.factory.ts
   * branches on it, and because no build sets it to true.
   */
  isElectron: false
};
