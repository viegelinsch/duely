import { test, expect, type Locator, type Page, type TestInfo } from '@playwright/test';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

async function creator(page: Page, language = 'en'): Promise<void> {
  await page.evaluate(lang => localStorage.setItem('settings', JSON.stringify({language: lang, timeZone: 'floating'})), language);
  await page.goto('/');
  await expect(page.locator('rac-creator')).toBeVisible();
}

async function fillAppointment(page: Page, summary: string): Promise<void> {
  await page.locator('input[formControlName="summary"]').fill(summary);
  const picker = page.locator('[formGroupName="start"] ui5-datetime-picker');
  const german = await picker.evaluate(element =>
    (element as HTMLElement & { displayFormat: string }).displayFormat.startsWith('dd.MM.yyyy'));
  const start = picker.locator('input');
  await start.fill(german ? '05.04.2032, 09:00:00' : '04/05/2032, 09:00:00 AM');
  await start.press('Tab');
  await expect(start).toHaveValue(german ? '05.04.2032, 09:00:00' : '04/05/2032, 09:00:00 AM');
  const endHost = page.locator('[formGroupName="end"] ui5-datetime-picker');
  const end = endHost.locator('input');
  await end.fill(german ? '05.04.2032, 10:00:00' : '04/05/2032, 10:00:00 AM');
  await end.press('Tab');
}

async function downloadICS(page: Page, info: TestInfo, name = 'calendar'): Promise<string[]> {
  const pending = page.waitForEvent('download', {timeout: 10000});
  await page.locator('#generate-ical-btn').click();
  const download = await pending;
  expect(download.suggestedFilename()).toMatch(/\.ics$/);
  const file = info.outputPath(`${name}.ics`);
  await download.saveAs(file);
  await info.attach(`${name}.ics`, {path: file, contentType: 'text/calendar'});
  // KL31: the download boundary hands the exported text over unchanged, and a
  // BOM would put three bytes in front of BEGIN:VCALENDAR for every parser.
  const bytes = await readFile(file);
  expect(bytes.subarray(0, 3).toString('hex')).not.toBe('efbbbf');
  const lines = bytes.toString('utf8').replace(/\r?\n[ \t]/g, '').split(/\r?\n/);
  expect(lines).toContain('BEGIN:VCALENDAR');
  // KL23: the bundled export path carries Duely's own identity, never the
  // library default that a blank Product ID would produce.
  expect(lines).toContain('PRODID:-//Duely//EN');
  expect(lines).toContain('NAME:Duely');
  expect(lines).toContain('URL:https://duely.example.org');
  expect(lines.filter(line => line === 'BEGIN:VEVENT')).toHaveLength(1);
  expect(lines).toContain('END:VCALENDAR');
  return lines;
}

async function floatingEvent(page: Page): Promise<void> {
  await page.locator('rac-advanced-settings button.section-toggle').click();
  const timezone = page.locator('rac-advanced-settings select[formControlName="timezone"]');
  await timezone.selectOption('floating');
  await expect(timezone).toHaveValue('floating');
}

async function daily(page: Page): Promise<void> {
  await page.locator('[data-identifier="expand-recurring"]').click();
  const frequency = page.locator('select[formControlName="frequency"]');
  await expect(frequency).toBeVisible();
  await frequency.selectOption('DAILY');
  await expect(frequency).toHaveValue('DAILY');
  await page.locator('mat-radio-button[value="COUNT"] input').check();
  await page.locator('input[formControlName="count"]').fill('3');
}

function recurrence(lines: string[]): Record<string, string> {
  const rules = lines.filter(line => line.startsWith('RRULE:'));
  expect(rules).toHaveLength(1);
  return Object.fromEntries(rules[0].slice(6).split(';').map(part => part.split('=')));
}

async function selectPickerDay(page: Page, picker: Locator, language: string, day: number, timed = false): Promise<void> {
  await picker.evaluate(element => {
    element.addEventListener('open', () => element.setAttribute('data-e2e-popup', 'open'));
    element.addEventListener('close', () => element.setAttribute('data-e2e-popup', 'closed'));
  });
  const mobile = await page.evaluate(() => /iPhone/.test(navigator.userAgent));
  if (mobile) await picker.getByRole('button', {name: language === 'de' ? 'Auswahl öffnen' : 'Open Picker', exact: true}).click();
  else await picker.locator('input').press('F4');
  await expect(picker).toHaveAttribute('data-e2e-popup', 'open');
  await page.getByRole('gridcell', {name: language === 'de' ? `${day}. April 2032` : `April ${day}, 2032`, exact: true}).click();
  if (timed) {
    const hours = page.getByRole('spinbutton', {name: language === 'de' ? 'Stunden' : 'Hours', exact: true});
    await hours.click();
    await hours.press('ArrowUp');
    await page.getByRole('button', {name: 'OK', exact: true}).click();
  }
  await expect(picker).toHaveAttribute('data-e2e-popup', 'closed');
}

