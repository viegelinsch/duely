import { ComponentFixture, TestBed, inject } from '@angular/core/testing';
import { TranslateService, provideTranslateService } from '@ngx-translate/core';

import { AboutComponent } from './about.component';
import { NgZone, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideNativeDateAdapter } from '@angular/material/core';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { TranslateLoader } from '@ngx-translate/core';
import { Observable, Subject, firstValueFrom } from 'rxjs';
import { routes } from '../app.routes';
import { AutoRedirectGuard } from '../auto-redirect.guard';
import { StorageService } from '../storage/storage.service';
import { selectStorageService } from '../storage/storage.factory';
import { provideDuelyIcons } from '../shared/icons/icon.provider';
import en from '../../assets/i18n/en.json';
import de from '../../assets/i18n/de.json';

describe('AboutComponent', () => {
  let component: AboutComponent;
  let fixture: ComponentFixture<AboutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ AboutComponent ],
      providers: [ provideRouter([]), provideTranslateService() ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', inject([TranslateService],
      () => {
    expect(component).toBeTruthy();
  }));
});

class DelayedAboutTranslations implements TranslateLoader {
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

describe('AboutComponent rendered OnPush', () => {
  let loader: DelayedAboutTranslations;
  let previousSettings: string | null;

  beforeEach(() => {
    previousSettings = localStorage.getItem('settings');
    localStorage.removeItem('settings');
    loader = new DelayedAboutTranslations();
    TestBed.configureTestingModule({
      providers: [
        provideZoneChangeDetection(),
        provideRouter(routes),
        provideHttpClient(),
        provideNativeDateAdapter(),
        provideDuelyIcons(),
        provideTranslateService({ loader: { provide: TranslateLoader, useValue: loader } }),
        { provide: StorageService, useFactory: selectStorageService },
        AutoRedirectGuard
      ]
    });
  });

  afterEach(() => {
    if (previousSettings === null) localStorage.removeItem('settings');
    else localStorage.setItem('settings', previousSettings);
  });

  it('renders delayed translations and language changes without a compensating click', async () => {
    const translate = TestBed.inject(TranslateService);
    const zone = TestBed.inject(NgZone);
    const pendingEnglish = firstValueFrom(translate.use('en'));
    const harness = await RouterTestingHarness.create('/about');
    harness.fixture.autoDetectChanges();
    const mounted = harness.routeNativeElement;
    // KL28: the captions are spans, not labels, so no control association is
    // implied; `.field-label` is their test hook here.
    const label = () => mounted?.querySelector('.field-label')?.textContent;
    expect(label()).toBe('LICENSE');

    zone.run(() => loader.resolve('en', en));
    await pendingEnglish;
    await harness.fixture.whenStable();
    expect(label()).toBe(en.LICENSE);

    const pendingGerman = firstValueFrom(translate.use('de'));
    zone.run(() => loader.resolve('de', de));
    await pendingGerman;
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement).toBe(mounted);
    expect(label()).toBe(de.LICENSE);
  });

  it('updates the already-mounted translated page from English to German and back', async () => {
    const translate = TestBed.inject(TranslateService);
    const zone = TestBed.inject(NgZone);
    translate.setTranslation('en', en);
    translate.setTranslation('de', de);
    await firstValueFrom(translate.use('en'));
    const harness = await RouterTestingHarness.create('/about');
    harness.fixture.autoDetectChanges();
    const mounted = harness.routeNativeElement;
    // KL28: the captions are spans, not labels, so no control association is
    // implied; `.field-label` is their test hook here.
    const label = () => mounted?.querySelector('.field-label')?.textContent;
    expect(label()).toBe(en.LICENSE);

    await firstValueFrom(zone.run(() => translate.use('de')));
    await harness.fixture.whenStable();
    expect(label()).toBe(de.LICENSE);
    await firstValueFrom(zone.run(() => translate.use('en')));
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement).toBe(mounted);
    expect(label()).toBe(en.LICENSE);
  });

  for (const settingsLoaded of [false, true]) {
    it(`Back reaches ${settingsLoaded ? 'Creator' : 'the Settings redirect'} through the real routes`, async () => {
      if (settingsLoaded) localStorage.setItem('settings', JSON.stringify({ language: 'en', timeZone: 'floating' }));
      const translate = TestBed.inject(TranslateService);
      translate.setTranslation('en', en);
      await firstValueFrom(translate.use('en'));
      const harness = await RouterTestingHarness.create('/about');
      harness.fixture.autoDetectChanges();
      const button = harness.routeNativeElement?.querySelector<HTMLButtonElement>('button');
      expect(button).toBeInstanceOf(HTMLButtonElement);
      expect(button?.textContent?.trim()).toBe(en.BACK);
      TestBed.inject(NgZone).run(() => button?.click());
      await harness.fixture.whenStable();
      await expect.poll(() => TestBed.inject(Router).url).toBe(settingsLoaded ? '/' : '/settings');
      const destination = settingsLoaded ? 'input[formControlName="summary"]' : 'select[formControlName="timezone"]';
      await expect.poll(() => harness.routeNativeElement?.querySelector(destination)).toBeTruthy();
    });
  }
});
