/*
 * This file defines unit tests for the App Component.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { TestBed, inject, ComponentFixture } from '@angular/core/testing';
import { provideDuelyIcons } from './shared/icons/icon.provider';
import { DUELY_ICONS } from './shared/icons/duely-icons';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateLoader, TranslateService, provideTranslateService } from '@ngx-translate/core';

import { AppComponent } from './app.component';
import { SettingsComponent } from './settings/settings.component';
import { StorageService } from './storage/storage.service';
import { WebStorageService } from './storage/web-storage.service';
import { Router, RouterOutlet, provideRouter } from '@angular/router';
import { ANIMATION_MODULE_TYPE, NgZone } from '@angular/core';
import { By } from '@angular/platform-browser';
import { Observable, Subject, firstValueFrom } from 'rxjs';
import { appConfig } from './app.config';
import { CreatorComponent } from './creator/creator.component';
import { AppointmentsService } from './creator/appointments.service';
import type { Appointment } from './creator/appointment';
import { provideTestUi5Runtime } from './shared/ui5-date-picker/ui5-date-picker.testing';
import en from '../assets/i18n/en.json';
import de from '../assets/i18n/de.json';

describe('AppComponent', () => {
    let component: AppComponent;
    let settings: SettingsComponent;
    let fixture: ComponentFixture<SettingsComponent>;
    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [
                FormsModule,
                ReactiveFormsModule,
                // AppComponent is standalone (Phase 5.4) → imported, not declared.
                AppComponent,
                // SettingsComponent is standalone (Phase 2 pilot) → imported, not declared.
                SettingsComponent
            ],
            providers: [
                provideRouter([]),
                provideDuelyIcons(),
                provideTranslateService(),
                { provide: StorageService, useClass: WebStorageService }
            ]
        }).compileComponents();
    });
    beforeEach(() => {
        fixture = TestBed.createComponent(SettingsComponent);
        settings = fixture.debugElement.componentInstance as SettingsComponent;
        component = TestBed.createComponent(AppComponent).debugElement.componentInstance as AppComponent;
    });

    it('should create the app', inject([TranslateService, Router], () => {
        expect(component).toBeTruthy();
    }));

    /* TODO: Test routes */
    it('should go home', inject([TranslateService, Router], (translate: TranslateService, router: Router) => {
        const navigateSpy = vi.spyOn(router, 'navigate');
        settings.goHome();
        expect(navigateSpy).toHaveBeenCalledWith(['/']);
    }));

});

class DelayedShellTranslations implements TranslateLoader {
    private readonly requests = new Map<string, Subject<Record<string, string>>>();

    getTranslation(language: string): Observable<Record<string, string>> {
        const request = new Subject<Record<string, string>>();
        this.requests.set(language, request);
        return request.asObservable();
    }

    resolve(language: string, translations: Record<string, string>): void {
        const request = this.requests.get(language);
        if (!request) throw new Error('No pending translation request for ' + language);
        request.next(translations);
        request.complete();
    }
}

type ShellSettings = StorageService['settings'];
const shellSettings: ShellSettings = {
    color: 'blue', themeMode: 'dark', language: 'en', timeZone: 'floating',
    country: '', state: '', region: '', debug: 'DEACTIVATED', calendarName: 'Shell calendar',
    calendarProdId: '//Shell//Calendar//EN', calendarUrl: 'https://example.test/shell',
    // T14: this suite stays on the not-found view; 0 disables the timed return.
    redirectAfter404: '0'
};

