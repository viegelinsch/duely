import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateLoader, TranslateService, provideTranslateService } from '@ngx-translate/core';
import { NgZone, provideZoneChangeDetection } from '@angular/core';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, TestRequest, provideHttpClientTesting } from '@angular/common/http/testing';
import { Observable, Subject, firstValueFrom } from 'rxjs';
import { routes } from '../app.routes';
import en from '../../assets/i18n/en.json';
import de from '../../assets/i18n/de.json';

import { LegalComponent } from './legal.component';
import { LEGAL_NOTICE_SOURCE } from './legal-notice.service';


describe('LegalComponent', () => {
  let component: LegalComponent;
  let fixture: ComponentFixture<LegalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ LegalComponent ],
      providers: [ provideTranslateService(), provideHttpClient(), provideHttpClientTesting() ]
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
        provideHttpClient(),
        provideHttpClientTesting(),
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

/**
 * KL41: the operator's notice is a runtime file, not a build-time value.
 *
 * These cases hold the promises the page makes around that file. It renders the
 * shipped placeholder first, so a slow or absent file never blanks the page; it
 * replaces the body when the file is readable; and every shape of absence - a
 * 404, the server's HTML fallback page, malformed JSON, blanks - leaves the
 * placeholder standing. One case drives markup through the page to show the
 * fragment is sanitised rather than trusted.
 */
describe('LegalComponent published legal notice', () => {

  const published = JSON.stringify({
    en: '<p class="kl41-en">Published English notice</p>',
    de: '<p class="kl41-de">Veröffentlichter deutscher Hinweis</p>'
  });

  async function mount(language: 'en' | 'de'): Promise<ComponentFixture<LegalComponent>> {
    await TestBed.configureTestingModule({
      imports: [ LegalComponent ],
      providers: [
        provideZoneChangeDetection(),
        provideTranslateService(),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', en);
    translate.setTranslation('de', de);
    await firstValueFrom(translate.use(language));
    const fixture = TestBed.createComponent(LegalComponent);
    fixture.detectChanges();
    return fixture;
  }

  async function settle(fixture: ComponentFixture<LegalComponent>): Promise<void> {
    // The service resolves through a promise chain, so drain the microtasks
    // before asking the fixture to paint.
    for (let tick = 0; tick < 4; tick++) await Promise.resolve();
    fixture.detectChanges();
    await fixture.whenStable();
  }

  it('shows the placeholder first and then the published notice, hint included and gone', async () => {
    const fixture = await mount('en');
    const http = TestBed.inject(HttpTestingController);
    // Before the file answers, the page is byte-identical to the shipped state.
    expect(fixture.componentInstance.content).toBe(assembledLegalContent(en));

    const request = http.expectOne(LEGAL_NOTICE_SOURCE);
    expect(request.request.method).toBe('GET');
    expect(request.request.responseType).toBe('text');
    request.flush(published);
    await settle(fixture);

    expect(fixture.componentInstance.content)
      .toBe(`<h1>${en['LEGAL NOTICE']}</h1>\n    <p class="kl41-en">Published English notice</p>`);
    expect(fixture.componentInstance.content).not.toContain(en['LEGAL EDIT HINT']);
    const mounted = fixture.nativeElement as HTMLElement;
    expect(mounted.querySelector('#main-rectangle h1')?.textContent).toBe(en['LEGAL NOTICE']);
    expect(mounted.querySelector('#main-rectangle .kl41-en')?.textContent).toBe('Published English notice');
  });

  it('re-selects the published language without asking for the file twice', async () => {
    const fixture = await mount('en');
    const http = TestBed.inject(HttpTestingController);
    http.expectOne(LEGAL_NOTICE_SOURCE).flush(published);
    await settle(fixture);
    expect(fixture.componentInstance.content).toContain('class="kl41-en"');

    await firstValueFrom(TestBed.inject(TranslateService).use('de'));
    await settle(fixture);

    expect(fixture.componentInstance.content)
      .toBe(`<h1>${de['LEGAL NOTICE']}</h1>\n    <p class="kl41-de">Veröffentlichter deutscher Hinweis</p>`);
    http.expectNone(LEGAL_NOTICE_SOURCE);
  });

  it('uses the only published language when the active one is absent', async () => {
    const fixture = await mount('en');
    TestBed.inject(HttpTestingController).expectOne(LEGAL_NOTICE_SOURCE)
      .flush(JSON.stringify({de: '<p class="kl41-only-de">Nur Deutsch</p>'}));
    await settle(fixture);

    const mounted = fixture.nativeElement as HTMLElement;
    expect(mounted.querySelector('#main-rectangle h1')?.textContent).toBe(en['LEGAL NOTICE']);
    expect(mounted.querySelector('#main-rectangle .kl41-only-de')?.textContent).toBe('Nur Deutsch');
  });

  const unreadable: [string, (request: TestRequest) => void][] = [
    ['a 404', request => request.flush('', {status: 404, statusText: 'Not Found'})],
    ['the HTML fallback page', request => request.flush(
      '<!doctype html><html lang="en"><head><title>Duely</title></head><body><app-root></app-root></body></html>')],
    ['malformed JSON', request => request.flush('{"en": "<p>truncated')],
    ['a top-level array', request => request.flush('["<p>not a locale map</p>"]')],
    ['only blank fragments', request => request.flush('{"en": "   ", "de": ""}')]
  ];
  for (const [shape, answer] of unreadable) {
    it(`keeps the shipped placeholder when the file is ${shape}`, async () => {
      const fixture = await mount('en');
      answer(TestBed.inject(HttpTestingController).expectOne(LEGAL_NOTICE_SOURCE));
      await settle(fixture);
      expect(fixture.componentInstance.content).toBe(assembledLegalContent(en));
      expect((fixture.nativeElement as HTMLElement).querySelector('#main-rectangle h1')?.textContent)
        .toBe(en['LEGAL NOTICE']);
    });
  }

  it('neutralises script, event handlers and javascript: URLs while keeping harmless markup', async () => {
    // The fixture uses classes because the sanitizer strips `id`, `data-*` and
    // `style` attributes: only its allowlist survives. What it strips is the
    // measurement this case states.
    const hostile = JSON.stringify({en:
      '<p class="kl41-kept">Kept</p><b class="kl41-bold">bold</b>'
      + '<em class="kl41-styled" style="color: red">styled</em>'
      + '<script>window.kl41Script = true;</script>'
      + '<img class="kl41-image" src="/kl41-missing.png" onerror="window.kl41Handler = true">'
      + '<a class="kl41-link" href="javascript:window.kl41Link = true;">link</a>'
      + '<style>#main-rectangle { display: none; }</style>'});
    const fixture = await mount('en');
    TestBed.inject(HttpTestingController).expectOne(LEGAL_NOTICE_SOURCE).flush(hostile);
    await settle(fixture);

    const mounted = fixture.nativeElement as HTMLElement;
    expect(mounted.querySelector('#main-rectangle .kl41-kept')?.textContent).toBe('Kept');
    expect(mounted.querySelector('#main-rectangle .kl41-bold')?.textContent).toBe('bold');
    expect(mounted.querySelectorAll('#main-rectangle script')).toHaveLength(0);
    expect(mounted.querySelectorAll('#main-rectangle style')).toHaveLength(0);
    expect(mounted.querySelectorAll('#main-rectangle [onerror]')).toHaveLength(0);
    expect(mounted.querySelectorAll('#main-rectangle [href^="javascript:"]')).toHaveLength(0);
    expect(mounted.querySelector('#main-rectangle .kl41-styled')?.getAttribute('style')).toBeNull();
    // The removed stylesheet is not reproduced as visible text either.
    expect(mounted.querySelector('#main-rectangle')?.textContent).not.toContain('display: none');
  });

  it('ignores a notice that arrives after the route is gone', async () => {
    const fixture = await mount('en');
    const request = TestBed.inject(HttpTestingController).expectOne(LEGAL_NOTICE_SOURCE);
    const instant = vi.spyOn(TestBed.inject(TranslateService), 'instant');
    const before = fixture.componentInstance.content;
    fixture.destroy();
    request.flush(published);
    // Drain the promise chain without the destroyed fixture's stability signal.
    for (let tick = 0; tick < 4; tick++) await Promise.resolve();

    expect(fixture.componentInstance.content).toBe(before);
    const legalCalls = instant.mock.calls.filter(([key]) =>
      key === 'LEGAL NOTICE' || key === 'LEGAL DEFAULT MESSAGE' || key === 'LEGAL EDIT HINT');
    expect(legalCalls).toEqual([]);
    instant.mockRestore();
  });
});