for (const language of ['en', 'de'] as const) for (const theme of ['light', 'dark'] as const) {
  for (const mobile of [false, true]) {
    test(`complete UI5: ${language} ${theme} ${mobile ? 'phone' : 'desktop'} all modes`, async ({browser}, info) => {
      test.setTimeout(90_000);
      const baseURL = info.project.use.baseURL!;
      const context = await browser.newContext({baseURL,
        viewport: {width: mobile ? 375 : 1440, height: mobile ? 812 : 1000},
        isMobile: mobile, hasTouch: mobile,
        ...(mobile ? {userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'} : {})});
      const page = await context.newPage();
      const errors: string[] = [], external: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('request', request => { if (new URL(request.url()).origin !== new URL(baseURL).origin) external.push(request.url()); });
      try {
        await page.goto('/');
        await page.evaluate(settings => localStorage.setItem('settings', JSON.stringify(settings)), {language, themeMode: theme, timeZone: 'Europe/Berlin'});
        await page.goto('/');
        await fillAppointment(page, 'All UI5 modes');
        const end = page.locator('[formGroupName="end"] ui5-datetime-picker');
        await selectPickerDay(page, end, language, 6, true);
        await expect(end.locator('input')).toHaveValue(language === 'de' ? '06.04.2032, 11:00:00' : '04/06/2032, 11:00:00 AM');
        await expect(page.locator('[formGroupName="start"] ui5-datetime-picker input')).toHaveValue(language === 'de' ? '05.04.2032, 09:00:00' : '04/05/2032, 09:00:00 AM');
        await end.locator('input').click();
        await end.locator('input').fill('invalid');
        await end.locator('input').press('Tab');
        await expect(page.locator('[formGroupName="end"] [role="alert"]')).toBeVisible();
        // KL32: a refused Save reports inline and stays in the page, instead of a dialog.
        await page.locator('#generate-ical-btn').click();
        const blockedCard = page.locator('[data-identifier="validation-blocked"]');
        await expect(blockedCard).toBeVisible();
        await expect(blockedCard).toContainText(language === 'de' ? 'fehlerhaft' : 'invalid');
        // The refused draft never reached the model, so there is no held write to flush (KL51).
        await end.locator('input').fill(language === 'de' ? '05.04.2032, 10:00:00' : '04/05/2032, 10:00:00 AM');
        await end.locator('input').press('Tab');
        await daily(page);
        await page.locator('mat-radio-button[value="UNTIL"] input').check();
        const until = page.locator('rac-ui5-date-picker[formControlName="untilDate"] ui5-date-picker');
        await until.locator('input').fill(language === 'de' ? '07.04.2032' : '04/07/2032');
        await until.locator('input').press('Tab');
        await selectPickerDay(page, until, language, 7);
        await page.locator('[data-identifier="add-exclusion-button"]').click();
        await page.locator('[formArrayName="exclusions"] select[formControlName="type"]').selectOption('date');
        const exclusion = page.locator('[formArrayName="exclusions"] ui5-date-picker');
        await exclusion.locator('input').fill(language === 'de' ? '06.04.2032' : '04/06/2032');
        await exclusion.locator('input').press('Tab');
        await selectPickerDay(page, exclusion, language, 6);
        const timed = await downloadICS(page, info);
        expect(timed).toContain('DTEND;TZID=Europe/Berlin:20320405T100000');
        expect(recurrence(timed).UNTIL).toBe('20320407T215959Z');
        expect(timed.filter(line => line.startsWith('EXDATE')).join(',')).toContain('20320406T090000');
        await page.locator('input[formControlName="allDay"]').check();
        const startDay = page.locator('[formGroupName="start"] ui5-date-picker');
        const endDay = page.locator('[formGroupName="end"] ui5-date-picker');
        await expect(page.locator('ui5-datetime-picker')).toHaveCount(0);
        await selectPickerDay(page, startDay, language, 6);
        await selectPickerDay(page, endDay, language, 7);
        await page.screenshot({path: info.outputPath('all-pickers.png'), fullPage: true, animations: 'disabled'});
        const allDay = await downloadICS(page, info);
        expect(allDay).toContain('DTSTART;VALUE=DATE:20320406');
        expect(allDay).toContain('DTEND;VALUE=DATE:20320408');
        expect(recurrence(allDay).UNTIL).toBe('20320407');
        expect(allDay.filter(line => line.startsWith('EXDATE')).join(',')).toContain('20320406');
        await page.locator('input[formControlName="allDay"]').uncheck();
        await expect(end.locator('input')).toHaveValue(language === 'de' ? '08.04.2032, 10:00:00' : '04/08/2032, 10:00:00 AM');
        for (const picker of await page.locator('rac-ui5-date-picker').all()) {
          const bounds = await picker.boundingBox();
          expect(bounds).not.toBeNull();
          expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(mobile ? 375 : 1440);
        }
        expect(errors).toEqual([]);
        expect(external).toEqual([]);
      } finally { await context.close(); }
    });
  }
}

for (const hostZone of ['UTC', 'Europe/Berlin', 'America/New_York']) {
  for (const language of ['en', 'de'] as const) {
    test(`UI5 wall clocks: ${hostZone} ${language} DST gaps and date-only values`, async ({browser}, info) => {
      const baseURL = info.project.use.baseURL!;
      const context = await browser.newContext({baseURL, timezoneId: hostZone});
      const page = await context.newPage();
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      const text = (month: number, day: number, hour: number, minute: number, second: number): string => {
        const pad = (value: number): string => String(value).padStart(2, '0');
        return language === 'de'
          ? `${pad(day)}.${pad(month)}.2032, ${pad(hour)}:${pad(minute)}:${pad(second)}`
          : `${pad(month)}/${pad(day)}/2032, ${pad(hour)}:${pad(minute)}:${pad(second)} AM`;
      };
      try {
        await page.goto('/');
        await creator(page, language);
        await page.locator('input[formControlName="summary"]').fill('Wall clock guard');
        await floatingEvent(page);
        const startHost = page.locator('[formGroupName="start"] ui5-datetime-picker');
        const endHost = page.locator('[formGroupName="end"] ui5-datetime-picker');
        const start = startHost.locator('input');
        const end = endHost.locator('input');
        // Both spring gaps and the repeated fall hour remain wall-clock digits.
        for (const [month, day, hour] of [[3, 14, 2], [3, 28, 2], [11, 7, 1]]) {
          await start.fill(text(month, day, hour, 30, 15));
          await start.press('Tab');
          await end.fill(text(month, day, hour, 45, 45));
          await end.press('Tab');
          await expect(start).toHaveValue(text(month, day, hour, 30, 15));
          await expect(end).toHaveValue(text(month, day, hour, 45, 45));
          const lines = await downloadICS(page, info);
          const dayText = `2032${String(month).padStart(2, '0')}${String(day).padStart(2, '0')}`;
          expect(lines).toContain(`DTSTART:${dayText}T0${hour}3015`);
          expect(lines).toContain(`DTEND:${dayText}T0${hour}4545`);
        }
        await start.fill(text(3, 27, 2, 30, 15));
        await start.press('Tab');
        await end.fill(text(3, 27, 2, 45, 45));
        await end.press('Tab');
        for (const field of ['start', 'end']) {
          const picker = page.locator(`[formGroupName="${field}"] ui5-datetime-picker`);
          await picker.locator('input').press('F4');
          await expect(page.locator('ui5-calendar:visible')).toBeVisible();
          // Sunday labels include a localized non-working-day annotation.
          await page.getByRole('gridcell', {name: new RegExp(language === 'de'
            ? '^28\\. März 2032(?: |$)' : '^March 28, 2032(?: |$)')}).click();
          await page.getByRole('button', {name: 'OK', exact: true}).click();
          await expect(page.locator('ui5-calendar:visible')).toHaveCount(0);
        }
        await expect(start).toHaveValue(text(3, 28, 2, 30, 15));
        await expect(end).toHaveValue(text(3, 28, 2, 45, 45));
        const popupLines = await downloadICS(page, info);
        expect(popupLines).toContain('DTSTART:20320328T023015');
        expect(popupLines).toContain('DTEND:20320328T024545');
        await page.locator('input[formControlName="allDay"]').check();
        await expect(page.locator('[formGroupName="start"] ui5-date-picker input')).toHaveValue(language === 'de' ? '28.03.2032' : '03/28/2032');
        await expect(page.locator('[formGroupName="end"] ui5-date-picker input')).toHaveValue(language === 'de' ? '28.03.2032' : '03/28/2032');
        const allDay = await downloadICS(page, info);
        expect(allDay).toContain('DTSTART;VALUE=DATE:20320328');
        expect(allDay).toContain('DTEND;VALUE=DATE:20320329');
        expect(errors).toEqual([]);
      } finally { await context.close(); }
    });
  }
}

async function selectMaterialByKeyboard(page: Page, control: string, key: string, reduced: boolean): Promise<void> {
  const select = page.locator(`mat-select[formControlName="${control}"]`);
  await select.focus();
  await select.press('Enter');
  await expect(select).toHaveAttribute('aria-expanded', 'true');
  const panel = page.getByRole('listbox');
  await expect(panel).toBeVisible();
  const duration = await panel.evaluate(element => getComputedStyle(element).animationDuration);
  if (reduced) expect(duration.split(',').every(value => parseFloat(value) === 0)).toBe(true);
  else expect(duration.split(',').some(value => parseFloat(value) > 0)).toBe(true);
  if (key === 'Home' || key === 'End') await select.press(key);
  else {
    const labels = await panel.getByRole('option').allTextContents();
    const index = labels.findIndex(label => label.trim() === key);
    expect(index).toBeGreaterThanOrEqual(0);
    await select.press('Home');
    for (let step = 0; step < index; step++) await select.press('ArrowDown');
  }
  await select.press('Enter');
  await expect(select).toHaveAttribute('aria-expanded', 'false');
  await expect(panel).toHaveCount(0);
  await expect(select).toBeFocused();
}

for (const language of ['en', 'de'] as const) for (const reduced of [false, true]) {
  for (const mobile of [false, true]) {
    test(`KL20 native animation contract: ${language} ${reduced ? 'reduce' : 'normal'} ${mobile ? 'phone' : 'desktop'}`, async ({browser}, info) => {
      const context = await browser.newContext({baseURL: info.project.use.baseURL!,
        reducedMotion: reduced ? 'reduce' : 'no-preference',
        viewport: {width: mobile ? 375 : 1440, height: mobile ? 812 : 1000},
        isMobile: mobile, hasTouch: mobile,
        ...(mobile ? {userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'} : {})});
      const theme = language === 'en' ? 'light' : 'dark';
      await context.addInitScript(settings => {
        if (localStorage.getItem('settings') === null) localStorage.setItem('settings', JSON.stringify(settings));
      }, {language, themeMode: theme, color: 'blue', debug: 'DEACTIVATED', timeZone: 'floating'});
      const page = await context.newPage();
      const errors: string[] = [], external: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('request', request => { if (new URL(request.url()).origin !== new URL(info.project.use.baseURL!).origin) external.push(request.url()); });
      try {
        await page.goto('/settings');
        await expect(page.locator('rac-settings')).toBeVisible();
        expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(reduced);
        await selectMaterialByKeyboard(page, 'color', 'End', reduced);
        await selectMaterialByKeyboard(page, 'language', language === 'en' ? 'English' : 'Deutsch', reduced);
        await selectMaterialByKeyboard(page, 'debug', 'Home', reduced);
        const toggle = page.getByRole('switch');
        await toggle.focus();
        await toggle.press('Space');
        await expect(toggle).toHaveAttribute('aria-checked', theme === 'light' ? 'true' : 'false');
        await toggle.press('Space');
        await expect(toggle).toHaveAttribute('aria-checked', theme === 'dark' ? 'true' : 'false');
        await page.screenshot({path: info.outputPath('settings-controls.png'), fullPage: true});
        await page.locator('button[type="submit"]').focus();
        await page.locator('button[type="submit"]').press('Enter');
        await expect(page.locator('rac-creator')).toBeVisible();
        expect(await page.evaluate(() => {
          const settings = JSON.parse(localStorage.getItem('settings')!) as Record<string, string>;
          return {language:settings['language'], color:settings['color'], debug:settings['debug'], themeMode:settings['themeMode']};
        })).toEqual({language, color:'darkblue', debug:'ACTIVATED', themeMode:theme});
        await page.goto('/settings');
        await expect(page.locator('mat-select[formControlName="color"]')).toContainText(language === 'en' ? 'Dark blue' : 'Dunkelblau');
        await expect(page.getByRole('switch')).toHaveAttribute('aria-checked', theme === 'dark' ? 'true' : 'false');
        await page.goto('/');
        await fillAppointment(page, 'Native animation guard');
        const start = page.locator('[formGroupName="start"] ui5-datetime-picker');
        await selectPickerDay(page, start, language, 5, true);
        await expect(start.locator('input')).toHaveValue(language === 'de' ? '05.04.2032, 10:00:00' : '04/05/2032, 10:00:00 AM');
        await page.locator('[data-identifier="expand-recurring"]').click();
        await page.locator('select[formControlName="frequency"]').selectOption('WEEKLY');
        const mondayHost = page.locator('mat-checkbox[formControlName="monday"]');
        if (reduced) await expect(mondayHost).toHaveClass(/_mat-animation-noopable/);
        else await expect(mondayHost).not.toHaveClass(/_mat-animation-noopable/);
        const monday = mondayHost.locator('input');
        const initiallyChecked = await monday.isChecked();
        await monday.focus();
        await monday.press('Space');
        await expect(monday).toBeChecked({checked:!initiallyChecked});
        if (!(await monday.isChecked())) await monday.press('Space');
        for (const day of ['tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']) {
          const checkbox = page.locator(`mat-checkbox[formControlName="${day}"] input`);
          if (await checkbox.isChecked()) { await checkbox.focus(); await checkbox.press('Space'); }
          await expect(checkbox).not.toBeChecked();
        }
        const count = page.locator('mat-radio-button[value="COUNT"] input');
        await count.focus();
        await count.press('Space');
        await expect(count).toBeChecked();
        await page.locator('input[formControlName="count"]').fill('3');
        const timed = await downloadICS(page, info);
        expect(timed).toContain('DTSTART;TZID=Europe/Berlin:20320405T100000');
        expect(recurrence(timed)).toMatchObject({FREQ:'WEEKLY', COUNT:'3', BYDAY:'MO'});
        const allDay = page.locator('input[formControlName="allDay"]');
        await allDay.focus();
        await allDay.press('Space');
        await expect(allDay).toBeChecked();
        await selectPickerDay(page, page.locator('[formGroupName="end"] ui5-date-picker'), language, 5);
        const dateOnly = await downloadICS(page, info);
        expect(dateOnly).toContain('DTSTART;VALUE=DATE:20320405');
        expect(dateOnly).toContain('DTEND;VALUE=DATE:20320406');
        expect(recurrence(dateOnly)).toMatchObject({FREQ:'WEEKLY', COUNT:'3', BYDAY:'MO'});
        expect(errors).toEqual([]);
        expect(external).toEqual([]);
      } finally { await context.close(); }
    });
  }
}

test.describe('Duely Application', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to home page and clear localStorage before each test
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await page.reload();
  });

  /**
   * Tests whether the user is redirected to the settings
   * if no settings data is present
   */
  test('should redirect to the settings page', async ({ page }) => {
    const componentTag = await page.locator('rac-settings').first();
    await expect(componentTag).toBeVisible();
  });

  /**
   * Tests whether the user stays on the home page
   * if settings data could be retrieved
   */
  test('should stay on the creator when settings are set', async ({ page }) => {
    // Set settings in localStorage
    await page.evaluate(() => {
      localStorage.setItem('settings', '{}');
    });
    
    await page.goto('/');
    
    const componentTag = await page.locator('rac-creator').first();
    await expect(componentTag).toBeVisible();
  });

  /**
   * Tests whether an ICS file is generated and downloaded for a
   * non-recurring appointment (the default path).
   */
  test('should generate an ICS file with fixed floating event semantics', async ({ page }, info) => {
    await creator(page);
    await fillAppointment(page, 'ICS Download Test');
    await floatingEvent(page);
    const lines = await downloadICS(page, info);
    expect(lines).toContain('SUMMARY:ICS Download Test');
    expect(lines).toContain('DTSTART:20320405T090000');
    expect(lines).toContain('DTEND:20320405T100000');
    expect(lines.filter(line => line.startsWith('RRULE:'))).toEqual([]);
    expect(lines.filter(line => line.startsWith('EXDATE'))).toEqual([]);
  });

  /**
   * Test creating an appointment with basic information
   */
  test('should create an appointment with summary', async ({ page }) => {
    // Ensure settings exist so the guard lets us reach the creator page
    await page.evaluate(() => localStorage.setItem('settings', '{}'));
    await page.goto('/');

    // Fill in appointment summary
    const summaryInput = page.locator('input[formControlName="summary"]');
    await summaryInput.fill('Test Appointment');

    // Verify input was filled
    await expect(summaryInput).toHaveValue('Test Appointment');
  });

  /**
   * Test navigation between pages
   */
  test('should navigate to about page', async ({ page }) => {
    // Click on About link/button (adjust selector based on actual markup)
    await page.click('a[href="/about"], button:has-text("About"), .nav-link:has-text("About")');
    
    // Wait for navigation
    await page.waitForURL(/\/about/);
    
    // Verify we're on the about page
    const aboutComponent = page.locator('rac-about');
    await expect(aboutComponent).toBeVisible();
  });

  /**
   * Test timezone settings functionality
   */
  test('should persist the real timezone control and export named wall-time values', async ({ page }, info) => {
    const timezone = page.locator('select[formControlName="timezone"]');
    await expect(timezone).toBeVisible();
    await timezone.selectOption('Europe/Berlin');
    await expect(timezone).toHaveValue('Europe/Berlin');
    await page.locator('button[type="submit"]').click();
    await expect(page.locator('rac-creator')).toBeVisible();
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('settings')!).timeZone)).toBe('Europe/Berlin');
    await page.goto('/settings');
    await page.reload();
    await expect(timezone).toHaveValue('Europe/Berlin');
    await page.locator('button[type="submit"]').click();
    await fillAppointment(page, 'Timezone guard');
    const lines = await downloadICS(page, info);
    expect(lines).toContain('X-WR-TIMEZONE:Europe/Berlin');
    // The real AdvancedSettings form applies the persisted zone to new appointments.
    expect(lines).toContain('DTSTART;TZID=Europe/Berlin:20320405T090000');
    expect(lines).toContain('DTEND;TZID=Europe/Berlin:20320405T100000');
    expect(lines).toContain('SUMMARY:Timezone guard');
  });

  /**
   * Test recurring appointment settings
   */
  test('intended guard: exports bounded daily recurrence without malformed empty EXDATE', async ({ page }, info) => {
    await creator(page);
    await fillAppointment(page, 'Recurring Test');
    await floatingEvent(page);
    await daily(page);
    const lines = await downloadICS(page, info);
    expect(lines).toContain('SUMMARY:Recurring Test');
    expect(lines).toContain('DTSTART:20320405T090000');
    expect(lines).toContain('DTEND:20320405T100000');
    const rule = recurrence(lines);
    expect(rule.FREQ).toBe('DAILY');
    expect(rule.COUNT).toBe('3');
    expect(rule.UNTIL).toBeUndefined();
    expect(lines.filter(line => line.startsWith('EXDATE'))).toEqual([]);
  });

  /**
   * Test collision detection
   */
  for (const language of ['en', 'de'] as const) {
    test(`intended guard: real explicit exclusion, collision reason and EXDATE in ${language}`, async ({ page }, info) => {
      await creator(page, language);
      await fillAppointment(page, 'Exclusion guard');
      await floatingEvent(page);
      await daily(page);
      await page.locator('[data-identifier="add-exclusion-button"]').click();
      await page.locator('select[formControlName="type"]').selectOption('date');
      const exclusion = page.locator('[formArrayName="exclusions"] ui5-date-picker input');
      await expect(exclusion).toBeVisible();
      await exclusion.fill(language === 'de' ? '06.04.2032' : '04/06/2032');
      await exclusion.press('Tab');
      await page.screenshot({path: info.outputPath(`exclusion-${language}.png`), fullPage: true});
      const lines = await downloadICS(page, info);
      expect(recurrence(lines).COUNT).toBe('3');
      expect(lines.filter(line => line.startsWith('EXDATE')).join(',')).toContain('20320406T090000');
      const rows = page.locator('.duely-table tbody tr');
      await expect(rows).toHaveCount(1);
      await expect(rows.locator('td').nth(0)).toHaveText('Apr 06 2032');
      await expect(rows.locator('td').nth(1)).toHaveText(language === 'en' ? 'excluded by user' : 'vom Benutzer ausgeschlossen');
    });

    test(`renders Settings metadata and UI5 calendar date labels in ${language}`, async ({ page }, info) => {
      await creator(page, language);
      await page.goto('/settings');
      const labels = language === 'en' ? ['Calendar name', 'Product ID', 'Calendar URL'] : ['Kalendername', 'Produkt-ID', 'Kalender-URL'];
      for (const [i, control] of ['calendarName', 'calendarProdId', 'calendarUrl'].entries()) {
        await expect(page.locator(`input[formControlName="${control}"]`).locator('..').locator('..').locator('mat-label')).toHaveText(labels[i]);
      }
      await page.screenshot({path: info.outputPath(`settings-${language}.png`), fullPage: true});
      await page.goto('/');
      await fillAppointment(page, 'Locale guard');
      const endField = page.locator('[formGroupName="end"] ui5-datetime-picker');
      await expect(endField.locator('input')).toHaveAccessibleName(language === 'en' ? 'To: Select date and time' : 'Bis: Datum und Uhrzeit auswählen');
      await endField.locator('input').press('F4');
      await expect(page.locator('ui5-calendar:visible')).toBeVisible();
      await page.screenshot({path: info.outputPath(`datepicker-${language}.png`)});
      await expect(page.getByRole('gridcell', {name: language === 'en' ? 'April 5, 2032' : '5. April 2032', exact: true})).toBeVisible();
    });
  }

  for (const language of ['en', 'de'] as const) {
    for (const theme of ['light', 'dark'] as const) {
      test(`UI5 pickers: ${language} ${theme} calendar, validation and export`, async ({ page }, info) => {
        const errors: string[] = [];
        const requests: string[] = [];
        page.on('pageerror', error => errors.push(error.message));
        page.on('request', request => requests.push(request.url()));
        await page.evaluate(settings => localStorage.setItem('settings', JSON.stringify(settings)),
          { language, themeMode: theme, color: 'blue', timeZone: 'floating' });
        await page.goto('/');
        await fillAppointment(page, 'UI5 prototype');
        const picker = page.locator('[formGroupName="start"] ui5-datetime-picker');
        const input = picker.locator('input');
        // UI5 restores focus after popup animations. Wait for its public events
        // so a still-running transition cannot overwrite the next interaction.
        await picker.evaluate(element => {
          element.addEventListener('open', () => element.setAttribute('data-e2e-popup', 'open'));
          element.addEventListener('close', () => element.setAttribute('data-e2e-popup', 'closed'));
        });
        await expect(input).toHaveValue(language === 'de' ? '05.04.2032, 09:00:00' : '04/05/2032, 09:00:00 AM');
        await expect(input).toHaveAccessibleName(language === 'de' ? 'Ab: Datum und Uhrzeit auswählen' : 'From: Select date and time');

        // Test the actual theme variables, not just the surrounding page's color.
        const background = await picker.evaluate(element => {
          const probe = document.createElement('span');
          probe.style.backgroundColor = getComputedStyle(element).getPropertyValue('--sapField_Background');
          document.body.appendChild(probe);
          const color = getComputedStyle(probe).backgroundColor;
          probe.remove();
          return color;
        });
        const channels = background.match(/\d+/g)?.map(Number) ?? [];
        expect(channels.length).toBeGreaterThanOrEqual(3);
        const brightness = channels.slice(0, 3).reduce((sum, value) => sum + value, 0) / 3;
        if (theme === 'dark') expect(brightness).toBeLessThan(100);
        else expect(brightness).toBeGreaterThan(200);

        await input.press('F4');
        await expect(picker).toHaveAttribute('data-e2e-popup', 'open');
        const calendar = page.locator('ui5-calendar:visible');
        await expect(calendar).toBeVisible();
        await page.screenshot({ path: info.outputPath(`ui5-${language}-${theme}.png`) });
        await page.getByRole('gridcell', { name: language === 'de' ? '6. April 2032' : 'April 6, 2032', exact: true }).click();
        const hours = page.getByRole('spinbutton', { name: language === 'de' ? 'Stunden' : 'Hours', exact: true });
        await expect(hours).toBeVisible();
        await hours.click();
        await hours.press('ArrowUp');
        await page.screenshot({ path: info.outputPath(`ui5-time-${language}-${theme}.png`) });
        await page.getByRole('button', { name: 'OK', exact: true }).click();
        await expect(picker).toHaveAttribute('data-e2e-popup', 'closed');
        await expect(input).toHaveValue(language === 'de' ? '06.04.2032, 10:00:00' : '04/06/2032, 10:00:00 AM');
        await expect(page.locator('[formGroupName="end"] ui5-datetime-picker input')).toHaveValue(language === 'de' ? '06.04.2032, 11:00:00' : '04/06/2032, 11:00:00 AM');
        await input.press('F4');
        await expect(picker).toHaveAttribute('data-e2e-popup', 'open');
        await expect(calendar).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(picker).toHaveAttribute('data-e2e-popup', 'closed');
        await expect(calendar).not.toBeVisible();

        // Real typing must invalidate export while preserving the last valid model.
        await input.click();
        await input.fill(language === 'de' ? '31.02.2032, 09:00:00' : '02/31/2032, 09:00:00 AM');
        await input.press('Tab');
        await expect(page.locator('rac-ui5-date-picker [role="alert"]')).toHaveText(
          language === 'de' ? 'Bitte ein gültiges Datum und eine gültige Uhrzeit eingeben.' : 'Enter a valid date and time.');
        // Invalid form input must stop the download at the inline blocker (KL32).
        await page.locator('#generate-ical-btn').click();
        const blockedCard = page.locator('[data-identifier="validation-blocked"]');
        await expect(blockedCard).toBeVisible();
        await expect(blockedCard).toContainText(language === 'de' ? 'fehlerhaft' : 'invalid');
        // The refused draft never reached the model, so there is no held write to flush (KL51).
        await input.fill(language === 'de' ? '07.04.2032, 09:00:00' : '04/07/2032, 09:00:00 AM');
        await input.press('Tab');
        await expect(page.locator('rac-ui5-date-picker [role="alert"]')).toHaveCount(0);
        await daily(page);
        const lines = await downloadICS(page, info);
        // New appointments retain the mandatory Europe/Berlin event zone.
        expect(lines).toContain('DTSTART;TZID=Europe/Berlin:20320407T090000');
        expect(lines).toContain('DTEND;TZID=Europe/Berlin:20320407T100000');
        expect(recurrence(lines).COUNT).toBe('3');
        expect(errors).toEqual([]);
        expect(requests.filter(url => new URL(url).origin !== new URL(page.url()).origin)).toEqual([]);
      });
    }
  }
});

/**
 * KL25: the document title is the brand plus the page name, in the active
 * language and with the approved en dash. These literals are the approved copy,
 * not a copy of the locale file: a wording change is a new decision, and that is
 * exactly what this guard is meant to force.
 */
const documentTitles = {
  en: {
    '/': 'Duely – iCal generator',
    '/settings': 'Duely – Settings',
    '/about': 'Duely – About',
    '/legal': 'Duely – Imprint',
    '/404': 'Duely – Not found'
  },
  de: {
    '/': 'Duely – iCal-Generator',
    '/settings': 'Duely – Einstellungen',
    '/about': 'Duely – Über',
    '/legal': 'Duely – Impressum',
    '/404': 'Duely – Nicht gefunden'
  }
} as const;

/**
 * Seeds only the language before the first navigation. `creator()` needs an app
 * origin to touch localStorage; the title cases start on about:blank, so they
 * use an init script instead and leave every other setting at its default.
 */
async function seedLanguage(page: Page, language: string): Promise<void> {
  await page.addInitScript(lang => {
    localStorage.setItem('settings', JSON.stringify({language: lang}));
  }, language);
}

test.describe('KL25 document titles', () => {
  for (const language of ['en', 'de'] as const) {
    test(`document title follows the route in ${language}`, async ({ page }) => {
      await seedLanguage(page, language);
      for (const [path, expected] of Object.entries(documentTitles[language])) {
        await page.goto(path);
        await expect(page).toHaveTitle(expected);
      }
    });
  }

  test('document title follows a language change without a reload', async ({ page }) => {
    await seedLanguage(page, 'en');
    await page.goto('/settings');
    await expect(page).toHaveTitle('Duely – Settings');
    await page.locator('mat-select[formControlName="language"]').click();
    await page.getByRole('option', { name: 'Deutsch', exact: true }).click();
    await page.getByRole('button', { name: 'Save and exit' }).click();
    await page.waitForURL(url => !url.pathname.startsWith('/settings'));
    await expect(page).toHaveTitle('Duely – iCal-Generator');
  });
});

/**
 * KL26: Settings is the only language control, and saving returns to the creator
 * without a reload. The creator's `AppointmentsService` is component-scoped, so
 * an unsaved appointment does not survive that navigation (pre-existing, outside
 * this task); the test therefore types the same wall clock in each language and
 * proves the export digits never move. The mounted-picker draft case is guarded
 * by the ui5-date-picker unit specs, because no product route switches a
 * language with pickers mounted.
 */
test.describe('KL26 language switch round trip', () => {
  test.beforeEach(async ({ page }) => {
    // `creator()` touches localStorage, so the app origin must exist first.
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
  });

  async function saveLanguage(page: Page, option: string, saveLabel: string): Promise<void> {
    await page.locator('[data-identifier="settings-link"]').click();
    await expect(page).toHaveURL(/\/settings$/);
    await page.locator('mat-select[formControlName="language"]').click();
    await page.getByRole('option', { name: option, exact: true }).click();
    await page.getByRole('button', { name: saveLabel }).click();
    await page.waitForURL(url => !url.pathname.startsWith('/settings'));
    await expect(page.locator('rac-creator')).toBeVisible();
  }

  /** The wall-clock lines a language change must never move. */
  function wallClock(lines: string[]): string[] {
    return lines.filter(line => /^(DTSTART|DTEND|SUMMARY)[:;]/.test(line));
  }

  test('keeps the same wall clock and export across EN to DE to EN', async ({ page }, info) => {
    await creator(page, 'en');
    await fillAppointment(page, 'Locale round trip');
    const start = page.locator('[formGroupName="start"] ui5-datetime-picker');
    await expect(start.locator('input')).toHaveValue('04/05/2032, 09:00:00 AM');
    const english = await downloadICS(page, info, 'locale-en');
    expect(english).toContain('DTSTART;TZID=Europe/Berlin:20320405T090000');

    // A window marker proves the switches below stay inside the single-page app.
    await page.evaluate(() => { (window as unknown as {kl26: string}).kl26 = 'alive'; });
    await saveLanguage(page, 'Deutsch', 'Save and exit');
    expect(await page.evaluate(() => (window as unknown as {kl26?: string}).kl26)).toBe('alive');
    expect(await start.evaluate(element => (element as HTMLElement & {valueFormat: string}).valueFormat))
      .toBe('dd.MM.yyyy, HH:mm:ss');
    await expect(start.locator('input')).toHaveValue(/^\d{2}\.\d{2}\.\d{4}, \d{2}:\d{2}:\d{2}$/);
    await fillAppointment(page, 'Locale round trip');
    await expect(start.locator('input')).toHaveValue('05.04.2032, 09:00:00');
    const german = await downloadICS(page, info, 'locale-de');
    expect(wallClock(german)).toEqual(wallClock(english));

    await saveLanguage(page, 'English', 'Speichern und zurück');
    expect(await page.evaluate(() => (window as unknown as {kl26?: string}).kl26)).toBe('alive');
    await fillAppointment(page, 'Locale round trip');
    await expect(start.locator('input')).toHaveValue('04/05/2032, 09:00:00 AM');
    const returned = await downloadICS(page, info, 'locale-en-again');
    expect(wallClock(returned)).toEqual(wallClock(english));
    await expect(page.locator('rac-ui5-date-picker [role="alert"]')).toHaveCount(0);
  });
});

/**
 * KL28: template accessibility, checked where a user meets it.
 *
 * The names and the expanded states are read back from the accessibility tree
 * Playwright itself computes (the same tree a screen reader consumes), and the
 * toggles are operated with the keyboard alone. No screen reader was driven: the
 * approved evidence is the automated tree plus keyboard operation.
 */
test.describe('KL28 accessible names and keyboard operation', () => {
  test.beforeEach(async ({ page }) => {
    // `creator()` touches localStorage, so the app origin must exist first.
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
  });

  test('the document language and the toolbar names follow the active language', async ({ page }) => {
    await creator(page, 'en');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('[data-identifier="home-link"]')).toHaveAccessibleName('Duely home');
    await expect(page.locator('[data-identifier="settings-link"]')).toHaveAccessibleName('Settings');

    await page.locator('[data-identifier="settings-link"]').click();
    await expect(page).toHaveURL(/\/settings$/);
    await page.locator('mat-select[formControlName="language"]').click();
    await page.getByRole('option', { name: 'Deutsch', exact: true }).click();
    await page.getByRole('button', { name: 'Save and exit' }).click();
    await page.waitForURL(url => !url.pathname.startsWith('/settings'));

    // The same single-page app, now claiming German to assistive technology.
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await expect(page.locator('[data-identifier="home-link"]')).toHaveAccessibleName('Duely Startseite');
    await expect(page.locator('[data-identifier="settings-link"]')).toHaveAccessibleName('Einstellungen');
  });

  test('icon-only controls are named and the section toggles report their state', async ({ page }, info) => {
    await creator(page, 'en');
    await page.locator('#add-appointment-btn').click();
    await expect(page.locator('rac-appointment-form')).toHaveCount(2);

    // The chevron owns the toggle; the row behind it is no longer clickable, so
    // Enter is the only way in and `aria-expanded` is the only way to know it.
    const toggles = page.getByRole('button', { name: 'Toggle appointment' });
    await expect(toggles).toHaveCount(2);
    const first = toggles.first();
    await expect(first).toHaveAttribute('aria-expanded', 'true');
    await first.focus();
    await page.keyboard.press('Enter');
    await expect(first).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('rac-appointment-form')).toHaveCount(1);
    await page.keyboard.press('Enter');
    await expect(first).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('rac-appointment-form')).toHaveCount(2);

    await expect(page.getByRole('button', { name: 'Remove appointment' })).toHaveCount(2);

    const recurrence = page.getByRole('button', { name: 'Toggle recurrence' }).first();
    await expect(recurrence).toHaveAttribute('aria-expanded', 'false');
    await recurrence.focus();
    await page.keyboard.press('Enter');
    await expect(recurrence).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('select[formControlName="frequency"]').first()).toBeVisible();

    await page.getByRole('button', { name: 'Add reminder' }).first().click();
    await expect(page.getByRole('button', { name: 'Remove reminder' }).first()).toBeVisible();

    // One snapshot of the whole rendered tree: every control below is listed by
    // the name a screen reader would announce, not by a selector.
    const tree = await page.locator('body').ariaSnapshot();
    await info.attach('kl28-aria-tree.yml', { body: tree, contentType: 'text/yaml' });
    for (const name of ['Duely home', 'Settings', 'Toggle appointment', 'Remove appointment',
      'Toggle recurrence', 'Add reminder', 'Remove reminder']) {
      expect(tree).toContain(`"${name}"`);
    }
    expect(tree).not.toContain('button ""');
  });
});

