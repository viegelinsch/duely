/**
 * KL36 visual matrix capture - 63 screenshots from the served production build.
 *
 * 63 = the empty-storage redirect once per width (3, labelled `default` because
 * that is the state it shows) + five route states x 2 modes x 2 accents x
 * 3 widths (60). Every cell starts at 900 px and is captured at the page's own
 * content height: the image is never cut off, and the shot never resizes the
 * layout it measures (see settleViewport).
 *
 * Why the production server and not the dev server: this matrix is acceptance
 * evidence for the shipped bundle. Build and serve it first:
 *   npm run build:server:prod && npm run start:server
 * then run this script against http://localhost:8000 (the default).
 *
 * The output directory comes from --output-dir or CAPTURE_OUTPUT_DIR; neither
 * means the script refuses to run. It must be new or empty, every file is
 * written with O_EXCL, and the four historical capture directories are refused
 * outright, so earlier evidence is never overwritten.
 *
 * The manifest (`manifest.json` in the output directory) carries, per image,
 * the requested state/theme/accent/viewport, the measured `data-theme`,
 * `data-color` and horizontal overflow, and the image's SHA-256. A cell whose
 * measured attributes do not match its label aborts the run: that is the guard
 * against the mislabelled theme/accent variants an earlier pass shipped. The
 * manifest records the capture date (the creator renders today's date, so its
 * twelve cells are date-bound) but no clock time and no absolute path, so a
 * re-run over the same tree on the same day is byte-for-byte comparable with
 * the committed copy.
 *
 * Run:
 *   node e2e/capture-matrix.cjs --output-dir docs/migration-shots/kl36-matrix
 */
// The `page.evaluate` callbacks below run in the browser, so the globals they
// touch are the page's, not Node's; the CommonJS lint block has no browser
// globals and should not grow any.
/* global document, localStorage */
'use strict';

const {chromium} = require('playwright');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const REPO_ROOT = path.resolve(__dirname, '..');
const SHOTS_ROOT = path.join(REPO_ROOT, 'docs', 'migration-shots');
// The 234 images of the earlier passes. None of them may be touched.
const HISTORICAL = ['after', 'before', 'phase4-after', 'phase4-before']
  .map(name => path.join(SHOTS_ROOT, name));

const WIDTHS = [375, 800, 1440];
const HEIGHT = 900;
const THEMES = ['light', 'dark'];
const ACCENTS = ['red', 'blue'];

const STATES = [
  {state: 'settings', prefix: '02-settings', route: '/settings', marker: 'rac-settings'},
  {state: 'creator', prefix: '03-creator', route: '/', marker: 'rac-creator'},
  {state: 'about', prefix: '04-about', route: '/about', marker: 'rac-about'},
  {state: 'legal', prefix: '05-legal', route: '/legal', marker: 'rac-impress'},
  {state: 'notfound', prefix: '06-notfound', route: '/nope', marker: 'rac-not-found', landsOn: '**/404'}
];

// StorageService.settings defaults; only themeMode and color are varied here.
const SETTINGS_BASE = {
  color: 'red',
  themeMode: 'light',
  country: '',
  state: '',
  region: '',
  timeZone: 'Europe/Berlin',
  language: 'en',
  debug: 'DEACTIVATED',
  calendarName: 'Duely',
  calendarProdId: '//TU Braunschweig//Duely//EN',
  calendarUrl: 'https://duely.tu-braunschweig.de'
};

function option(name, env) {
  const index = process.argv.indexOf(name);
  if (index !== -1 && process.argv[index + 1]) {
    return process.argv[index + 1];
  }
  return process.env[env] ?? null;
}

