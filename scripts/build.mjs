#!/usr/bin/env node
/**
 * Duely build orchestrator.
 *
 * Replaces the four Webpack configs retired in migration Phase 6
 * (`webpack.config.js`, `webpack.client.config.js`, `webpack.electron.config.js`,
 * `webpack.server.config.js`) with a single native Node ESM script.
 *
 * What it produces, and what each product replaces:
 *
 *   electron/main.ts -> dist/electron/index.js
 *       CJS bundle for the Electron main process. Replaces the `electron-main`
 *       config in webpack.electron.config.js (entry `index`, libraryTarget
 *       commonjs2, `electron` external).
 *
 *   server/app.ts -> dist/server/app.js
 *       CJS bundle for the Express server. Replaces the `target: node` config in
 *       webpack.server.config.js (entry `app`, libraryTarget commonjs2,
 *       express/compression/path/os external). Those stay external because
 *       server/package.json declares them and a deployed server runs
 *       `npm install` against the copied manifest.
 *
 *   dist/server/static/browser/  (Angular production or development build)
 *   dist/electron/static/browser/ (same bundle, different output path)
 *       Replace the two `webpack.client.config.js` invocations. These are now
 *       delegated to `ng build` with the esbuild `@angular/build:application`
 *       builder, which emits into `{outputPath}/browser/`. Both electron/main.ts
 *       and server/app.ts resolve `static/browser`, so the nesting is required.
 *       `isElectron` stays `false` in both (locked decision 17: no new
 *       fileReplacements entry, no electron configuration).
 *
 *   dist/electron/{package.json,manifest.json,LICENSE}
 *   dist/server/package.json
 *       Replace the CopyWebpackPlugin patterns. The staged electron manifest is
 *       not a byte copy: it carries `build.electronVersion` (`T10`), because
 *       electron-builder resolves the runtime from `node_modules/electron` inside
 *       the project directory before it reads any manifest, and a stray install
 *       left in `dist/electron` once decided what the deb carried. Staging also
 *       removes that residue (`node_modules`, lockfiles): the app has no runtime
 *       dependencies, every import is bundled, and electron-builder leaves the
 *       directory out of the package.
 *
 * Deliberately dropped, with reasons:
 *   - postcss.config.js / autoprefixer: the Angular esbuild builder runs its own
 *     postcss pipeline with a browserslist-independent default; the standalone
 *     PostCSS config only ever fed `postcss-loader` inside the deleted Webpack
 *     CSS chain.
 *   - html-webpack-plugin, mini-css-extract-plugin, source-map-loader,
 *     terser-webpack-plugin, splitChunks/runtimeChunk: all superseded by the
 *     Angular builder (it owns index.html processing, CSS extraction, source
 *     maps, minification and chunk splitting).
 *   - `process.env.ELECTRON` DefinePlugin: no source file ever read it, and
 *     locked decision 17 keeps `isElectron` false in every environment file.
 *   - webpack devServer (port 4200, historyApiFallback): replaced by `ng serve`
 *     (`@angular/build:dev-server`), which supplies the same SPA fallback.
 *
 * Usage:
 *   node scripts/build.mjs [--mode development|production]
 *                          [--target all|server|electron]
 *                          [--watch]
 *
 *   --mode    development (default) skips minification of the two Node-side
 *             bundles, builds the Angular client with `--configuration
 *             development`, and skips the second (Electron) static bundle when
 *             --target is `all`. production does the opposite and additionally
 *             verifies the Electron layout.
 *   --target  limits the run to one half of the tree.
 *   --watch   keeps esbuild watching electron/main.ts and server/app.ts after an
 *             initial full build. The Angular client is NOT watched here: its
 *             supported hot-reload path is `npm run serve` (`ng serve`), which
 *             serves from memory rather than writing to dist/.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { spawn } from 'node:child_process';
import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import * as esbuild from 'esbuild';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/* ------------------------------------------------------------------------ *
 * Argument parsing
 * ------------------------------------------------------------------------ */