/**
 * KL29: removal only removes.
 *
 * The recorded finding (i.12.3) was that the remove button's click bubbled to
 * the card-header toggle and collapsed the survivor. KL28 removed the row
 * click; this case pins the approved successor rule on top of that: every
 * survivor keeps its own expansion and its own data, the export carries the
 * survivors only, and focus moves to the card that took the freed position.
 */
test.describe('KL29 removal of one appointment', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
  });

  /** Fills the summary and both clocks of one rendered card, not of the first one. */
  async function fillCard(page: Page, index: number, summary: string): Promise<void> {
    const card = page.locator('rac-appointment-form').nth(index);
    await card.locator('input[formControlName="summary"]').fill(summary);
    const picker = card.locator('[formGroupName="start"] ui5-datetime-picker');
    const german = await picker.evaluate(element =>
      (element as HTMLElement & {displayFormat: string}).displayFormat.startsWith('dd.MM.yyyy'));
    const start = picker.locator('input');
    await start.fill(german ? '05.04.2032, 09:00:00' : '04/05/2032, 09:00:00 AM');
    await start.press('Tab');
    await expect(start).toHaveValue(german ? '05.04.2032, 09:00:00' : '04/05/2032, 09:00:00 AM');
    const endHost = card.locator('[formGroupName="end"] ui5-datetime-picker');
    const end = endHost.locator('input');
    await end.fill(german ? '05.04.2032, 10:00:00' : '04/05/2032, 10:00:00 AM');
    await end.press('Tab');
  }

  test('the survivors keep their expansion, their data and the export', async ({ page }, info) => {
    await creator(page, 'en');
    await page.locator('#add-appointment-btn').click();
    await page.locator('#add-appointment-btn').click();
    await expect(page.locator('rac-appointment-form')).toHaveCount(3);
    await fillCard(page, 0, 'First survivor');
    await fillCard(page, 1, 'Removed appointment');
    await fillCard(page, 2, 'Second survivor');

    const toggles = page.getByRole('button', {name: 'Toggle appointment'});
    await expect(toggles).toHaveCount(3);
    for (let index = 0; index < 3; index++) {
      await expect(toggles.nth(index)).toHaveAttribute('aria-expanded', 'true');
    }

    await page.getByRole('button', {name: 'Remove appointment'}).nth(1).click();

    // Two cards, both still open, each carrying its own text and its own form.
    await expect(page.locator('rac-appointment-form')).toHaveCount(2);
    await expect(toggles).toHaveCount(2);
    for (let index = 0; index < 2; index++) {
      await expect(toggles.nth(index)).toHaveAttribute('aria-expanded', 'true');
    }
    await expect(page.locator('input[formControlName="summary"]').nth(0)).toHaveValue('First survivor');
    await expect(page.locator('input[formControlName="summary"]').nth(1)).toHaveValue('Second survivor');
    await expect(page.locator('input[formControlName="summary"]')).toHaveCount(2);

    // The removed card took its own trigger with it; focus is handed to the card
    // that now occupies the freed position.
    await expect(toggles.nth(1)).toBeFocused();
    await expect(toggles.nth(1)).toHaveAccessibleName('Toggle appointment');

    const pending = page.waitForEvent('download', {timeout: 10000});
    await page.locator('#generate-ical-btn').click();
    const download = await pending;
    const file = info.outputPath('kl29-survivors.ics');
    await download.saveAs(file);
    await info.attach('kl29-survivors.ics', {path: file, contentType: 'text/calendar'});
    // KL31: this second save path is held to the same byte-level promise.
    const bytes = await readFile(file);
    expect(bytes.subarray(0, 3).toString('hex')).not.toBe('efbbbf');
    const lines = bytes.toString('utf8').replace(/\r?\n[ \t]/g, '').split(/\r?\n/);
    expect(lines.filter(line => line === 'BEGIN:VEVENT')).toHaveLength(2);
    expect(lines).toContain('SUMMARY:First survivor');
    expect(lines).toContain('SUMMARY:Second survivor');
    expect(lines).not.toContain('SUMMARY:Removed appointment');
  });

  test('a keyboard user keeps their place when the last appointment is removed', async ({ page }) => {
    await creator(page, 'en');
    await page.locator('#add-appointment-btn').click();
    const toggles = page.getByRole('button', {name: 'Toggle appointment'});
    await expect(toggles).toHaveCount(2);

    const remove = page.getByRole('button', {name: 'Remove appointment'});
    await remove.nth(1).focus();
    await page.keyboard.press('Enter');

    // The last card has no successor, so focus walks back to the previous card.
    await expect(page.locator('rac-appointment-form')).toHaveCount(1);
    await expect(toggles).toHaveCount(1);
    await expect(toggles.first()).toBeFocused();
    await expect(toggles.first()).toHaveAttribute('aria-expanded', 'true');
    // The one-card rule is unchanged: nothing left to remove.
    await expect(page.getByRole('button', {name: 'Remove appointment'})).toHaveCount(0);
  });
});