function resolveOutputDir() {
  const chosen = option('--output-dir', 'CAPTURE_OUTPUT_DIR');
  if (chosen === null) {
    console.error(
      'ERROR: no output directory specified.\n' +
      'Usage: node e2e/capture-matrix.cjs --output-dir <path>\n' +
      '   or: CAPTURE_OUTPUT_DIR=<path> node e2e/capture-matrix.cjs\n\n' +
      'The directory must be new or empty; the historical capture directories\n' +
      'are refused so the earlier evidence is never overwritten.'
    );
    process.exit(1);
  }
  const resolved = path.resolve(chosen);
  for (const historical of HISTORICAL) {
    if (resolved === historical || resolved.startsWith(historical + path.sep)) {
      console.error('ERROR: refusing to write inside a preserved capture directory:\n  ' + historical);
      process.exit(1);
    }
  }
  if (fs.existsSync(resolved) && fs.readdirSync(resolved).length > 0) {
    console.error('ERROR: the output directory is not empty:\n  ' + resolved + '\n' +
      'The matrix uses a new evidence directory for every run.');
    process.exit(1);
  }
  return resolved;
}

const OUTPUT_DIR = resolveOutputDir();
const BASE_URL = (option('--base-url', 'CAPTURE_BASE_URL') ?? 'http://localhost:8000').replace(/\/+$/, '');

const pad = width => String(width).padStart(4, '0');

function plan() {
  const cells = WIDTHS.map(width => ({
    file: `01-default-${pad(width)}.png`, state: 'default', route: '/',
    width, theme: 'default', accent: 'default'
  }));
  for (const theme of THEMES) {
    for (const accent of ACCENTS) {
      for (const width of WIDTHS) {
        for (const route of STATES) {
          cells.push({
            file: `${route.prefix}-${pad(width)}-${theme}-${accent}.png`, state: route.state,
            route: route.route, width, theme, accent
          });
        }
      }
    }
  }
  return cells;
}

async function waitForReady(page) {
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    const images = document.querySelectorAll('img');
    await Promise.all([...images].map(image => image.decode().catch(() => {})));
  });
  // The same settle delay the earlier pass used, so the two sets are comparable.
  await page.waitForTimeout(800);
}

/**
 * A screenshot must not resize the page it measures. Playwright's `fullPage`
 * form does exactly that (captureBeyondViewport), and that resize re-runs
 * cdkTextareaAutosize while the frame is painted: the description field
 * settled at its 48 px autosized height in some cells and stayed at its 30 px
 * CSS height in others, which shifted everything below it. Two identical runs
 * differed in three creator cells because of it. Growing the real viewport to
 * the content height first and then taking a plain screenshot was byte
 * identical across attempts, and the autosize state is the settled one.
 */
async function settleViewport(page, width) {
  let height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let round = 0; round < 5; round += 1) {
    await page.setViewportSize({width, height});
    await page.waitForTimeout(250);
    const next = await page.evaluate(() => document.documentElement.scrollHeight);
    if (next === height) {
      return height;
    }
    height = next;
  }
  throw new Error(`the page height did not settle at width ${width} (last ${height} px)`);
}

function check(cell, measured) {
  if (cell.state === 'default') {
    // The redirect shows the app defaults; it is not a theme/accent variant.
    if (measured.theme !== 'light' || measured.accent !== 'red') {
      throw new Error(`${cell.file}: expected the default light/red state, measured ` +
        `${measured.theme}/${measured.accent}`);
    }
  } else if (measured.theme !== cell.theme || measured.accent !== cell.accent) {
    throw new Error(`${cell.file}: labelled ${cell.theme}/${cell.accent}, measured ` +
      `${measured.theme}/${measured.accent}`);
  }
  if (measured.overflowPx !== 0) {
    throw new Error(`${cell.file}: the page overflows sideways by ${measured.overflowPx} px`);
  }
}

