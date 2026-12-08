import { inject, ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslateLoader, TranslateService, provideTranslateService } from '@ngx-translate/core';
import { RouterTestingHarness } from '@angular/router/testing';
import { SettingsComponent } from './settings.component';
import { StorageService } from '../storage/storage.service';
import { WebStorageService } from '../storage/web-storage.service';
import { NgZone, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { Router, provideRouter } from '@angular/router';
import { Observable, Subject, firstValueFrom } from 'rxjs';
import { routes } from '../app.routes';
import { AutoRedirectGuard } from '../auto-redirect.guard';
import { ThemeService } from '../theme/theme.service';
import { provideDuelyIcons } from '../shared/icons/icon.provider';
import { provideTestUi5Runtime } from '../shared/ui5-date-picker/ui5-date-picker.testing';
import en from '../../assets/i18n/en.json';
import de from '../../assets/i18n/de.json';

describe('SettingsComponent', () => {
  let component: SettingsComponent;
  let fixture: ComponentFixture<SettingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ SettingsComponent, ReactiveFormsModule ],
      providers: [ provideRouter([]), provideTranslateService(), { provide: StorageService, useClass: WebStorageService } ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SettingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', inject([TranslateService],
      () => {
    expect(component).toBeTruthy();
  }));
});

type SettingsValues = StorageService['settings'];

class DelayedSettingsTranslations implements TranslateLoader {
  private readonly requests = new Map<string, Subject<Record<string, string>>>();

  getTranslation(language: string): Observable<Record<string, string>> {
    const request = new Subject<Record<string, string>>();
    this.requests.set(language, request);
    return request.asObservable();
  }

  resolve(language: string, translations: Record<string, string>): void {
    const request = this.requests.get(language);
    if (!request) throw new Error(`No pending translation request for ${language}`);
    request.next(translations);
    request.complete();
  }
}

const persistedSettings: SettingsValues = {
  color: 'red', themeMode: 'light', country: 'DE', state: 'BY', region: 'A',
  timeZone: 'Europe/Berlin', language: 'en', debug: 'DEACTIVATED',
  calendarName: 'Existing calendar', calendarProdId: '//Existing//Calendar//EN',
  calendarUrl: 'https://example.test/existing', redirectAfter404: '20'
};

const editedSettings: SettingsValues = {
  color: 'blue', themeMode: 'dark', country: 'DE', state: 'BY', region: 'A',
  timeZone: 'America/New_York', language: 'de', debug: 'ACTIVATED',
  calendarName: 'Edited calendar', calendarProdId: '//Edited//Calendar//DE',
  calendarUrl: 'https://example.test/edited', redirectAfter404: '30'
};

function formValues(settings: SettingsValues): Record<string, unknown> {
  return {
    location: { location_countries: settings.country, location_states: settings.state, location_regions: settings.region },
    timezone: settings.timeZone, language: settings.language, color: settings.color, debug: settings.debug,
    calendarName: settings.calendarName, calendarProdId: settings.calendarProdId, calendarUrl: settings.calendarUrl,
    themeMode: settings.themeMode === 'dark', redirectAfter404: Number(settings.redirectAfter404)
  };
}

