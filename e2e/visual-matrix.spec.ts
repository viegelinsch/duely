/**
 * KL36 compact-window interaction matrix.
 *
 * The earlier pass fixed the capture height at 900 and never touched a control,
 * so "six states x two themes x two accents" was a filename claim. This suite
 * makes the other half of the claim on the shipped bundle: at exactly 800x600 -
 * the desktop window's smallest supported size - six real interactions are
 * driven in all four shells (light/dark x red/blue) and asserted, with the
 * layout measured at the same time:
 *
 *   1. expanded creator forms (both sections open) and a second appointment;
 *   2. the settings dropdowns, closed again with Escape;
 *   3. save, then a reload that still shows the saved values;
 *   4. Back discarding an unsaved draft without writing storage;
 *   5. a real .ics download from the compact window;
 *   6. a keyboard pass whose focus never leaves the visible 600 px.
 *
 * Density is not a screenshot impression: each interaction asserts no
 * horizontal overflow, no control outside the viewport width and no clipped
 * text, and that the last control can be scrolled to.
 *
 * Only the production-server project runs these cases. The dev server serves
 * the same stylesheet, but this evidence is meant to describe the shipped
 * bundle, so the dev project skips by name rather than doubling the claim.
 * Browser evidence is not desktop acceptance: nothing here opens Electron.
 */
import { test, expect, type Browser, type Locator, type Page, type TestInfo } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';

type Shell = { theme: 'light' | 'dark'; accent: 'red' | 'blue' };

const SHELLS: Shell[] = [
  { theme: 'light', accent: 'red' },
  { theme: 'light', accent: 'blue' },
  { theme: 'dark', accent: 'red' },
  { theme: 'dark', accent: 'blue' }
];

const VIEWPORT = { width: 800, height: 600 };

const SETTINGS = {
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

const shellName = (shell: Shell): string => `${shell.theme}-${shell.accent}`;
const otherAccent = (shell: Shell): Shell['accent'] => shell.accent === 'red' ? 'blue' : 'red';
const accentLabel = (accent: Shell['accent']): string => accent === 'red' ? 'Red' : 'Blue';

/**
 * A fresh context per shell: settings and appointments persist in Web Storage,
 * so reusing one page would let one shell's draft leak into the next.
 */
async function openShell(browser: Browser, info: TestInfo, shell: Shell, route: '/' | '/settings'): Promise<Page> {
  // Only the production project runs these cases. The skip lives with the
  // helper that opens a shell so no case can start without it.
  test.skip(info.project.name !== 'server', 'the interaction matrix describes the served production build');
  const context = await browser.newContext({
    baseURL: info.project.use.baseURL,
    viewport: VIEWPORT,
    locale: 'en-US',
    timezoneId: 'Europe/Berlin'
  });
  const page = await context.newPage();
  await page.goto('/settings');
  await page.evaluate(json => localStorage.setItem('settings', json),
    JSON.stringify({...SETTINGS, themeMode: shell.theme, color: shell.accent}));
  await page.goto(route);
  // The label in the shell list is what must actually be on the document.
  await expect(page.locator('html')).toHaveAttribute('data-theme', shell.theme);
  await expect(page.locator('html')).toHaveAttribute('data-color', shell.accent);
  expect(page.viewportSize()).toEqual(VIEWPORT);
  return page;
}

/**
 * The density claim, measured rather than looked at: no sideways overflow, no
 * control reaching past the window, no text clipped inside a hidden overflow.
 */
async function expectDensity(page: Page, label: string): Promise<void> {
  const layout = await page.evaluate(() => {
    const root = document.documentElement;
    const beyond: string[] = [];
    const clipped: string[] = [];
    const controls = document.querySelectorAll<HTMLElement>(
      'button, input, select, textarea, mat-form-field, mat-slide-toggle, .card, .page, table');
    for (const element of controls) {
      const style = getComputedStyle(element);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      const rect = element.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) continue;
      if (rect.left < -1 || rect.right > root.clientWidth + 1) {
        beyond.push(element.tagName.toLowerCase() + (element.id === '' ? '' : '#' + element.id));
      }
    }
    const text = document.querySelectorAll<HTMLElement>('h1, h2, h3, p, li, td, th, label, button');
    for (const element of text) {
      const style = getComputedStyle(element);
      if (style.overflowX !== 'hidden' && style.overflowX !== 'clip') continue;
      if (element.scrollWidth > element.clientWidth + 2 && (element.textContent ?? '').trim() !== '') {
        clipped.push(element.tagName.toLowerCase() + ': ' + (element.textContent ?? '').trim().slice(0, 20));
      }
    }
    return { overflowPx: root.scrollWidth - root.clientWidth, beyond: beyond.slice(0, 6), clipped: clipped.slice(0, 6) };
  });
  expect(layout.overflowPx, label + ': sideways overflow').toBe(0);
  expect(layout.beyond, label + ': controls outside the viewport width').toEqual([]);
  expect(layout.clipped, label + ': clipped text').toEqual([]);
}