function parseArgs(argv) {
  const options = { mode: 'development', target: 'all', watch: false, help: false };

  const valueFor = (flag, index) => {
    const value = argv[index + 1];
    if (value === undefined || value.startsWith('--')) {
      fail(`${flag} requires a value.`);
    }
    return value;
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--mode') {
      options.mode = valueFor(arg, i);
      i += 1;
    } else if (arg.startsWith('--mode=')) {
      options.mode = arg.slice('--mode='.length);
    } else if (arg === '--target') {
      options.target = valueFor(arg, i);
      i += 1;
    } else if (arg.startsWith('--target=')) {
      options.target = arg.slice('--target='.length);
    } else if (arg === '--watch') {
      options.watch = true;
    } else if (arg === '--help' || arg === '-h') {
      options.help = true;
    } else {
      fail(`unknown argument '${arg}'. Expected --mode, --target, --watch or --help.`);
    }
  }

  if (!['development', 'production'].includes(options.mode)) {
    fail(`--mode must be 'development' or 'production', got '${options.mode}'.`);
  }
  if (!['all', 'server', 'electron'].includes(options.target)) {
    fail(`--target must be 'all', 'server' or 'electron', got '${options.target}'.`);
  }
  return options;
}

/* ------------------------------------------------------------------------ *
 * Reporting helpers
 * ------------------------------------------------------------------------ */

function fail(message) {
  throw new Error(message);
}

class BuildCancelled extends Error {
  constructor() {
    super('initial build cancelled');
  }
}

// Own resources before the next awaited startup stage can fail or be cancelled.
const lifecycle = {
  stopping: false,
  watchEstablished: false,
  firstSignal: null,
  contexts: [],
  activeChild: null,
  failures: new Set(),
  shutdownPromise: null,
};
let finishInitial;
const initialDone = new Promise((resolve) => { finishInitial = resolve; });

function assertRunning() {
  if (lifecycle.stopping) throw new BuildCancelled();
}

function recordFailure(label, error) {
  if (lifecycle.failures.has(error)) return;
  lifecycle.failures.add(error);
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`\nbuild.mjs failed (${label}): ${message}\n`);
  if (error instanceof Error && error.errors) {
    for (const detail of error.errors) process.stderr.write(`  ${detail.text}\n`);
  }
}

function registerContext(context, label) {
  lifecycle.contexts.push({context, label, disposal: null});
}

function disposeOnce(record) {
  if (!record.disposal) {
    // Deferring invocation also captures synchronous throws; cache before calling.
    record.disposal = Promise.resolve().then(() => record.context.dispose()).catch((error) => {
      recordFailure(`dispose ${record.label}`, error);
    });
  }
  return record.disposal;
}

function signalExitCode(signal) {
  return signal === 'SIGINT' ? 130 : 143;
}

function forwardActiveChild(signal) {
  const record = lifecycle.activeChild;
  if (!record || !record.live) return;
  try {
    if (record.child.kill(signal)) record.forwardedSignal = signal;
    else recordFailure('Angular child signal', new Error(`could not forward ${signal}`));
  } catch (error) {
    recordFailure('Angular child signal', error);
  }
}

function shutdown() {
  lifecycle.stopping = true;
  if (!lifecycle.shutdownPromise) {
    // Pending promises alone do not keep Node alive during slow/rejected disposal.
    const keepAlive = setInterval(() => {}, 1000);
    lifecycle.shutdownPromise = (async () => {
      await initialDone;
      if (lifecycle.activeChild) await lifecycle.activeChild.closed;
      await Promise.allSettled(lifecycle.contexts.map(disposeOnce));
      clearInterval(keepAlive);
      const exit = lifecycle.failures.size ? 1 : lifecycle.firstSignal && !lifecycle.watchEstablished
        ? signalExitCode(lifecycle.firstSignal) : 0;
      process.exit(exit);
    })().catch((error) => {
      recordFailure('shutdown', error);
      process.exit(1);
    });
  }
  return lifecycle.shutdownPromise;
}

function onSignal(signal) {
  if (lifecycle.firstSignal) {
    process.stderr.write(`\nbuild.mjs: second signal ${signal}; forcing shutdown (${signalExitCode(signal)}).\n`);
    // Start any still-unattempted disposal synchronously before forced exit.
    for (const record of lifecycle.contexts) {
      if (!record.disposal) {
        try {
          record.disposal = Promise.resolve(record.context.dispose()).catch((error) => {
            recordFailure(`dispose ${record.label}`, error);
          });
        } catch (error) {
          recordFailure(`dispose ${record.label}`, error);
          record.disposal = Promise.resolve();
        }
      }
    }
    const active = lifecycle.activeChild;
    if (active?.live) {
      // Reap the killed direct child before exiting; otherwise it can survive as
      // an orphan/zombie under a container PID 1 that does not reap descendants.
      active.child.once('exit', () => process.exit(signalExitCode(signal)));
      try {
        if (active.child.kill('SIGKILL')) return;
      } catch (error) {
        recordFailure('forced Angular child termination', error);
      }
    }
    process.exit(signalExitCode(signal));
  }
  lifecycle.firstSignal = signal;
  lifecycle.stopping = true;
  process.stderr.write(`\nbuild.mjs: ${signal}; ${lifecycle.watchEstablished ? 'stopping watch' : 'cancelling initial build'}.\n`);
  forwardActiveChild(signal);
  void shutdown();
}