test.describe('KL32 inline validation feedback', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await creator(page, 'en');
  });

  test('a refused save names the problem inline and focuses the field to fix', async ({ page }) => {
    const downloads: string[] = [];
    page.on('download', download => downloads.push(download.suggestedFilename()));

    await page.locator('#generate-ical-btn').click();
    const card = page.locator('[data-identifier="validation-blocked"]');
    await expect(card).toHaveAttribute('role', 'alert');
    await expect(card).toContainText('invalid');
    // Focus lands where the fix is, so a keyboard user does not have to search.
    await expect(page.locator('input[formControlName="summary"]')).toBeFocused();

    // Repeating the refused attempt keeps one card and still writes no file.
    await page.locator('#generate-ical-btn').click();
    await expect(card).toHaveCount(1);
    await expect(page.locator('input[formControlName="summary"]')).toBeFocused();
    await page.waitForTimeout(500);
    expect(downloads).toEqual([]);
  });

  test('fixing the form clears the block and the download proceeds', async ({ page }, info) => {
    await page.locator('#generate-ical-btn').click();
    const card = page.locator('[data-identifier="validation-blocked"]');
    await expect(card).toBeVisible();

    await fillAppointment(page, 'KL32 recovered');
    const lines = await downloadICS(page, info, 'kl32-recovered');
    // The block is a statement about the last attempt, not a permanent banner.
    await expect(card).toHaveCount(0);
    expect(lines).toContain('SUMMARY:KL32 recovered');
  });

  test('the German blocker carries the translated sentence', async ({ page }) => {
    await creator(page, 'de');
    await page.locator('#generate-ical-btn').click();
    await expect(page.locator('[data-identifier="validation-blocked"]'))
      .toContainText('fehlerhaft');
  });
});