/** Scrolls the control into the window and proves it can be reached. */
async function expectReachable(page: Page, control: Locator): Promise<void> {
  await control.scrollIntoViewIfNeeded();
  const box = await control.boundingBox();
  expect(box, 'the control has no box').not.toBeNull();
  expect(box!.height).toBeGreaterThan(0);
  expect(box!.y).toBeGreaterThanOrEqual(-1);
  expect(box!.y + box!.height).toBeLessThanOrEqual(VIEWPORT.height + 1);
}

async function attachShot(page: Page, info: TestInfo, name: string): Promise<void> {
  // Viewport-sized on purpose: the point is what fits into 800x600. Written to
  // the run's output directory first, because the list reporter drops attachment
  // bodies - a path is the only form that survives the run and can be inspected.
  const file = info.outputPath(name + '.png');
  await writeFile(file, await page.screenshot());
  await info.attach(name + '.png', { path: file, contentType: 'image/png' });
}

async function fillWindow(page: Page, summary: string): Promise<void> {
  await page.locator('input[formControlName="summary"]').fill(summary);
  const picker = page.locator('[formGroupName="start"] ui5-datetime-picker');
  await picker.waitFor();
  const german = await picker.evaluate(element =>
    (element as HTMLElement & { displayFormat: string }).displayFormat.startsWith('dd.MM.yyyy'));
  const start = picker.locator('input');
  await start.fill(german ? '05.04.2032, 09:00:00' : '04/05/2032, 09:00:00 AM');
  await start.press('Tab');
  const end = page.locator('[formGroupName="end"] ui5-datetime-picker input');
  await end.fill(german ? '05.04.2032, 10:00:00' : '04/05/2032, 10:00:00 AM');
  await end.press('Tab');
}

