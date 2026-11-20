import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateLoader, TranslateService, provideTranslateService } from '@ngx-translate/core';
import { NgZone, provideZoneChangeDetection } from '@angular/core';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Observable, Subject, firstValueFrom } from 'rxjs';
import { routes } from '../app.routes';
import en from '../../assets/i18n/en.json';
import de from '../../assets/i18n/de.json';

import { LegalComponent } from './legal.component';


describe('LegalComponent', () => {
  let component: LegalComponent;
  let fixture: ComponentFixture<LegalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ LegalComponent ],
      providers: [ provideTranslateService() ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LegalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});

class DelayedLegalTranslations implements TranslateLoader {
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

function assembledLegalContent(translations: Record<string, string>): string {
  return `<h1>${translations['LEGAL NOTICE']}</h1>
    ${translations['LEGAL DEFAULT MESSAGE']}
    ${translations['LEGAL EDIT HINT']}`;
}

function expectRenderedLegalContent(mounted: HTMLElement | null, component: LegalComponent, translations: Record<string, string>): void {
  const expectedContent = assembledLegalContent(translations);
  expect(component.content).toBe(expectedContent);
  expect(mounted).toBeInstanceOf(HTMLElement);
  const expected = document.createElement('div');
  expected.innerHTML = expectedContent;
  expect(mounted?.querySelector('#main-rectangle > div')?.innerHTML).toBe(expected.innerHTML);
}

describe('LegalComponent rendered notification', () => {
  let loader: DelayedLegalTranslations;

  beforeEach(() => {
    loader = new DelayedLegalTranslations();
    TestBed.configureTestingModule({
      providers: [
        provideZoneChangeDetection(),
        provideRouter(routes),
        provideTranslateService({ loader: { provide: TranslateLoader, useValue: loader } })
      ]
    });
  });

  it('preserves the settled English HTML assembled synchronously at route creation', async () => {
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', en);
    await firstValueFrom(translate.use('en'));
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/legal', LegalComponent);
    harness.fixture.autoDetectChanges();
    expectRenderedLegalContent(harness.routeNativeElement, component, en);
  });

  it('rebuilds rendered HTML after deferred English and German loading without a click', async () => {
    const translate = TestBed.inject(TranslateService);
    const zone = TestBed.inject(NgZone);
    const pendingEnglish = firstValueFrom(translate.use('en'));
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/legal', LegalComponent);
    harness.fixture.autoDetectChanges();
    const mounted = harness.routeNativeElement;
    expect(mounted?.querySelector('h1')?.textContent).toBe('LEGAL NOTICE');

    zone.run(() => loader.resolve('en', en));
    await pendingEnglish;
    await harness.fixture.whenStable();
    expectRenderedLegalContent(mounted, component, en);

    const pendingGerman = firstValueFrom(translate.use('de'));
    zone.run(() => loader.resolve('de', de));
    await pendingGerman;
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement).toBe(mounted);
    expectRenderedLegalContent(mounted, component, de);
  });

  it('rebuilds the mounted HTML from English to German and back without a click', async () => {
    const translate = TestBed.inject(TranslateService);
    const zone = TestBed.inject(NgZone);
    translate.setTranslation('en', en);
    translate.setTranslation('de', de);
    await firstValueFrom(translate.use('en'));
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/legal', LegalComponent);
    harness.fixture.autoDetectChanges();
    const mounted = harness.routeNativeElement;
    expectRenderedLegalContent(mounted, component, en);

    await firstValueFrom(zone.run(() => translate.use('de')));
    await harness.fixture.whenStable();
    expectRenderedLegalContent(mounted, component, de);
    await firstValueFrom(zone.run(() => translate.use('en')));
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement).toBe(mounted);
    expectRenderedLegalContent(mounted, component, en);
  });

  for (const pendingLoad of [false, true]) {
    it(pendingLoad
      ? 'stops rebuilding when a pending translation completes after route destruction'
      : 'stops rebuilding after route destruction with translations already loaded', async () => {
      const translate = TestBed.inject(TranslateService);
      const zone = TestBed.inject(NgZone);
      translate.setTranslation('de', de);
      if (!pendingLoad) translate.setTranslation('en', en);
      const pendingEnglish = firstValueFrom(translate.use('en'));
      if (!pendingLoad) await pendingEnglish;
      const harness = await RouterTestingHarness.create();
      const component = await harness.navigateByUrl('/legal', LegalComponent);
      harness.fixture.autoDetectChanges();
      const mounted = harness.routeNativeElement;
      expect(mounted).toBeInstanceOf(HTMLElement);
      const contentBeforeDestroy = component.content;
      await harness.navigateByUrl('/about');
      expect(TestBed.inject(Router).url).toBe('/about');
      expect(harness.routeNativeElement).toBeInstanceOf(HTMLElement);
      expect(harness.routeNativeElement).not.toBe(mounted);
      const emitted: string[] = [];
      const events = translate.onLangChange.subscribe(event => emitted.push(event.lang));
      const instant = vi.spyOn(translate, 'instant');
      try {
        if (pendingLoad) {
          zone.run(() => loader.resolve('en', en));
          await pendingEnglish;
        } else {
          await firstValueFrom(zone.run(() => translate.use('de')));
        }
        await harness.fixture.whenStable();
        expect(emitted).toEqual([pendingLoad ? 'en' : 'de']);
        expect(component.content).toBe(contentBeforeDestroy);
        const legalCalls = instant.mock.calls.filter(([key]) =>
          key === 'LEGAL NOTICE' || key === 'LEGAL DEFAULT MESSAGE' || key === 'LEGAL EDIT HINT');
        expect(legalCalls).toEqual([]);
      } finally {
        events.unsubscribe();
        instant.mockRestore();
      }
    });
  }
});