test.describe('KL31 download boundary', () => {
  // KL31 replaced file-saver with one function in client/app/storage. This case
  // holds that boundary to the promise the library never made explicit: the
  // calendar arrives as duely.ics, byte for byte, with no byte-order mark.
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await creator(page, 'en');
  });

  test('saves the calendar unchanged, under the default name, without a BOM', async ({ page }, info) => {
    await fillAppointment(page, 'KL31 download');

    const pending = page.waitForEvent('download', {timeout: 10000});
    await page.locator('#generate-ical-btn').click();
    const download = await pending;
    expect(download.suggestedFilename()).toBe('duely.ics');

    const file = info.outputPath('kl31-download.ics');
    await download.saveAs(file);
    await info.attach('kl31-download.ics', {path: file, contentType: 'text/calendar'});
    const bytes = await readFile(file);
    expect(bytes.subarray(0, 3).toString('hex')).not.toBe('efbbbf');
    expect(bytes.subarray(0, 15).toString('utf8')).toBe('BEGIN:VCALENDAR');
    expect(bytes.toString('utf8').startsWith('\uFEFF')).toBe(false);

    const lines = bytes.toString('utf8').replace(/\r?\n[ \t]/g, '').split(/\r?\n/);
    expect(lines).toContain('SUMMARY:KL31 download');
    expect(lines).toContain('END:VCALENDAR');
  });
});