test.describe('KL36 compact-window interaction matrix', () => {
  test.describe.configure({ timeout: 150_000 });

  test('expands every creator section and adds a second appointment', async ({ browser }, info) => {
    for (const shell of SHELLS) {
      const page = await openShell(browser, info, shell, '/');
      await expect(page.locator('rac-creator')).toBeVisible();
      await expect(page.locator('rac-appointment-form')).toHaveCount(1);

      await page.locator('#add-appointment-btn').click();
      await expect(page.locator('rac-appointment-form')).toHaveCount(2);

      // The second card's chevron closes and reopens only its own form.
      const toggle = page.getByRole('button', { name: 'Toggle appointment' }).nth(1);
      await toggle.click();
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');
      await expect(page.locator('rac-appointment-form')).toHaveCount(1);
      await toggle.click();
      await expect(toggle).toHaveAttribute('aria-expanded', 'true');
      await expect(page.locator('rac-appointment-form')).toHaveCount(2);

      // Both nested sections open in the first card: recurrence, then advanced.
      const form = page.locator('rac-appointment-form').first();
      const recurrence = form.getByRole('button', { name: 'Toggle recurrence' });
      await recurrence.click();
      await expect(recurrence).toHaveAttribute('aria-expanded', 'true');
      await expect(form.locator('select[formControlName="frequency"]')).toBeVisible();

      const advanced = form.locator('rac-advanced-settings button.section-toggle');
      await advanced.click();
      await expect(advanced).toHaveAttribute('aria-expanded', 'true');
      await expect(form.locator('rac-advanced-settings select[formControlName="timezone"]')).toBeVisible();
      await expect(form.locator('rac-advanced-settings select[formControlName="status"]')).toBeVisible();

      // The densest inline group: an alarm row with its own remove control.
      await form.getByRole('button', { name: 'Add reminder' }).click();
      await expect(form.getByRole('button', { name: 'Remove reminder' })).toBeVisible();

      await expectReachable(page, form.locator('rac-advanced-settings select[formControlName="timezone"]'));
      await expectReachable(page, page.locator('#generate-ical-btn'));
      await expectDensity(page, 'expanded creator (' + shellName(shell) + ')');
      await attachShot(page, info, 'expanded-' + shellName(shell));
      await page.context().close();
    }
  });

  test('opens the settings dropdowns and closes them with Escape', async ({ browser }, info) => {
    for (const shell of SHELLS) {
      const page = await openShell(browser, info, shell, '/settings');
      const accent = page.locator('mat-select[formControlName="color"]');
      // Scoped to the Material overlay: the native timezone/country selects
      // expose 600+ option roles of their own.
      const options = page.getByRole('listbox').getByRole('option');

      await accent.click();
      await expect(options).toHaveCount(8);
      await expect(page.getByRole('option', { name: 'Red', exact: true })).toBeVisible();
      await expect(page.getByRole('option', { name: 'Dark blue', exact: true })).toBeVisible();
      await attachShot(page, info, 'dropdown-' + shellName(shell));

      await page.keyboard.press('Escape');
      await expect(options).toHaveCount(0);
      // Escape closes without choosing: the control and the document keep the shell.
      await expect(accent).toHaveText(accentLabel(shell.accent));
      await expect(page.locator('html')).toHaveAttribute('data-color', shell.accent);

      const language = page.locator('mat-select[formControlName="language"]');
      await language.click();
      await expect(options).toHaveCount(2);
      await expect(page.getByRole('option', { name: 'English', exact: true })).toBeVisible();
      await expect(page.getByRole('option', { name: 'Deutsch', exact: true })).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(options).toHaveCount(0);
      await expect(language).toHaveText('English');

      await expectDensity(page, 'settings dropdowns (' + shellName(shell) + ')');
      await page.context().close();
    }
  });

  test('saves settings and keeps them across a reload', async ({ browser }, info) => {
    for (const shell of SHELLS) {
      const page = await openShell(browser, info, shell, '/settings');
      const accent = otherAccent(shell);
      const theme = shell.theme === 'light' ? 'dark' : 'light';

      await page.locator('mat-select[formControlName="color"]').click();
      await page.getByRole('option', { name: accentLabel(accent), exact: true }).click();
      // One click on the toggle flips the mode; the shell is the starting point.
      await page.locator('mat-slide-toggle[formControlName="themeMode"]').click();
      await page.locator('select[formControlName="timezone"]').selectOption('UTC');
      await page.locator('input[formControlName="calendarName"]').fill('Matrix');
      await attachShot(page, info, 'save-form-' + shellName(shell));

      await page.getByRole('button', { name: 'Save and exit' }).click();
      await page.waitForURL(url => !url.pathname.startsWith('/settings'));
      await expect(page.locator('rac-creator')).toBeVisible();

      // Saving applies the new shell immediately, not only after a reload.
      await expect(page.locator('html')).toHaveAttribute('data-color', accent);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

      await page.reload();
      await expect(page.locator('rac-creator')).toBeVisible();
      await expect(page.locator('html')).toHaveAttribute('data-color', accent);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

      const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('settings') ?? '{}'));
      expect(stored).toMatchObject({ color: accent, themeMode: theme, timeZone: 'UTC', calendarName: 'Matrix' });

      // And the form shows what the blob holds, not the seed.
      await page.goto('/settings');
      await expect(page.locator('mat-select[formControlName="color"]')).toHaveText(accentLabel(accent));
      await expect(page.locator('select[formControlName="timezone"]')).toHaveValue('UTC');
      await expect(page.locator('input[formControlName="calendarName"]')).toHaveValue('Matrix');
      await expect(page.locator('mat-slide-toggle[formControlName="themeMode"] button'))
        .toHaveAttribute('aria-checked', theme === 'dark' ? 'true' : 'false');
      await expectDensity(page, 'saved settings (' + shellName(shell) + ')');
      await page.context().close();
    }
  });

  test('discards an unsaved draft on Back', async ({ browser }, info) => {
    for (const shell of SHELLS) {
      const page = await openShell(browser, info, shell, '/settings');
      const before = await page.evaluate(() => localStorage.getItem('settings'));

      await page.locator('mat-select[formControlName="color"]').click();
      await page.getByRole('option', { name: accentLabel(otherAccent(shell)), exact: true }).click();
      await page.locator('input[formControlName="calendarName"]').fill('Unsaved draft');
      await page.getByRole('button', { name: 'Back' }).click();

      await page.waitForURL(url => !url.pathname.startsWith('/settings'));
      await expect(page.locator('rac-creator')).toBeVisible();

      // Back writes nothing: the blob is byte-identical and the theme unchanged.
      const after = await page.evaluate(() => localStorage.getItem('settings'));
      expect(after).toBe(before);
      await expect(page.locator('html')).toHaveAttribute('data-color', shell.accent);
      await expect(page.locator('html')).toHaveAttribute('data-theme', shell.theme);

      await page.goto('/settings');
      await expect(page.locator('mat-select[formControlName="color"]')).toHaveText(accentLabel(shell.accent));
      await expect(page.locator('input[formControlName="calendarName"]')).toHaveValue('Duely');
      await expectDensity(page, 'discarded draft (' + shellName(shell) + ')');
      await attachShot(page, info, 'discarded-' + shellName(shell));
      await page.context().close();
    }
  });

  test('downloads a real calendar file from the compact window', async ({ browser }, info) => {
    for (const shell of SHELLS) {
      const page = await openShell(browser, info, shell, '/');
      await fillWindow(page, 'KL36 compact window');
      await expectDensity(page, 'filled form (' + shellName(shell) + ')');
      await attachShot(page, info, 'download-form-' + shellName(shell));

      const pending = page.waitForEvent('download', { timeout: 20_000 });
      await page.locator('#generate-ical-btn').click();
      const download = await pending;
      expect(download.suggestedFilename()).toBe('duely.ics');
      const file = info.outputPath('kl36-' + shellName(shell) + '.ics');
      await download.saveAs(file);

      const lines = (await readFile(file, 'utf8')).replace(/\r?\n[ \t]/g, '').split(/\r?\n/);
      expect(lines).toContain('BEGIN:VCALENDAR');
      expect(lines.filter(line => line === 'BEGIN:VEVENT')).toHaveLength(1);
      expect(lines).toContain('SUMMARY:KL36 compact window');
      expect(lines).toContain('END:VCALENDAR');
      await expect(page.locator('[data-identifier="validation-blocked"]')).toHaveCount(0);
      await expect(page.locator('[data-identifier="export-issues"]')).toHaveCount(0);
      await page.context().close();
    }
  });

  test('walks the creator with the keyboard and keeps focus in view', async ({ browser }, info) => {
    for (const shell of SHELLS) {
      const page = await openShell(browser, info, shell, '/');
      const toggle = page.getByRole('button', { name: 'Toggle appointment' }).first();
      await toggle.focus();
      await page.keyboard.press('Enter');
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');
      await page.keyboard.press('Enter');
      await expect(toggle).toHaveAttribute('aria-expanded', 'true');
      await expect(page.locator('rac-appointment-form')).toHaveCount(1);

      // Open the nested sections first: their native selects belong to the
      // tab order only while they are visible.
      const form = page.locator('rac-appointment-form').first();
      await form.getByRole('button', { name: 'Toggle recurrence' }).click();
      await form.locator('rac-advanced-settings button.section-toggle').click();
      await expect(form.locator('select[formControlName="frequency"]')).toBeVisible();

      // Walk the document's tab order to its end: every stop is a real control
      // inside the 600 px window. The browser scrolls a focused control into
      // view; if it could not, the control would sit outside the window and
      // fail here. Focus leaving the document is the normal end of the walk,
      // not a failure, so it stops rather than asserting an endless loop.
      await page.locator('input[formControlName="summary"]').focus();
      const visited: string[] = [];
      for (let step = 0; step < 40; step += 1) {
        await page.keyboard.press('Tab');
        const stop = await page.evaluate(() => {
          const active = document.activeElement as HTMLElement | null;
          if (active === null || active === document.body) return null;
          const rect = active.getBoundingClientRect();
          return {
            tag: active.tagName.toLowerCase(),
            name: (active.getAttribute('aria-label') ?? active.getAttribute('formcontrolname') ?? '').slice(0, 40),
            top: rect.top,
            bottom: rect.bottom,
            width: rect.width,
            height: rect.height,
            window: window.innerHeight
          };
        });
        if (stop === null) break;
        expect(stop.width, 'Tab ' + (step + 1) + ' has no width').toBeGreaterThan(0);
        expect(stop.top, 'Tab ' + (step + 1) + ' is above the window').toBeGreaterThanOrEqual(-1);
        expect(stop.bottom, 'Tab ' + (step + 1) + ' is below the ' + stop.window + ' px window')
          .toBeLessThanOrEqual(stop.window + 1);
        visited.push(stop.tag + (stop.name === '' ? '' : '[' + stop.name + ']'));
      }
      // The walk covered the creator's controls, not two stops before it ended.
      expect(visited.length).toBeGreaterThanOrEqual(10);
      // Both control families were reached without a mouse.
      expect(visited.some(entry => entry.startsWith('input'))).toBe(true);
      expect(visited.some(entry => entry.startsWith('select'))).toBe(true);

      await expectDensity(page, 'keyboard pass (' + shellName(shell) + ')');
      await attachShot(page, info, 'keyboard-' + shellName(shell));
      await page.context().close();
    }
  });
});