describe('SettingsComponent rendered safety', () => {
  let previousSettings: string | null;
  let previousColor: string | null;
  let previousTheme: string | null;
  let loader: DelayedSettingsTranslations;
  let harness: RouterTestingHarness;
  let component: SettingsComponent;

  beforeEach(() => {
    previousSettings = localStorage.getItem('settings');
    previousColor = document.documentElement.getAttribute('data-color');
    previousTheme = document.documentElement.getAttribute('data-theme');
    localStorage.removeItem('settings');
    loader = new DelayedSettingsTranslations();
    TestBed.configureTestingModule({
      providers: [
        provideZoneChangeDetection(), provideRouter(routes), provideHttpClient(),
        provideDuelyIcons(), provideTestUi5Runtime(),
        provideTranslateService({ loader: { provide: TranslateLoader, useValue: loader } }),
        { provide: StorageService, useClass: WebStorageService }, AutoRedirectGuard
      ]
    });
  });

  afterEach(() => {
    if (previousSettings === null) localStorage.removeItem('settings');
    else localStorage.setItem('settings', previousSettings);
    for (const [attribute, value] of [['data-color', previousColor], ['data-theme', previousTheme]]) {
      if (value === null) document.documentElement.removeAttribute(attribute as string);
      else document.documentElement.setAttribute(attribute as string, value);
    }
  });

  async function mount(settings?: SettingsValues, url = '/settings', pin?: Record<string, string>): Promise<void> {
    if (settings) localStorage.setItem('settings', JSON.stringify(settings));
    const storage = TestBed.inject(StorageService);
    // T16: a deployment pins a field before the first component exists.
    if (pin) storage.pinSettings(pin);
    TestBed.inject(ThemeService).apply();
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', en);
    translate.setTranslation('de', de);
    await firstValueFrom(translate.use(storage.settings.language));
    harness = await RouterTestingHarness.create();
    component = await harness.navigateByUrl(url, SettingsComponent);
    harness.fixture.autoDetectChanges();
    expect(harness.routeNativeElement).toBeInstanceOf(HTMLElement);
  }

  function nativeSelect(name: string): HTMLSelectElement {
    const select = harness.routeNativeElement?.querySelector<HTMLSelectElement>(`select[formControlName="${name}"]`);
    expect(select).toBeInstanceOf(HTMLSelectElement);
    return select as HTMLSelectElement;
  }

  async function changeNative(name: string, value: string): Promise<void> {
    const select = nativeSelect(name);
    expect([...select.options].some(option => option.value === value)).toBe(true);
    select.value = value;
    TestBed.inject(NgZone).run(() => select.dispatchEvent(new Event('change', { bubbles: true })));
    await harness.fixture.whenStable();
    expect(select.value).toBe(value);
    const path = name.startsWith('location_') ? ['location', name] : [name];
    expect(component.settingsForm.get(path)?.value).toBe(value);
  }

  async function chooseMaterial(name: string, label: string): Promise<void> {
    const select = harness.routeNativeElement?.querySelector<HTMLElement>(`mat-select[formControlName="${name}"]`);
    expect(select).toBeInstanceOf(HTMLElement);
    TestBed.inject(NgZone).run(() => select?.click());
    await harness.fixture.whenStable();
    const option = [...document.querySelectorAll<HTMLElement>('mat-option')].find(item => item.textContent?.trim() === label);
    expect(option).toBeInstanceOf(HTMLElement);
    TestBed.inject(NgZone).run(() => option?.click());
    await harness.fixture.whenStable();
    expect(select?.textContent?.trim()).toBe(label);
  }

  function input(name: string): HTMLInputElement {
    const element = harness.routeNativeElement?.querySelector<HTMLInputElement>(`input[formControlName="${name}"]`);
    expect(element).toBeInstanceOf(HTMLInputElement);
    return element as HTMLInputElement;
  }

  async function setText(name: 'calendarName' | 'calendarProdId' | 'calendarUrl', value: string): Promise<void> {
    const element = input(name);
    element.value = value;
    TestBed.inject(NgZone).run(() => element.dispatchEvent(new Event('input', { bubbles: true })));
    await harness.fixture.whenStable();
    expect(component.settingsForm.get(name)?.value).toBe(value);
  }

  async function editNonLocation(): Promise<void> {
    await changeNative('timezone', editedSettings.timeZone);
    await chooseMaterial('language', 'Deutsch');
    await chooseMaterial('color', en.BLUE);
    await chooseMaterial('debug', en.ACTIVATED);
    const toggle = harness.routeNativeElement?.querySelector<HTMLButtonElement>('mat-slide-toggle [role="switch"]');
    expect(toggle).toBeInstanceOf(HTMLButtonElement);
    expect(toggle?.getAttribute('aria-checked')).toBe('false');
    TestBed.inject(NgZone).run(() => toggle?.click());
    await harness.fixture.whenStable();
    expect(toggle?.getAttribute('aria-checked')).toBe('true');
    for (const name of ['calendarName', 'calendarProdId', 'calendarUrl'] as const) {
      const element = input(name);
      element.value = editedSettings[name];
      TestBed.inject(NgZone).run(() => element.dispatchEvent(new Event('input', { bubbles: true })));
      await harness.fixture.whenStable();
      expect(component.settingsForm.get(name)?.value).toBe(editedSettings[name]);
    }
    const delay = input('redirectAfter404');
    delay.value = editedSettings.redirectAfter404;
    TestBed.inject(NgZone).run(() => delay.dispatchEvent(new Event('input', { bubbles: true })));
    await harness.fixture.whenStable();
    expect(component.settingsForm.get('redirectAfter404')?.value).toBe(Number(editedSettings.redirectAfter404));
  }

  async function clickAction(type: 'button' | 'submit'): Promise<void> {
    const button = harness.routeNativeElement?.querySelector<HTMLButtonElement>(`.actions button[type="${type}"]`);
    expect(button).toBeInstanceOf(HTMLButtonElement);
    expect(button?.textContent?.trim()).toBe(type === 'button' ? en.BACK : en['SAVE AND EXIT']);
    TestBed.inject(NgZone).run(() => button?.click());
    await harness.fixture.whenStable();
  }

  async function expectCreator(): Promise<void> {
    await expect.poll(() => TestBed.inject(Router).url).toBe('/');
    await expect.poll(() => harness.routeNativeElement?.querySelector('input[formControlName="summary"]')).toBeTruthy();
  }

  it('renders empty-storage defaults through the root Settings redirect', async () => {
    await mount(undefined, '/');
    const storage = TestBed.inject(StorageService);
    expect(TestBed.inject(Router).url).toBe('/settings');
    expect(storage.settingsLoaded).toBe(false);
    expect(component.settingsForm.getRawValue()).toEqual(formValues(storage.settings));
    expect(nativeSelect('timezone').value).toBe('floating');
    expect(nativeSelect('location_countries').value).toBe('');
    expect(component.statesVisible).toBe(false);
    expect(component.regionsVisible).toBe(false);
    expect(harness.routeNativeElement?.querySelector('select[formControlName="location_states"]')).toBeNull();
    expect(harness.routeNativeElement?.querySelector('select[formControlName="location_regions"]')).toBeNull();
    expect(input('calendarName').value).toBe('Duely');
    expect(input('calendarProdId').value).toBe('//Duely//EN');
    expect(input('calendarUrl').value).toBe('https://duely.example.org');
    expect(harness.routeNativeElement?.querySelector('[role="switch"]')?.getAttribute('aria-checked')).toBe('false');
  });

  it('renders persisted fields and the initial country-state-region cascade', async () => {
    const settings = { ...persistedSettings, themeMode: 'dark', color: 'blue' };
    await mount(settings);
    expect(component.settingsForm.getRawValue()).toEqual(formValues(settings));
    expect(nativeSelect('timezone').value).toBe(settings.timeZone);
    expect(nativeSelect('location_countries').value).toBe('DE');
    expect(nativeSelect('location_states').value).toBe('BY');
    expect(nativeSelect('location_regions').value).toBe('A');
    expect(component.statesVisible).toBe(true);
    expect(component.regionsVisible).toBe(true);
    expect(input('calendarName').value).toBe(settings.calendarName);
    expect(input('calendarProdId').value).toBe(settings.calendarProdId);
    expect(input('calendarUrl').value).toBe(settings.calendarUrl);
    expect(harness.routeNativeElement?.querySelector('[role="switch"]')?.getAttribute('aria-checked')).toBe('true');
  });

  it('shows a pinned field as text and keeps the visitor blob unchanged', async () => {
    await mount(persistedSettings, '/settings', {
      calendarProdId: '//Pinned//EN', timeZone: 'America/New_York', debug: 'ACTIVATED'
    });
    const storage = TestBed.inject(StorageService);
    const blob = localStorage.getItem('settings');
    expect(storage.settings.calendarProdId).toBe('//Pinned//EN');
    expect(blob).toBe(JSON.stringify(persistedSettings));
    // Each pinned control is replaced by text and a translated note.
    expect(harness.routeNativeElement?.querySelector('input[formControlName="calendarProdId"]')).toBeNull();
    expect(harness.routeNativeElement?.querySelector('select[formControlName="timezone"]')).toBeNull();
    expect(harness.routeNativeElement?.querySelector('mat-select[formControlName="debug"]')).toBeNull();
    const rows = [...(harness.routeNativeElement?.querySelectorAll('.pinned') ?? [])]
      .map(row => (row.textContent ?? '').replace(/\s+/g, ' ').trim());
    expect(rows.some(row => row.includes('//Pinned//EN') && row.includes(en['PINNED BY THE OPERATOR']))).toBe(true);
    expect(rows.some(row => row.includes('America/New_York'))).toBe(true);
    expect(rows.some(row => row.includes(en.ACTIVATED))).toBe(true);
    // A free field keeps its control and its stored value.
    expect(input('calendarName').value).toBe(persistedSettings.calendarName);
    expect(nativeSelect('location_countries').value).toBe('DE');
    // A save keeps the blob's own product id and the pin still wins.
    await clickAction('submit');
    const stored = JSON.parse(localStorage.getItem('settings') as string) as SettingsValues;
    expect(stored.calendarProdId).toBe(persistedSettings.calendarProdId);
    expect(TestBed.inject(StorageService).settings.calendarProdId).toBe('//Pinned//EN');
  });

  it('blocks a blank calendar name or product id and keeps the stored blob', async () => {
    await mount(persistedSettings);
    const blob = localStorage.getItem('settings');
    await setText('calendarName', '   ');
    await setText('calendarProdId', '');
    expect(component.settingsForm.get('calendarName')?.hasError('required')).toBe(true);
    expect(component.settingsForm.get('calendarProdId')?.hasError('required')).toBe(true);
    await clickAction('submit');
    expect(localStorage.getItem('settings')).toBe(blob);
    expect(TestBed.inject(Router).url).toBe('/settings');
    const errors = [...(harness.routeNativeElement?.querySelectorAll('mat-error') ?? [])]
      .map(error => error.textContent?.trim());
    expect(errors).toEqual([en.REQUIRED, en.REQUIRED]);
  });

  it('refuses to save a corrupt stored blank state unchanged', async () => {
    const blank = {...persistedSettings, calendarName: '', calendarProdId: '   '};
    await mount(blank);
    const blob = localStorage.getItem('settings');
    expect(component.settingsForm.valid).toBe(false);
    await clickAction('submit');
    expect(localStorage.getItem('settings')).toBe(blob);
    expect(TestBed.inject(Router).url).toBe('/settings');
  });

  it('accepts a blank optional URL and persists trimmed metadata', async () => {
    await mount(persistedSettings);
    await setText('calendarName', '  Trimmed calendar  ');
    await setText('calendarProdId', '  //Trimmed//Calendar//EN  ');
    await setText('calendarUrl', '   ');
    expect(component.settingsForm.valid).toBe(true);
    await clickAction('submit');
    const stored = JSON.parse(localStorage.getItem('settings') as string) as SettingsValues;
    expect(stored.calendarName).toBe('Trimmed calendar');
    expect(stored.calendarProdId).toBe('//Trimmed//Calendar//EN');
    expect(stored.calendarUrl).toBe('');
    await expectCreator();
    component = await harness.navigateByUrl('/settings', SettingsComponent);
    expect(input('calendarName').value).toBe('Trimmed calendar');
    expect(input('calendarProdId').value).toBe('//Trimmed//Calendar//EN');
    expect(input('calendarUrl').value).toBe('');
  });

  it('preserves native cascade visibility and hidden-control values', async () => {
    await mount(persistedSettings);
    await changeNative('location_states', 'NI');
    expect(component.regionsVisible).toBe(false);
    expect(component.settingsForm.get(['location', 'location_regions'])?.value).toBe('');
    expect(harness.routeNativeElement?.querySelector('select[formControlName="location_regions"]')).toBeNull();
    await changeNative('location_states', 'BY');
    expect(component.regionsVisible).toBe(true);
    expect([...nativeSelect('location_regions').options].map(option => option.value)).toContain('A');
    await changeNative('location_regions', 'A');
    await changeNative('location_countries', 'SG');
    expect(component.statesVisible).toBe(false);
    expect(component.regionsVisible).toBe(false);
    expect(component.settingsForm.get(['location', 'location_states'])?.value).toBe('');
    expect(component.settingsForm.get(['location', 'location_regions'])?.value).toBe('A');
    expect(harness.routeNativeElement?.querySelector('select[formControlName="location_states"]')).toBeNull();
    expect(harness.routeNativeElement?.querySelector('select[formControlName="location_regions"]')).toBeNull();
    await changeNative('location_countries', 'DE');
    expect(component.statesVisible).toBe(true);
    expect(component.regionsVisible).toBe(false);
    expect(nativeSelect('location_states').value).toBe('');
    await changeNative('location_states', 'BY');
    expect(nativeSelect('location_regions').value).toBe('A');
  });

  it('renders deferred translations without a compensating click', async () => {
    const translate = TestBed.inject(TranslateService);
    const pendingEnglish = firstValueFrom(translate.use('en'));
    harness = await RouterTestingHarness.create();
    component = await harness.navigateByUrl('/settings', SettingsComponent);
    harness.fixture.autoDetectChanges();
    const mounted = harness.routeNativeElement;
    const label = () => mounted?.querySelector('mat-label')?.textContent?.trim();
    expect(label()).toBe('TIMEZONE');
    TestBed.inject(NgZone).run(() => loader.resolve('en', en));
    await pendingEnglish;
    await harness.fixture.whenStable();
    expect(label()).toBe(en.TIMEZONE);
    const pendingGerman = firstValueFrom(translate.use('de'));
    TestBed.inject(NgZone).run(() => loader.resolve('de', de));
    await pendingGerman;
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement).toBe(mounted);
    expect(label()).toBe(de.TIMEZONE);
  });

  it('updates mounted translations from English to German and back', async () => {
    await mount(persistedSettings);
    const mounted = harness.routeNativeElement;
    const label = () => mounted?.querySelector('mat-label')?.textContent?.trim();
    const translate = TestBed.inject(TranslateService);
    expect(label()).toBe(en.TIMEZONE);
    await firstValueFrom(TestBed.inject(NgZone).run(() => translate.use('de')));
    await harness.fixture.whenStable();
    expect(label()).toBe(de.TIMEZONE);
    await firstValueFrom(TestBed.inject(NgZone).run(() => translate.use('en')));
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement).toBe(mounted);
    expect(label()).toBe(en.TIMEZONE);
  });

  it('saves every edited field, applies language and theme, and reloads through real routes', async () => {
    await mount();
    await changeNative('location_countries', 'DE');
    await changeNative('location_states', 'BY');
    await changeNative('location_regions', 'A');
    await editNonLocation();
    expect(localStorage.getItem('settings')).toBeNull();
    expect(component.settingsForm.getRawValue()).toEqual(formValues(editedSettings));
    await clickAction('submit');
    expect(JSON.parse(localStorage.getItem('settings') as string)).toEqual(editedSettings);
    expect(TestBed.inject(StorageService).settings).toEqual(editedSettings);
    expect(TestBed.inject(StorageService).settingsLoaded).toBe(true);
    expect(new WebStorageService().settings).toEqual(editedSettings);
    expect(TestBed.inject(TranslateService).getCurrentLang()).toBe('de');
    expect(document.documentElement.getAttribute('data-color')).toBe('blue');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    await expectCreator();
    component = await harness.navigateByUrl('/settings', SettingsComponent);
    expect(component.settingsForm.getRawValue()).toEqual(formValues(editedSettings));
    expect(input('calendarName').value).toBe(editedSettings.calendarName);
    expect(input('calendarProdId').value).toBe(editedSettings.calendarProdId);
    expect(input('calendarUrl').value).toBe(editedSettings.calendarUrl);
    expect(nativeSelect('timezone').value).toBe(editedSettings.timeZone);
    expect(nativeSelect('location_regions').value).toBe('A');
    expect(harness.routeNativeElement?.querySelector('[role="switch"]')?.getAttribute('aria-checked')).toBe('true');
  });

  it('cancel preserves the existing blob, language and theme after unsaved edits', async () => {
    await mount(persistedSettings);
    const blob = localStorage.getItem('settings');
    await editNonLocation();
    expect(localStorage.getItem('settings')).toBe(blob);
    await clickAction('button');
    expect(localStorage.getItem('settings')).toBe(blob);
    expect(TestBed.inject(StorageService).settings).toEqual(persistedSettings);
    expect(TestBed.inject(TranslateService).getCurrentLang()).toBe('en');
    expect(document.documentElement.getAttribute('data-color')).toBe('red');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    await expectCreator();
    component = await harness.navigateByUrl('/settings', SettingsComponent);
    expect(component.settingsForm.getRawValue()).toEqual(formValues(persistedSettings));
    expect(input('calendarName').value).toBe(persistedSettings.calendarName);
    expect(harness.routeNativeElement?.querySelector('[role="switch"]')?.getAttribute('aria-checked')).toBe('false');
  });

  it('cancel without settings preserves empty storage and the Settings redirect', async () => {
    await mount();
    await editNonLocation();
    await clickAction('button');
    expect(localStorage.getItem('settings')).toBeNull();
    expect(TestBed.inject(StorageService).settingsLoaded).toBe(false);
    expect(TestBed.inject(TranslateService).getCurrentLang()).toBe('en');
    expect(document.documentElement.getAttribute('data-color')).toBe('red');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    await expect.poll(() => TestBed.inject(Router).url).toBe('/settings');
    expect(nativeSelect('timezone')).toBeInstanceOf(HTMLSelectElement);
  });
});