test.describe('KL34 no horizontal overflow', () => {
  // The body carried the user agent's 8 px margin on a `width: 100%` body, so
  // every route scrolled 8 px sideways. KL34 resets the margin; this case
  // measures the result on the shipped bundle instead of trusting that no rule
  // hides the overflow.
  test('every route fits three viewport widths', async ({ browser }, info) => {
    test.setTimeout(120_000);
    const baseURL = info.project.use.baseURL!;
    const context = await browser.newContext({baseURL, viewport: {width: 375, height: 812}});
    const page = await context.newPage();
    // Without stored settings AutoRedirectGuard sends every route to /settings.
    await page.addInitScript(() => {
      if (window.localStorage.getItem('settings') === null) {
        window.localStorage.setItem('settings', JSON.stringify({language: 'en', timeZone: 'floating'}));
      }
    });
    const routes: [string, string][] = [['/', 'rac-creator'], ['/settings', 'rac-settings'],
      ['/about', 'rac-about'], ['/legal', 'rac-impress']];
    for (const width of [375, 800, 1280]) {
      await page.setViewportSize({width, height: 900});
      for (const [route, marker] of routes) {
        await page.goto(route);
        await expect(page.locator(marker)).toBeVisible();
        const measured = await page.evaluate(() => ({
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          margin: getComputedStyle(document.body).marginTop,
        }));
        expect(measured, `${route} at ${width} px`).toEqual({overflow: 0, margin: '0px'});
      }
    }
    await context.close();
  });
});