// Render App's own RouterOutlet, not a second harness outlet that could mask root scheduling.
// The production providers remain intact apart from the controlled external translation loader.
// Async helpers use function declarations; no async-write assertion forces a fixture refresh.
describe('AppComponent rendered shell', () => {
    let fixture: ComponentFixture<AppComponent>;
    let loader: DelayedShellTranslations;
    let previousSettings: string | null;
    let previousColor: string | null;
    let previousTheme: string | null;

    beforeEach(() => {
        previousSettings = localStorage.getItem('settings');
        previousColor = document.documentElement.getAttribute('data-color');
        previousTheme = document.documentElement.getAttribute('data-theme');
        document.documentElement.setAttribute('data-color', 'i5-unapplied');
        document.documentElement.setAttribute('data-theme', 'i5-unapplied');
        localStorage.removeItem('settings');
        loader = new DelayedShellTranslations();
        TestBed.configureTestingModule({
            imports: [AppComponent],
            providers: [...appConfig.providers, provideTestUi5Runtime(),
                provideTranslateService({ loader: { provide: TranslateLoader, useValue: loader } })]
        });
    });

    afterEach(() => {
        vi.restoreAllMocks();
        if (previousSettings === null) localStorage.removeItem('settings');
        else localStorage.setItem('settings', previousSettings);
        for (const [attribute, value] of [['data-color', previousColor], ['data-theme', previousTheme]]) {
            if (value === null) document.documentElement.removeAttribute(attribute as string);
            else document.documentElement.setAttribute(attribute as string, value);
        }
    });

    async function start(settings?: ShellSettings, warm = true): Promise<void> {
        if (settings) localStorage.setItem('settings', JSON.stringify(settings));
        const storage = TestBed.inject(StorageService);
        if (warm) {
            const translate = TestBed.inject(TranslateService);
            translate.setTranslation('en', en);
            translate.setTranslation('de', de);
            await firstValueFrom(translate.use(storage.settings.language));
        }
        fixture = TestBed.createComponent(AppComponent);
        fixture.autoDetectChanges();
        await navigate('/');
        expect(fixture.componentInstance.storage).toBe(storage);
        // One mark per theme: the red brand mark on light surfaces, the white one
        // on dark. CSS picks between them; both must be present in the shell.
        expect(element('mat-toolbar .brand img.brand-on-light').getAttribute('src')).toBe('./assets/duely.svg');
        expect(element('mat-toolbar .brand img.brand-on-dark').getAttribute('src')).toBe('./assets/duely_only_white.svg');
        const settingsIcon = element('mat-toolbar [data-identifier="settings-link"] mat-icon');
        expect(settingsIcon.getAttribute('svgIcon')).toBe('duely:settings');
        expect(settingsIcon.querySelector('svg')?.getAttribute('viewBox')).toBe('0 0 24 24');
        expect(settingsIcon.querySelector('svg path')?.getAttribute('d')).toBe(DUELY_ICONS.settings);
        const outletView = fixture.debugElement.query(By.directive(RouterOutlet));
        expect(outletView).toBeTruthy();
        const outlet = outletView.injector.get(RouterOutlet);
        expect(outlet.isActivated).toBe(true);
    }

    function root(): HTMLElement {
        return fixture.nativeElement as HTMLElement;
    }

    function element(selector: string): HTMLElement {
        const result = root().querySelector<HTMLElement>(selector);
        expect(result).toBeInstanceOf(HTMLElement);
        if (!result) throw new Error('Missing rendered shell element: ' + selector);
        return result;
    }

    async function navigate(url: string): Promise<void> {
        await TestBed.inject(NgZone).run(() => TestBed.inject(Router).navigateByUrl(url));
        await fixture.whenStable();
        await expect.poll(() => TestBed.inject(Router).url).toBe(url === '/' && !TestBed.inject(StorageService).settingsLoaded ? '/settings' : url === '/unknown-i5' ? '/404' : url);
    }

    async function click(selector: string): Promise<void> {
        TestBed.inject(NgZone).run(() => element(selector).click());
        await fixture.whenStable();
    }

    function expectLabels(translations: Record<string, string>): void {
        expect(element('.additional-links a:first-child').textContent?.trim()).toBe(translations['LEGAL NOTICE']);
        expect(element('.additional-links a:last-child').textContent?.trim()).toBe(translations.ABOUT);
        // KL28: the icon-only toolbar links are named in the active language.
        expect(element('mat-toolbar [data-identifier="home-link"]').getAttribute('aria-label')).toBe(translations['DUELY HOME']);
        expect(element('mat-toolbar [data-identifier="settings-link"]').getAttribute('aria-label')).toBe(translations.SETTINGS);
    }

    function expectTheme(color: string, theme: string): void {
        expect(document.documentElement.getAttribute('data-color')).toBe(color);
        expect(document.documentElement.getAttribute('data-theme')).toBe(theme);
    }

    function expectSettings(): SettingsComponent {
        const view = fixture.debugElement.query(By.directive(SettingsComponent));
        expect(view).toBeTruthy();
        expect(element('main select[formControlName="timezone"]')).toBeInstanceOf(HTMLSelectElement);
        return view.componentInstance as SettingsComponent;
    }

    function expectCreator(summary = ''): CreatorComponent {
        const view = fixture.debugElement.query(By.directive(CreatorComponent));
        expect(view).toBeTruthy();
        const component = view.componentInstance as CreatorComponent;
        const service = view.injector.get(AppointmentsService);
        expect(root().querySelectorAll('main rac-appointment-form')).toHaveLength(1);
        expect((element('main input[formControlName="summary"]') as HTMLInputElement).value).toBe(summary);
        expect(component.appointments).toBe(service.events);
        expect(component.appointments).toHaveLength(1);
        return component;
    }

    it('does not configure a legacy or no-op animation engine', () => {
        expect(TestBed.inject(ANIMATION_MODULE_TYPE, null)).toBeNull();
    });
    it('renders the actual shell and empty-storage Settings redirect', () => verifyEmpty());
    it('renders persisted Creator startup and applies the saved root theme', () => verifyPersisted());
    it('activates shell links and programmatic routes with empty storage', () => verifyRoutes(false));
    it('activates shell links and programmatic routes with populated storage', () => verifyRoutes(true));
    it('renders delayed empty Creator loading beneath the settled shell without a click', () => verifyDelayed(false));
    it('renders delayed existing Creator loading beneath the settled shell without a click', () => verifyDelayed(true));
    it('renders cold English and live translations on the same shell without a click', () => verifyCold('en'));
    it('renders persisted cold German and cached language switches without a click', () => verifyCold('de'));
    it('saves language and theme through real Settings and reopens beneath the same shell', () => verifySettingsSave());

    async function verifyEmpty(): Promise<void> {
        await start();
        expect(TestBed.inject(Router).url).toBe('/settings');
        expect(TestBed.inject(StorageService).settingsLoaded).toBe(false);
        expectSettings();
        expect(root().querySelector('main rac-creator')).toBeNull();
        expectLabels(en);
        expectTheme('red', 'light');
        expect(localStorage.getItem('settings')).toBeNull();
    }

    async function verifyPersisted(): Promise<void> {
        await start(shellSettings);
        expect(TestBed.inject(Router).url).toBe('/');
        expectCreator();
        expectLabels(en);
        expectTheme('blue', 'dark');
        expect(TestBed.inject(StorageService).settings).toEqual(shellSettings);
        expect(TestBed.inject(TranslateService).getCurrentLang()).toBe('en');
    }

    async function verifyRoutes(populated: boolean): Promise<void> {
        await start(populated ? shellSettings : undefined);
        const shell = fixture.componentInstance;
        await click('.additional-links a:last-child');
        expect(TestBed.inject(Router).url).toBe('/about');
        expect(element('main rac-about .field-label').textContent?.trim()).toBe(en.LICENSE);
        await click('.additional-links a:first-child');
        expect(TestBed.inject(Router).url).toBe('/legal');
        expect(element('main rac-impress h1').textContent).toBe(en['LEGAL NOTICE']);
        await click('mat-toolbar [data-identifier="settings-link"]');
        expect(TestBed.inject(Router).url).toBe('/settings');
        expectSettings();
        await navigate('/about');
        expect(element('main rac-about .field-label').textContent?.trim()).toBe(en.LICENSE);
        await navigate('/legal');
        expect(element('main rac-impress h1').textContent).toBe(en['LEGAL NOTICE']);
        await navigate('/settings');
        expectSettings();
        await navigate('/unknown-i5');
        expect(element('main h2').textContent).toBe(en['404MESSAGE']);
        await click('mat-toolbar .brand');
        await expect.poll(() => TestBed.inject(Router).url).toBe(populated ? '/' : '/settings');
        if (populated) expectCreator();
        else expectSettings();
        expect(fixture.componentInstance).toBe(shell);
        expectLabels(en);
    }

    async function verifyDelayed(existing: boolean): Promise<void> {
        let release: (() => void) | undefined;
        const load = vi.spyOn(AppointmentsService.prototype, 'getAppointments').mockImplementation(function (this: AppointmentsService) {
            if (existing) {
                const appointment = this.defaultAppointment();
                appointment.summary = 'I5 existing appointment';
                this.addAppointment(appointment);
            }
            return new Promise<Appointment[]>(resolve => { release = () => resolve(this.events); });
        });
        await start(shellSettings);
        const view = fixture.debugElement.query(By.directive(CreatorComponent));
        expect(view).toBeTruthy();
        const component = view.componentInstance as CreatorComponent;
        expect(component.appointments).toEqual([]);
        expect(root().querySelectorAll('main rac-appointment-form')).toHaveLength(0);
        expectLabels(en);
        expect(load).toHaveBeenCalledTimes(1);
        expect(release).toBeTypeOf('function');
        TestBed.inject(NgZone).run(() => release?.());
        await fixture.whenStable();
        expect(expectCreator(existing ? 'I5 existing appointment' : '')).toBe(component);
        expect(load.mock.contexts[0]).toBe(view.injector.get(AppointmentsService));
        expectLabels(en);
    }

    async function verifyCold(language: 'en' | 'de'): Promise<void> {
        await start({ ...shellSettings, language }, false);
        const shell = fixture.componentInstance;
        const mountedCreator = expectCreator();
        expect(element('.additional-links a:first-child').textContent?.trim()).toBe('LEGAL NOTICE');
        expect(element('.additional-links a:last-child').textContent?.trim()).toBe('ABOUT');
        const translate = TestBed.inject(TranslateService);
        TestBed.inject(NgZone).run(() => loader.resolve('en', en));
        if (language === 'de') TestBed.inject(NgZone).run(() => loader.resolve('de', de));
        await fixture.whenStable();
        expectLabels(language === 'en' ? en : de);
        const other = language === 'en' ? 'de' : 'en';
        const pending = firstValueFrom(TestBed.inject(NgZone).run(() => translate.use(other)));
        if (language === 'en') TestBed.inject(NgZone).run(() => loader.resolve('de', de));
        await pending;
        await fixture.whenStable();
        expectLabels(other === 'en' ? en : de);
        await firstValueFrom(TestBed.inject(NgZone).run(() => translate.use(language)));
        await fixture.whenStable();
        expectLabels(language === 'en' ? en : de);
        expect(fixture.componentInstance).toBe(shell);
        expect(expectCreator()).toBe(mountedCreator);
    }

    async function chooseMaterial(name: string, label: string): Promise<void> {
        await click('main mat-select[formControlName="' + name + '"]');
        const option = [...document.querySelectorAll<HTMLElement>('mat-option')].find(item => item.textContent?.trim() === label);
        expect(option).toBeInstanceOf(HTMLElement);
        TestBed.inject(NgZone).run(() => option?.click());
        await fixture.whenStable();
        expect(element('main mat-select[formControlName="' + name + '"]').textContent?.trim()).toBe(label);
    }

    async function verifySettingsSave(): Promise<void> {
        await start();
        const shell = fixture.componentInstance;
        const settings = expectSettings();
        await chooseMaterial('language', 'Deutsch');
        await chooseMaterial('color', en.BLUE);
        await click('main mat-slide-toggle [role="switch"]');
        expect(settings.settingsForm.get('language')?.value).toBe('de');
        expect(settings.settingsForm.get('color')?.value).toBe('blue');
        expect(settings.settingsForm.get('themeMode')?.value).toBe(true);
        expect(localStorage.getItem('settings')).toBeNull();
        expectTheme('red', 'light');
        expectLabels(en);
        await click('main .actions button[type="submit"]');
        await expect.poll(() => TestBed.inject(Router).url).toBe('/');
        expectCreator();
        expect(TestBed.inject(StorageService).settingsLoaded).toBe(true);
        expect(TestBed.inject(TranslateService).getCurrentLang()).toBe('de');
        expectLabels(de);
        expectTheme('blue', 'dark');
        const saved = localStorage.getItem('settings');
        expect(JSON.parse(saved ?? 'null')).toMatchObject({ language: 'de', color: 'blue', themeMode: 'dark' });
        expect(new WebStorageService().settings).toEqual(TestBed.inject(StorageService).settings);
        await click('mat-toolbar [data-identifier="settings-link"]');
        expect(TestBed.inject(Router).url).toBe('/settings');
        const reopened = expectSettings();
        expect(reopened).not.toBe(settings);
        expect(reopened.settingsForm.get('language')?.value).toBe('de');
        expect(reopened.settingsForm.get('color')?.value).toBe('blue');
        expect(reopened.settingsForm.get('themeMode')?.value).toBe(true);
        expect(element('main mat-select[formControlName="language"]').textContent?.trim()).toBe('Deutsch');
        expect(element('main mat-slide-toggle [role="switch"]').getAttribute('aria-checked')).toBe('true');
        await click('main .actions button[type="button"]');
        await expect.poll(() => TestBed.inject(Router).url).toBe('/');
        expectCreator();
        expect(localStorage.getItem('settings')).toBe(saved);
        expectLabels(de);
        expectTheme('blue', 'dark');
        expect(fixture.componentInstance).toBe(shell);
    }
});