for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => onSignal(signal));

function step(message) {
  process.stdout.write(`\n> ${message}\n`);
}

function describeFile(relativePath) {
  const absolute = path.join(repoRoot, relativePath);
  if (!existsSync(absolute)) {
    return `${relativePath} MISSING`;
  }
  const size = statSync(absolute).size;
  return `${relativePath} (${size.toLocaleString('en-US')} B)`;
}

/* ------------------------------------------------------------------------ *
 * Step 1/2 - the two Node-side CJS bundles
 * ------------------------------------------------------------------------ */

/**
 * Shared esbuild options for both Node-side bundles.
 *
 * `platform: 'node'` already externalises every Node builtin, so the explicit
 * `external` entries below are the runtime packages that a deployed artefact
 * must resolve from its own node_modules instead of inlining.
 */
function nodeBundleOptions({ entryPoint, outfile, external, mode, watch }) {
  const production = mode === 'production';
  return {
    absWorkingDir: repoRoot,
    entryPoints: [entryPoint],
    outfile,
    bundle: true,
    format: 'cjs',
    platform: 'node',
    target: 'node24',
    external,
    // Mirrors the old devtool: 'source-map' in production, a usable map in dev.
    sourcemap: production ? true : 'linked',
    minify: production,
    // 'warning' keeps a one-shot build quiet, but it would also swallow esbuild's
    // own "[watch] build started/finished" lines, which are the only feedback a
    // watch session gives: esbuild 0.25.9's WatchOptions accepts just `delay`,
    // the old `onRebuild` callback is gone from the API. So watch mode logs at
    // 'info' and one-shot mode stays at 'warning'.
    logLevel: watch ? 'info' : 'warning',
  };
}

const bundleSpecs = {
  electron: {
    entryPoint: 'electron/main.ts',
    outfile: 'dist/electron/index.js',
    // The old webpack.electron.config.js also listed express and compression as
    // externals; electron/main.ts imports neither, so they were dead entries.
    external: ['electron'],
  },
  preload: {
    // KL33: `webPreferences.preload` names this file next to `index.js`, so it
    // has to be a bundle of its own; main.ts keeps `electron` external there
    // too, which is what a sandboxed preload may require.
    entryPoint: 'electron/preload.ts',
    outfile: 'dist/electron/preload.js',
    external: ['electron'],
  },
  server: {
    entryPoint: 'server/app.ts',
    outfile: 'dist/server/app.js',
    external: ['express', 'compression', 'path', 'os'],
  },
};

/**
 * Builds (or starts watching) one Node-side bundle.
 * Watch contexts remain owned by the lifecycle even if startup later fails.
 */
async function buildNodeBundle(name, mode, watch) {
  assertRunning();
  const spec = bundleSpecs[name];
  const options = nodeBundleOptions({ ...spec, mode, watch });
  mkdirSync(path.dirname(path.join(repoRoot, spec.outfile)), { recursive: true });

  if (!watch) {
    await esbuild.build(options);
    assertRunning();
    process.stdout.write(`  bundled ${describeFile(spec.outfile)}\n`);
    return;
  }

  const context = await esbuild.context(options);
  registerContext(context, spec.entryPoint);
  assertRunning();
  await context.watch();
  assertRunning();
  await context.rebuild();
  assertRunning();
  process.stdout.write(`  bundled and watching ${spec.entryPoint}\n`);
}

/* ------------------------------------------------------------------------ *
 * Step 3/4 - the Angular static bundles
 * ------------------------------------------------------------------------ */

/**
 * Runs the local Angular CLI as a direct child without a shell, so a
 * non-zero exit is a typed failure and no `npx` lookup can pick up a different
 * CLI version.
 */