test.describe('KL43 one caption per date row', () => {
  // The date rows named their field twice: a bare "From" caption beside the
  // control and the picker's own "From: Select date and time" above it. KL43
  // removes the inline caption, which leaves the picker's own line as the only
  // name, so that line is set 1.3x (0.875rem -> 1.1375rem). Both facts - one
  // caption, above the control, at 1.3x - are measured on the shipped bundle.
  test.beforeEach(async ({page}) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await creator(page, 'en');
  });

  test('names each date field once, above it, at 1.3x the picker default', async ({page}) => {
    const rows: [string, string][] = [['start', 'From: Select date and time'],
      ['end', 'To: Select date and time']];
    for (const [group, caption] of rows) {
      const row = page.locator(`[formGroupName="${group}"]`);
      // The layout vocabulary's caption span is what produced the duplicate.
      await expect(row.locator('.field-label')).toHaveCount(0);
      const label = row.locator('[data-identifier="picker-caption"]');
      await expect(label).toHaveCount(1);
      await expect(label).toHaveText(caption);
      const labelBox = await label.boundingBox();
      const controlBox = await row.locator('ui5-datetime-picker').boundingBox();
      // Above the control and starting from its left edge; the removed caption
      // sat in front of it on the same line.
      expect(labelBox!.x).toBeLessThan(controlBox!.x + 1);
      expect(labelBox!.y + labelBox!.height).toBeLessThanOrEqual(controlBox!.y + 1);
      // 0.875rem is 14 px, so 1.3 times it is 18.2 px.
      const size = await label.evaluate(element => parseFloat(getComputedStyle(element).fontSize));
      expect(size).toBeCloseTo(18.2, 1);
    }
    // The override is scoped to those rows: another picker keeps the default.
    await daily(page);
    await page.locator('mat-radio-button[value="UNTIL"] input').check();
    const until = page.locator('rac-ui5-date-picker[formControlName="untilDate"] [data-identifier="picker-caption"]');
    await expect(until).toBeVisible();
    const untilSize = await until.evaluate(element => parseFloat(getComputedStyle(element).fontSize));
    expect(untilSize).toBeCloseTo(14, 1);
  });
});

/**
 * KL41: the legal notice is a runtime file, not a build-time value.
 *
 * The case publishes a real file into the served static tree and withdraws it
 * again, so "no rebuild" is measured on the deployment instead of simulated in
 * the network layer. Only the production-server project has such a tree; the
 * dev-server project serves the tracked `client/assets` directory, and writing
 * there would modify the repository, so the case skips there by name.
 */
test.describe('KL41 published legal notice', () => {
  const assets = join('dist', 'server', 'static', 'browser', 'assets');
  const deployed = join(assets, 'legal-notice.json');
  // The fixture uses classes: the sanitizer strips `id`, `data-*` and `style`
  // attributes, so only its own allowlist can be used as a hook.
  const notice = {
    en: '<p class="kl41-notice">Published English notice</p>'
      + '<b class="kl41-bold">bold</b>'
      + '<script>window.kl41Script = true;</script>'
      + '<img class="kl41-image" src="/kl41-missing.png" onerror="window.kl41Handler = true">'
      + '<a class="kl41-link" href="javascript:window.kl41Link = true;">link</a>',
    de: '<p class="kl41-notice">Veröffentlichter deutscher Hinweis</p>'
  };

  test.beforeEach(async ({ page }, info) => {
    test.skip(info.project.name !== 'server', 'needs the served production tree');
    await page.goto('/');
  });

  test.afterEach(async () => {
    await rm(deployed, {force: true});
  });

  test('publishes, translates and withdraws the notice without a rebuild', async ({ page }) => {
    await mkdir(assets, {recursive: true});
    await writeFile(deployed, JSON.stringify(notice));
    const reads: string[] = [];
    page.on('request', request => {
      if (request.url().endsWith('/assets/legal-notice.json')) reads.push(request.url());
    });

    await page.goto('/legal');
    const card = page.locator('#main-rectangle');
    await expect(card.locator('h1')).toHaveText('Legal notice');
    await expect(card.locator('.kl41-notice')).toHaveText('Published English notice');

    // The fragment is inserted as markup, so Angular's sanitizer is the
    // boundary: the script, the handler and the javascript: URL are gone and
    // the harmless bold text survives.
    const markup = await card.evaluate(element => ({
      scripts: element.querySelectorAll('script').length,
      handlers: element.querySelectorAll('[onerror]').length,
      javascriptUrls: element.querySelectorAll('[href^="javascript:"]').length,
      bold: element.querySelector('.kl41-bold')?.textContent ?? null
    }));
    expect(markup).toEqual({scripts: 0, handlers: 0, javascriptUrls: 0, bold: 'bold'});
    expect(await page.evaluate(() => (window as unknown as {kl41Handler?: boolean}).kl41Handler)).toBeUndefined();

    // German through the only language control, then back to /legal inside the
    // same page: the file is re-selected, not re-read.
    await page.locator('[data-identifier="settings-link"]').click();
    await expect(page).toHaveURL(/\/settings$/);
    await page.locator('mat-select[formControlName="language"]').click();
    await page.getByRole('option', {name: 'Deutsch', exact: true}).click();
    await page.getByRole('button', {name: 'Save and exit'}).click();
    await page.waitForURL(url => !url.pathname.startsWith('/settings'));
    await page.locator('.additional-links a[href="/legal"]').click();
    await expect(page).toHaveURL(/\/legal$/);
    await expect(card.locator('h1')).toHaveText('Impressum');
    await expect(card.locator('.kl41-notice')).toHaveText('Veröffentlichter deutscher Hinweis');
    expect(reads, 'the file is read once per session').toHaveLength(1);

    // Withdrawing is the same single file, again without a rebuild.
    await rm(deployed, {force: true});
    await page.reload();
    await expect(card.locator('h1')).toHaveText('Impressum');
    await expect(card.locator('.kl41-notice')).toHaveCount(0);
    await expect(card).toContainText('Dies ist der Standardtext für die rechtlichen Hinweise.');
    await expect(card).toContainText('assets/legal-notice.json');
  });
});