async function capture(browser, cell) {
  const context = await browser.newContext({
    viewport: {width: cell.width, height: HEIGHT},
    deviceScaleFactor: 1,
    locale: 'en-US',
    timezoneId: 'Europe/Berlin'
  });
  try {
    const page = await context.newPage();
    if (cell.state !== 'default') {
      // The app origin has to exist before localStorage is reachable.
      await page.goto(BASE_URL + '/settings', {waitUntil: 'domcontentloaded'});
      await page.evaluate(json => localStorage.setItem('settings', json),
        JSON.stringify({...SETTINGS_BASE, themeMode: cell.theme, color: cell.accent}));
      await page.goto(BASE_URL + cell.route, {waitUntil: 'domcontentloaded'});
    } else {
      // Empty storage: AutoRedirectGuard sends / to /settings.
      await page.goto(BASE_URL + '/', {waitUntil: 'domcontentloaded'});
      await page.waitForURL('**/settings', {timeout: 15000});
    }

    const route = STATES.find(entry => entry.state === cell.state);
    if (route?.landsOn) {
      await page.waitForURL(route.landsOn, {timeout: 10000});
    }
    await page.waitForSelector(route?.marker ?? 'rac-settings', {state: 'visible', timeout: 15000});
    await waitForReady(page);
    const height = await settleViewport(page, cell.width);

    const measured = await page.evaluate(() => {
      const root = document.documentElement;
      return {
        theme: root.getAttribute('data-theme'),
        accent: root.getAttribute('data-color'),
        overflowPx: root.scrollWidth - root.clientWidth
      };
    });
    check(cell, measured);

    const image = await page.screenshot();
    const imageWidth = image.readUInt32BE(16);
    const imageHeight = image.readUInt32BE(20);
    if (imageWidth !== cell.width || imageHeight !== height) {
      throw new Error(`${cell.file}: captured ${imageWidth}x${imageHeight}, ` +
        `expected ${cell.width}x${height}`);
    }
    fs.writeFileSync(path.join(OUTPUT_DIR, cell.file), image, {flag: 'wx'});
    console.log(`Captured: ${cell.file} (${measured.theme}/${measured.accent}, ${imageHeight} px)`);
    return {
      file: cell.file,
      state: cell.state,
      route: cell.route,
      width: cell.width,
      height: imageHeight,
      theme: cell.theme,
      accent: cell.accent,
      measured,
      bytes: image.length,
      sha256: crypto.createHash('sha256').update(image).digest('hex')
    };
  } finally {
    await context.close();
  }
}

async function main() {
  const cells = plan();
  if (cells.length !== 63) {
    throw new Error('the matrix plans ' + cells.length + ' cells, not 63');
  }
  const targets = cells.map(cell => path.join(OUTPUT_DIR, cell.file)).concat(path.join(OUTPUT_DIR, 'manifest.json'));
  const existing = targets.filter(target => fs.existsSync(target));
  if (existing.length > 0) {
    throw new Error('refusing to overwrite ' + existing.length + ' existing file(s), first: ' + existing[0]);
  }

  // A wrong port otherwise shows up as 63 identical connection errors.
  const probe = await fetch(BASE_URL + '/').catch(() => null);
  if (probe === null || !probe.ok) {
    throw new Error('no application at ' + BASE_URL + '\n' +
      'Build and serve the shipped bundle first: npm run build:server:prod && npm run start:server');
  }

  fs.mkdirSync(OUTPUT_DIR, {recursive: true});
  const browser = await chromium.launch({headless: true});
  const entries = [];
  try {
    for (const cell of cells) {
      entries.push(await capture(browser, cell));
    }
  } finally {
    await browser.close();
  }

  const manifest = {
    tool: 'e2e/capture-matrix.cjs',
    baseUrl: BASE_URL,
    capturedOn: new Date().toISOString().slice(0, 10),
    viewport: {widths: WIDTHS, initialHeight: HEIGHT, sizedToContent: true},
    themes: THEMES,
    accents: ACCENTS,
    states: ['default', ...STATES.map(entry => entry.state)],
    renderer: {
      engine: 'chromium',
      playwright: require('playwright/package.json').version,
      platform: process.platform + '/' + process.arch
    },
    cells: entries
  };
  fs.writeFileSync(path.join(OUTPUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n',
    {flag: 'wx'});
  console.log(`\n=== DONE: ${entries.length} cells in ${OUTPUT_DIR} ===`);
  console.log('Manifest: ' + path.join(OUTPUT_DIR, 'manifest.json'));
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