function runNgBuild({ outputPath, configuration }) {
  assertRunning();
  const ngEntry = path.join(repoRoot, 'node_modules', '@angular', 'cli', 'bin', 'ng.js');
  if (!existsSync(ngEntry)) {
    fail(`cannot find the Angular CLI entry point at ${ngEntry}; run 'npm install' first.`);
  }

  const args = [
    ngEntry,
    'build',
    `--configuration=${configuration}`,
    `--output-path=${outputPath}`,
  ];

  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, args, {
      cwd: repoRoot,
      stdio: 'inherit',
      env: { ...process.env, NG_CLI_ANALYTICS: 'false' },
    });
    let finishChild;
    const record = {child, live: true, forwardedSignal: null,
      closed: new Promise((done) => { finishChild = done; })};
    lifecycle.activeChild = record;
    child.once('exit', () => { record.live = false; });
    child.once('error', (error) => {
      // Spawn errors and signal failures carry the output leg in their diagnostic.
      recordFailure(`ng build --output-path=${outputPath}`, error);
      reject(error);
    });
    child.once('close', (code, signal) => {
      record.live = false;
      if (lifecycle.activeChild === record) lifecycle.activeChild = null;
      finishChild();
      if (signal) {
        if (signal === record.forwardedSignal && lifecycle.stopping) reject(new BuildCancelled());
        else reject(new Error(`ng build --output-path=${outputPath} terminated by ${signal}`));
      } else if (code !== 0) {
        reject(new Error(`ng build --output-path=${outputPath} exited with code ${code}`));
      } else if (lifecycle.stopping) {
        reject(new BuildCancelled());
      } else {
        resolve();
      }
    });
  });
}

/**
 * The esbuild application builder writes into `{outputPath}/browser/` but does
 * not prune the output directory first. The old Webpack client config set
 * `output.clean: true`, so stale artefacts - including the Angular-4-era
 * `*.bundle.js` files and the glyphicons fonts that were still sitting in
 * dist/electron/static - would otherwise survive forever next to `browser/`.
 */
function cleanStaticOutput(outputPath) {
  const absolute = path.join(repoRoot, outputPath);
  if (existsSync(absolute)) {
    rmSync(absolute, { recursive: true, force: true });
  }
  mkdirSync(absolute, { recursive: true });
}

async function buildStatic(outputPath, mode) {
  assertRunning();
  const configuration = mode === 'production' ? 'production' : 'development';
  step(`ng build --configuration ${configuration} --output-path ${outputPath}`);
  cleanStaticOutput(outputPath);
  await runNgBuild({ outputPath, configuration });
  assertRunning();

  const indexHtml = path.join(outputPath, 'browser', 'index.html');
  if (!existsSync(path.join(repoRoot, indexHtml))) {
    fail(
      `the Angular builder did not produce ${indexHtml}. Both server/app.ts and ` +
      'electron/main.ts resolve static/browser, so a flat layout would leave the ' +
      'deployed artefact unable to find its own index.html.',
    );
  }
  process.stdout.write(`  emitted ${describeFile(indexHtml)}\n`);
}

/* ------------------------------------------------------------------------ *
 * Step 5 - the copied manifests
 * ------------------------------------------------------------------------ */

const copySpecs = {
  electron: [
    { from: 'electron/manifest.json', to: 'dist/electron/manifest.json' },
    { from: 'LICENSE', to: 'dist/electron/LICENSE' },
  ],
  server: [
    { from: 'server/package.json', to: 'dist/server/package.json' },
  ],
};

function copyManifests(target) {
  for (const { from, to } of copySpecs[target]) {
    const source = path.join(repoRoot, from);
    if (!existsSync(source)) {
      // The old CopyWebpackPlugin patterns all set `noErrorOnMissing: true`.
      process.stdout.write(`  skipped ${from} (not present)\n`);
      continue;
    }
    const destination = path.join(repoRoot, to);
    mkdirSync(path.dirname(destination), { recursive: true });
    // Remove-then-create rather than copy-in-place. The historical artefacts in
    // dist/ were committed with mode 100755, and copying over an existing file
    // on a bind-mounted volume can fail with EACCES while leaving a truncated
    // destination behind. Starting from no destination is deterministic.
    rmSync(destination, { force: true });
    copyFileSync(source, destination);
    // These are data files, not executables - the 755 mode in the old tracked
    // copies was an accident of how they were committed.
    chmodSync(destination, 0o644);
    process.stdout.write(`  copied ${from} -> ${to}\n`);
  }
}

/**
 * T10: `app-builder-lib`'s `getElectronVersion()` reads
 * `<projectDir>/node_modules/electron/package.json` before it looks at any
 * manifest, so an `npm install` once run inside `dist/electron` silently decided
 * that the deb carried Electron 45.2.3 while this repository pinned 45.5.0. The
 * staged app has no runtime dependencies - `electron/package.json` declares none
 * and every import is bundled - so dependency residue is removed rather than
 * kept in step, and the version is written into the manifest below so the
 * resolver's first branch is explicit.
 */
function purgeStagedDependencies(appDir) {
  for (const residue of ['node_modules', 'package-lock.json', 'npm-shrinkwrap.json']) {
    const absolute = path.join(repoRoot, appDir, residue);
    if (!existsSync(absolute)) continue;
    rmSync(absolute, { recursive: true, force: true });
    process.stdout.write(`  removed stale ${appDir}/${residue}\n`);
  }
}