/**
 * T14: an unknown route answers 404 and still receives the application document,
 * so the not-found view boots and returns the visitor home. Only the production
 * server decides a status code: the Angular dev server answers every
 * extensionless path with the document and status 200.
 */
test.describe('T14 page status and the not-found redirect', () => {
  test('answers a listed page with 200 and an unknown path with 404', async ({page}, info) => {
    test.skip(info.project.name !== 'server', 'needs the served production tree');
    const pages: [string, number][] = [
      ['/', 200],
      ['/about', 200],
      ['/legal', 200],
      ['/settings', 200],
      ['/404', 404],
      ['/no-such-page', 404]
    ];
    for (const [path, status] of pages) {
      const response = await page.goto(path);
      expect(response?.status(), path).toBe(status);
      await expect(page.locator('rac-root'), path).toBeVisible();
    }
    const asset = await page.goto('/assets/missing.css');
    expect(asset?.status(), '/assets/missing.css').toBe(404);
  });

  test('leaves the not-found view for the start page after the stored delay', async ({page}) => {
    await page.goto('/404');
    await page.evaluate(() => localStorage.setItem('settings',
      JSON.stringify({language: 'en', timeZone: 'floating', redirectAfter404: '3'})));
    await page.goto('/no-such-page');
    await expect(page.locator('rac-not-found')).toBeVisible();
    await expect(page).toHaveURL(/\/$/, {timeout: 8_000});
    await expect(page.locator('rac-creator')).toBeVisible();
  });
});

/**
 * T15: the health answer is a JSON route, not a page, and it carries no cache
 * instruction. Only the production server owns it; the dev server knows no
 * such route.
 */
test.describe('T15 health endpoint', () => {
  test('answers /health.json with an uncached JSON ok status', async ({request}, info) => {
    test.skip(info.project.name !== 'server', 'needs the served production tree');
    const response = await request.get('/health.json');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    expect(response.headers()['cache-control']).toBe('no-store');
    const body = await response.json() as {status: string, mode: string};
    expect(body.status).toBe('ok');
    expect(typeof body.mode).toBe('string');
  });
});

/**
 * T16: a deployment pins identity through the environment, the host publishes
 * the map at `/config.json`, and a pinned field is text on the settings page.
 *
 * The suite runs twice. Without variables, the map is empty and every control
 * stays live. With `DUELY_CALENDAR_PRODID` and `DUELY_TIMEZONE` set, the map
 * carries them and the page replaces those two controls.
 */
const PINNED_VARIABLES: [string, string][] = [
  ['calendarName', 'DUELY_CALENDAR_NAME'],
  ['calendarProdId', 'DUELY_CALENDAR_PRODID'],
  ['calendarUrl', 'DUELY_CALENDAR_URL'],
  ['timeZone', 'DUELY_TIMEZONE'],
  ['country', 'DUELY_COUNTRY'],
  ['state', 'DUELY_STATE'],
  ['region', 'DUELY_REGION'],
  ['debug', 'DUELY_DEBUG']
];

/** @return True when the text holds a control character. */
function hasControlCharacter(text: string): boolean {
  for (const character of text) {
    const code = character.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      return true;
    }
  }
  return false;
}

/** The map this run should serve, read from the runner's own environment. */
function pinnedFromEnvironment(): Record<string, string> {
  const pinned: Record<string, string> = {};
  for (const [key, variable] of PINNED_VARIABLES) {
    const raw = process.env[variable];
    if (raw === undefined) {
      continue;
    }
    const value = raw.trim();
    if (value === '' || hasControlCharacter(raw)) {
      continue;
    }
    if (key === 'debug' && value !== 'ACTIVATED' && value !== 'DEACTIVATED') {
      continue;
    }
    pinned[key] = value;
  }
  return pinned;
}

test.describe('T16 pinned deployment settings', () => {
  test('answers config.json with the map the environment pins', async ({request}, info) => {
    test.skip(info.project.name !== 'server', 'needs the served production tree');
    const response = await request.get('/config.json');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    expect(response.headers()['cache-control']).toBe('no-store');
    expect(await response.json()).toEqual(pinnedFromEnvironment());
  });

  test('shows a pinned field as text and keeps the free controls live', async ({page}, info) => {
    test.skip(info.project.name !== 'server', 'needs the served production tree');
    test.skip(!process.env.DUELY_CALENDAR_PRODID, 'this run pins no product id');
    const pinned = (process.env.DUELY_CALENDAR_PRODID as string).trim();
    await page.goto('/settings');
    await expect(page.locator('input[formControlName="calendarProdId"]')).toHaveCount(0);
    await expect(page.locator('select[formControlName="timezone"]')).toHaveCount(0);
    const row = page.locator('.pinned', {hasText: pinned});
    await expect(row).toHaveCount(1);
    await expect(row).toContainText('Set by the operator');
    // Colour, language, the name and the location trio stay editable.
    await expect(page.locator('input[formControlName="calendarName"]')).toBeVisible();
    await expect(page.locator('mat-select[formControlName="color"]')).toBeVisible();
    await expect(page.locator('select[formControlName="location_countries"]')).toBeVisible();
  });

  test('keeps the pinned product id in the exported file', async ({page}, info) => {
    test.skip(info.project.name !== 'server', 'needs the served production tree');
    const pinned = process.env.DUELY_CALENDAR_PRODID;
    test.skip(!pinned, 'this run pins no product id');
    await page.goto('/settings');
    // A blob that names another identity: the pin still has to win.
    await page.evaluate(() => localStorage.setItem('settings', JSON.stringify({
      language: 'en', timeZone: 'floating', calendarName: 'Stored calendar',
      calendarProdId: '//Stored//EN', calendarUrl: 'https://stored.example.test'
    })));
    await page.goto('/');
    await expect(page.locator('rac-creator')).toBeVisible();
    await fillAppointment(page, 'T16 pinned identity');
    // A local download, because the shared helper asserts Duely's own identity.
    const pending = page.waitForEvent('download', {timeout: 10_000});
    await page.locator('#generate-ical-btn').click();
    const download = await pending;
    const file = info.outputPath('t16-pinned.ics');
    await download.saveAs(file);
    await info.attach('t16-pinned.ics', {path: file, contentType: 'text/calendar'});
    const lines = (await readFile(file, 'utf8')).replace(/\r?\n[ \t]/g, '').split(/\r?\n/);
    expect(lines).toContain('BEGIN:VCALENDAR');
    expect(lines.filter(line => line === 'BEGIN:VEVENT')).toHaveLength(1);
    const prodId = lines.find(line => line.startsWith('PRODID:'));
    expect(prodId, 'the export carries the pinned identity').toContain((pinned as string).trim());
    expect(prodId).not.toContain('//Stored//EN');
    // The name is not pinned, so the blob still supplies it.
    expect(lines.find(line => line.startsWith('X-WR-CALNAME:'))).toContain('Stored calendar');
  });

  test('leaves every field editable when the deployment pins nothing', async ({page}, info) => {
    test.skip(info.project.name !== 'server', 'needs the served production tree');
    test.skip(Object.keys(pinnedFromEnvironment()).length > 0, 'this run pins a deployment');
    await page.goto('/settings');
    await expect(page.locator('.pinned')).toHaveCount(0);
    await expect(page.locator('input[formControlName="calendarProdId"]')).toBeVisible();
    await expect(page.locator('select[formControlName="timezone"]')).toBeVisible();
  });
});