function declaredElectronVersion() {
  const manifest = JSON.parse(readFileSync(path.join(repoRoot, 'package.json'), 'utf8'));
  const version = manifest.devDependencies?.electron;
  if (typeof version !== 'string' || !/^\d+\.\d+\.\d+$/.test(version)) {
    fail(`package.json must pin an exact electron version, got ${JSON.stringify(version)}.`);
  }
  return version;
}

function stageElectronManifest() {
  const staged = JSON.parse(readFileSync(path.join(repoRoot, 'electron/package.json'), 'utf8'));
  const declared = declaredElectronVersion();
  const own = staged.devDependencies?.electron;
  if (own !== declared) {
    fail(
      `electron/package.json pins electron ${JSON.stringify(own)} but the root pins ` +
        `${JSON.stringify(declared)}; the packaged runtime would differ from the one the ` +
        'application is built against.',
    );
  }
  staged.build = { ...staged.build, electronVersion: declared };
  const destination = path.join(repoRoot, 'dist/electron/package.json');
  mkdirSync(path.dirname(destination), { recursive: true });
  rmSync(destination, { force: true });
  writeFileSync(destination, `${JSON.stringify(staged, null, 2)}\n`);
  chmodSync(destination, 0o644);
  process.stdout.write(`  staged dist/electron/package.json with electronVersion ${declared}\n`);
}

/* ------------------------------------------------------------------------ *
 * Orchestration
 * ------------------------------------------------------------------------ */

async function main() {
  const options = parseArgs(process.argv.slice(2));

  if (options.help) {
    process.stdout.write(
      'Usage: node scripts/build.mjs [--mode development|production] ' +
      '[--target all|server|electron] [--watch]\n',
    );
    return;
  }

  const { mode, target, watch } = options;
  const buildServer = target === 'all' || target === 'server';
  const buildElectron = target === 'all' || target === 'electron';
  // A development run with --target all skips the Electron static bundle; it is
  // byte-identical to the server one apart from its output path, and Electron
  // cannot be launched in the dev container anyway.
  const electronStatic = buildElectron && (mode === 'production' || target === 'electron');

  process.stdout.write(
    `Duely build: mode=${mode} target=${target} watch=${watch ? 'yes' : 'no'}\n`,
  );

  if (buildElectron) {
    step('bundle electron/main.ts');
    await buildNodeBundle('electron', mode, watch);
    step('bundle electron/preload.ts');
    await buildNodeBundle('preload', mode, watch);
  }

  if (buildServer) {
    step('bundle server/app.ts');
    await buildNodeBundle('server', mode, watch);
  }

  if (buildServer) {
    await buildStatic('dist/server/static', mode);
    step('copy server manifests');
    copyManifests('server');
  }

  if (electronStatic) {
    await buildStatic('dist/electron/static', mode);
    step('stage electron app directory');
    purgeStagedDependencies('dist/electron');
    copyManifests('electron');
    stageElectronManifest();

    // The leg that the flat Webpack layout used to get wrong: electron/main.ts
    // resolves `static/browser`, so assert the nested path really exists.
    const electronIndex = 'dist/electron/static/browser/index.html';
    if (!existsSync(path.join(repoRoot, electronIndex))) {
      fail(`${electronIndex} is missing; electron/main.ts would load nothing.`);
    }
    const electronBundle = 'dist/electron/index.js';
    if (!existsSync(path.join(repoRoot, electronBundle))) {
      fail(`${electronBundle} is missing; electron/package.json declares it as "main".`);
    }
    // KL33: the window points `webPreferences.preload` at this path, so a build
    // without it would start a renderer that silently has no save bridge.
    const electronPreload = 'dist/electron/preload.js';
    if (!existsSync(path.join(repoRoot, electronPreload))) {
      fail(`${electronPreload} is missing; electron/main.ts sets it as the preload script.`);
    }
  }

  assertRunning();
  lifecycle.watchEstablished = watch;
  process.stdout.write('\nBuild finished.\n');

  if (watch) {
    process.stdout.write(
      'Watching electron/main.ts and server/app.ts. Press Ctrl+C to stop.\n' +
      'The Angular client is not watched here - use `npm run serve` for client ' +
      'hot reload.\n',
    );
  }
}

async function run() {
  try {
    await main();
  } catch (error) {
    if (!(error instanceof BuildCancelled)) recordFailure('initial build', error);
    void shutdown();
  } finally {
    finishInitial();
  }
}

void run();
