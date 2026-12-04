import { ComponentFixture, TestBed, inject } from '@angular/core/testing';
import { CreatorComponent } from './creator.component';
import { StorageService } from '../storage/storage.service';
import { selectStorageService } from '../storage/storage.factory';
import { AppointmentsService } from './appointments.service';
import { TranslateLoader, TranslateService, provideTranslateService } from '@ngx-translate/core';
import { AppointmentFormComponent } from './appointment-form/appointment-form.component';
import { RecurringSettingsComponent } from './appointment-form/recurring-settings/recurring-settings.component';
import { AlarmSettingsComponent } from './appointment-form/alarm-settings/alarm-settings.component';
import { AdvancedSettingsComponent } from './appointment-form/advanced-settings/advanced-settings.component';
import { ReactiveFormsModule } from '@angular/forms';
import { NgZone, provideZoneChangeDetection } from '@angular/core';
import { By } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { Observable, Subject, firstValueFrom } from 'rxjs';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app.routes';
import { AutoRedirectGuard } from '../auto-redirect.guard';
import type { Appointment } from './appointment';
import { stubBrowserDownload, type DownloadProbe } from '../storage/browser-download.testing';
import { WebStorageService } from '../storage/web-storage.service';
import { provideDuelyIcons } from '../shared/icons/icon.provider';
import { provideTestUi5Runtime } from '../shared/ui5-date-picker/ui5-date-picker.testing';
import { ui5DateTimeText } from '../shared/ui5-date-picker/ui5-date-picker.component';
import { HolidayCatalogueUnavailable, loadHolidayCatalogue } from '../DatesAndCollisions/holiday-catalogue';
import en from '../../assets/i18n/en.json';
import de from '../../assets/i18n/de.json';

// Observe the download boundary through the browser primitives it uses; generation
// and saveText stay real (KL31). Async helpers use function declarations to preserve
// the established Vitest hoisting seam.

function readText(file: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === 'string') resolve(reader.result);
            else reject(new Error('Expected text from FileReader'));
        };
        reader.onerror = () => reject(reader.error ?? new Error('FileReader failed'));
        reader.readAsText(file);
    });
}

describe('CreatorComponent', () => {
    let component: CreatorComponent;
    let fixture: ComponentFixture<CreatorComponent>;
    let downloads: DownloadProbe;

    let previousSettings: string | null;

    beforeEach(() => configure());

    async function configure(): Promise<void> {
        // KL16: the creator route resolves the catalogue before it activates,
        // so the suite resolves it before building the component. This is an
        // awaited setup call rather than `beforeAll` on purpose: in this build
        // a `beforeAll` next to the file's hoisted `vi.mock` makes the bundler
        // emit the spec inside a lazy CommonJS wrapper, and Vitest then refuses
        // the hoisted calls ("defined outside of the module's top level scope").
        await loadHolidayCatalogue();
        previousSettings = localStorage.getItem('settings');
        localStorage.removeItem('settings');
        downloads = stubBrowserDownload();
        await TestBed.configureTestingModule({
            imports: [ReactiveFormsModule, CreatorComponent,
                AppointmentFormComponent, AdvancedSettingsComponent, AlarmSettingsComponent,
                RecurringSettingsComponent],
            providers: [provideTestUi5Runtime(), provideZoneChangeDetection(), provideHttpClient(),
                provideDuelyIcons(), provideTranslateService(), AppointmentsService,
                { provide: StorageService, useFactory: selectStorageService }]
        }).compileComponents();
        const translate = TestBed.inject(TranslateService);
        translate.setTranslation('en', en);
        await firstValueFrom(translate.use('en'));
        fixture = TestBed.createComponent(CreatorComponent);
        component = fixture.componentInstance;
        fixture.autoDetectChanges();
        await fixture.whenStable();
    }

    afterEach(() => {
        downloads.restore();
        vi.restoreAllMocks();
        if (previousSettings === null) localStorage.removeItem('settings');
        else localStorage.setItem('settings', previousSettings);
    });

    it('should be created', inject([AppointmentsService, StorageService, TranslateService], () => {
        expect(component).toBeTruthy();
    }));

    it('should start with 1 appointment', () => verifyInitialAppointment());

    async function verifyInitialAppointment(): Promise<void> {
        await fixture.whenStable();
        expect(component.appointments).not.toBeUndefined();
        expect(component.appointments.length).toEqual(1);
        expect((fixture.nativeElement as HTMLElement).querySelector('input[formControlName="summary"]')).toBeInstanceOf(HTMLInputElement);
    }

    it('should call saveText and getICalString if input is valid', () => verifyValidExport());
    it('refuses an invalid form inline, focuses the field to fix and saves nothing', () => verifyInvalidExport(''));
    it('rejects a rendered title longer than 25 characters after valid input', () => verifyInvalidExport('x'.repeat(26)));

    function appointmentForm(): AppointmentFormComponent {
        const child = fixture.debugElement.query(By.directive(AppointmentFormComponent));
        expect(child).toBeTruthy();
        return child.componentInstance as AppointmentFormComponent;
    }

    function serviceAtCreator(): AppointmentsService {
        const service = fixture.debugElement.injector.get(AppointmentsService);
        expect(service).not.toBe(TestBed.inject(AppointmentsService));
        expect(component.appointments).toBe(service.events);
        expect(service.events).toHaveLength(1);
        expect(appointmentForm().appointment).toBe(service.events[0]);
        return service;
    }

    async function edit(selector: string, value: string): Promise<void> {
        const element = (fixture.nativeElement as HTMLElement).querySelector<HTMLInputElement | HTMLTextAreaElement>(selector);
        expect(element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement).toBe(true);
        if (!element) throw new Error('Missing rendered edit control: ' + selector);
        element.value = value;
        TestBed.inject(NgZone).run(() => {
            element.dispatchEvent(new Event('input', { bubbles: true }));
            element.dispatchEvent(new Event('change', { bubbles: true }));
            element.dispatchEvent(new Event('blur'));
        });
        await fixture.whenStable();
        expect(element.value).toBe(value);
    }

    async function editStartDate(value: string): Promise<void> {
        await fixture.whenStable();
        const picker = (fixture.nativeElement as HTMLElement).querySelector('ui5-datetime-picker');
        if (!picker) throw new Error('Missing UI5 start-date/time control');
        const text = ui5DateTimeText(new Date(value + 'T09:00:00Z'), 'en');
        TestBed.inject(NgZone).run(() => picker.dispatchEvent(new CustomEvent('change', {
            detail: { value: text, valid: true }
        })));
        await fixture.whenStable();
    }

    async function editPicker(selector: string, value: string): Promise<void> {
        await fixture.whenStable();
        const picker = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement & { value: string }>(selector);
        if (!picker) throw new Error('Missing UI5 control: ' + selector);
        picker.value = value;
        TestBed.inject(NgZone).run(() => picker.dispatchEvent(new CustomEvent('change', { detail: { value, valid: true } })));
        await fixture.whenStable();
    }

    async function fillValidForm(): Promise<void> {
        const service = serviceAtCreator();
        await edit('input[formControlName="summary"]', 'KL06 export guard');
        await edit('input[formControlName="location"]', 'Braunschweig');
        await edit('textarea[formControlName="description"]', 'Created through real form.');
        await editStartDate('2032-04-05');
        await editPicker('[formGroupName="end"] ui5-datetime-picker', '04/05/2032, 10:00:00 AM');
        const form = appointmentForm().appointmentForm;
        expect(form.valid).toBe(true);
        expect(form.get('summary')?.value).toBe('KL06 export guard');
        expect(form.get('start.dateTime')?.value).toEqual(new Date('2032-04-05T09:00:00Z'));
        expect(form.get('end.dateTime')?.value).toEqual(new Date('2032-04-05T10:00:00Z'));
        expect(service.events[0].valid).toEqual([true, true, true, true]);
        expect(service.events[0].summary).toBe('KL06 export guard');
        expect(service.events[0].location).toBe('Braunschweig');
        expect(service.events[0].start.toISOString()).toBe('2032-04-05T09:00:00.000Z');
        expect(service.events[0].end?.toISOString()).toBe('2032-04-05T10:00:00.000Z');
        expect(downloads.files).toHaveLength(0);
    }

    function validationCard(): HTMLElement | null {
        return (fixture.nativeElement as HTMLElement)
            .querySelector<HTMLElement>('[data-identifier="validation-blocked"]');
    }

    async function clickGenerate(): Promise<void> {
        const button = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('#generate-ical-btn');
        expect(button).toBeInstanceOf(HTMLButtonElement);
        expect(button?.textContent).toContain(en['SAVE CALENDAR DATA']);
        TestBed.inject(NgZone).run(() => button?.click());
        await fixture.whenStable();
    }

    async function verifyValidExport(): Promise<void> {
        await fillValidForm();
        const service = serviceAtCreator();
        const storage = fixture.debugElement.injector.get(StorageService);
        expect(storage).toBe(component.storage);
        expect(storage).toBeInstanceOf(WebStorageService);
        const saveTextSpy = vi.spyOn(storage, 'saveText');
        const getICalSpy = vi.spyOn(service, 'getICalString');
        const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => undefined);
        await clickGenerate();
        expect(alertSpy).not.toHaveBeenCalled();
        expect(getICalSpy).toHaveBeenCalledTimes(1);
        expect(saveTextSpy).toHaveBeenCalledTimes(1);
        expect(downloads.files).toHaveLength(1);
        const [text, filename, title] = saveTextSpy.mock.calls[0];
        expect(filename).toBeUndefined();
        // KL33: the desktop save dialogue carries the localized action as its title.
        expect(title).toBe(en['SAVE CALENDAR DATA']);
        const [file] = downloads.files;
        expect(file).toBeInstanceOf(File);
        expect(file.name).toBe('duely.ics');
        expect(file.type).toBe('text/calendar');
        expect(await readText(file)).toBe(text);
        const lines = text.replace(/\r?\n[ \t]/g, '').split(/\r?\n/);
        expect(lines).toContain('BEGIN:VCALENDAR');
        expect(lines).toContain('END:VCALENDAR');
        expect(lines.filter(line => line === 'BEGIN:VEVENT')).toHaveLength(1);
        expect(lines.filter(line => line === 'END:VEVENT')).toHaveLength(1);
        expect(lines).toContain('SUMMARY:KL06 export guard');
        expect(lines).toContain('LOCATION:Braunschweig');
        expect(lines).toContain('DESCRIPTION:Created through real form.');
        expect(lines).toContain('DTSTART;TZID=Europe/Berlin:20320405T090000');
        expect(lines).toContain('DTEND;TZID=Europe/Berlin:20320405T100000');
        expect(lines).toContain('STATUS:CONFIRMED');
        expect(lines).toContain('X-WR-CALNAME:Duely');
        expect(lines.filter(line => line.startsWith('RRULE:'))).toEqual([]);
        expect(lines.filter(line => line.startsWith('EXDATE'))).toEqual([]);
        expect(service.getCollisions()).toEqual([]);
        expect(component.collisions).toEqual([]);
    }

    async function verifyInvalidExport(summary: string): Promise<void> {
        await fillValidForm();
        await edit('input[formControlName="summary"]', summary);
        const form = appointmentForm().appointmentForm;
        const service = serviceAtCreator();
        expect(form.get('summary')?.hasError(summary === '' ? 'required' : 'maxlength')).toBe(true);
        expect(form.valid).toBe(false);
        expect(service.events[0].summary).toBe(summary);
        expect(service.events[0].valid?.[0]).toBe(false);
        const saveTextSpy = vi.spyOn(component.storage, 'saveText');
        const getICalSpy = vi.spyOn(service, 'getICalString');
        const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => undefined);
        const summaryInput = (fixture.nativeElement as HTMLElement)
            .querySelector<HTMLInputElement>('input[formControlName="summary"]');
        await clickGenerate();
        // KL32: the refusal is an inline alert card, not a blocking dialog, and
        // focus lands on the control that has to be fixed.
        expect(alertSpy).not.toHaveBeenCalled();
        expect(component.validationBlocked).toBe(true);
        expect(validationCard()?.getAttribute('role')).toBe('alert');
        expect(validationCard()?.textContent).toContain(en['INVALID INPUTS']);
        expect(document.activeElement).toBe(summaryInput);
        expect(saveTextSpy).not.toHaveBeenCalled();
        expect(getICalSpy).not.toHaveBeenCalled();
        expect(downloads.files).toHaveLength(0);
        // A second refused attempt keeps one card, refocuses the field and still saves nothing.
        await clickGenerate();
        expect((fixture.nativeElement as HTMLElement).querySelectorAll('[data-identifier="validation-blocked"]')).toHaveLength(1);
        expect(document.activeElement).toBe(summaryInput);
        expect(downloads.files).toHaveLength(0);
        // Fixing the only invalid field clears the card and lets the export run.
        await edit('input[formControlName="summary"]', 'Recovered title');
        await clickGenerate();
        expect(component.validationBlocked).toBe(false);
        expect(validationCard()).toBeNull();
        expect(downloads.files).toHaveLength(1);
    }

    async function verifyCatalogueUnavailable(): Promise<void> {
        await fillValidForm();
        const service = serviceAtCreator();
        // The route guard loads the chunk before this component exists, so a
        // missing catalogue at export time is a failed load. Simulate it at the
        // exact seam the component reads: the serialiser.
        vi.spyOn(service, 'getICalString').mockImplementation(() => {
            throw new HolidayCatalogueUnavailable();
        });
        const saveTextSpy = vi.spyOn(component.storage, 'saveText');
        const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => undefined);
        await clickGenerate();
        expect(alertSpy).not.toHaveBeenCalled();
        // KL32: an export-plan blocker is not a validation blocker.
        expect(component.validationBlocked).toBe(false);
        expect(validationCard()).toBeNull();
        expect(saveTextSpy).not.toHaveBeenCalled();
        expect(downloads.files).toHaveLength(0);
        expect(component.exportIssues).toEqual([{code: 'CATALOGUE_UNAVAILABLE', appointment: 0}]);
        const issues = (fixture.nativeElement as HTMLElement).querySelector('[data-identifier="export-issues"]');
        expect(issues?.textContent).toContain(en['EXPORT ISSUE CATALOGUE_UNAVAILABLE']);
        expect(issues?.textContent).not.toContain(en['APPOINTMENT'] + ' 1:');
    }

    it('refuses the whole download and names the cause when the holiday catalogue chunk is missing',
        () => verifyCatalogueUnavailable());

    it('reports a refused desktop save in the export card instead of an appointment',
        () => verifySaveFailed());

    /**
     * KL33: the desktop build writes through the main process, so a refused
     * write rejects. It is reported in the same card as a blocked export, is
     * not attributed to an appointment, and leaves the collisions alone.
     */
    async function verifySaveFailed(): Promise<void> {
        await fillValidForm();
        const service = serviceAtCreator();
        const getICalSpy = vi.spyOn(service, 'getICalString');
        // The build under test selects the web service, but both services share
        // the one save boundary, so a rejection at that seam is the desktop answer.
        vi.spyOn(component.storage, 'saveText').mockRejectedValue(new Error('duely: the file could not be written'));
        await clickGenerate();
        expect(getICalSpy).toHaveBeenCalledTimes(1);
        expect(component.validationBlocked).toBe(false);
        expect(component.exportIssues).toEqual([{code: 'SAVE_FAILED', appointment: 0}]);
        const issues = (fixture.nativeElement as HTMLElement).querySelector('[data-identifier="export-issues"]');
        expect(issues?.getAttribute('role')).toBe('alert');
        expect(issues?.textContent).toContain(en['EXPORT ISSUE SAVE_FAILED']);
        expect(issues?.textContent).not.toContain(en['APPOINTMENT'] + ' 1:');
        expect(downloads.files).toHaveLength(0);
        expect(component.collisions).toEqual([]);
    }

    it('preserves shared appointments through add remove collapse and reopen', () => verifyListEvents());
    it('keeps the survivors open and their own data when a middle appointment is removed', () => verifySurvivorRemoval());
    it('returns focus to the previous card when the last appointment is removed', () => verifyLastRemovalFocus());
    it('opens every card it did not add itself', () => verifyLoadedCardsAreOpen());
    it('keeps time entry on the approved UI5 control instead of a native time input', () => verifyRetainedTimeControl());
    it('refreshes recurrence labels and keeps the saved UNTIL independent of the end date', () => verifyRecurrenceUpdates());
    it('preserves rendered alarm edits export and removal across reopen', () => verifyAlarms());
    it('renders real exclusion collisions and edited debug JSON after generation', () => verifyCollisions());
    it('exports rendered advanced status timezone and all-day controls', () => verifyAdvanced());

    async function clickRendered(selector: string): Promise<void> {
        const element = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>(selector);
        expect(element).toBeInstanceOf(HTMLElement);
        TestBed.inject(NgZone).run(() => element?.click());
        await fixture.whenStable();
    }

    async function chooseNative(selector: string, value: string): Promise<void> {
        const element = (fixture.nativeElement as HTMLElement).querySelector<HTMLSelectElement>(selector);
        expect(element).toBeInstanceOf(HTMLSelectElement);
        if (!element) throw new Error('Missing native select: ' + selector);
        expect([...element.options].map(option => option.value)).toContain(value);
        element.value = value;
        TestBed.inject(NgZone).run(() => element.dispatchEvent(new Event('change', { bubbles: true })));
        await fixture.whenStable();
        expect(element.value).toBe(value);
    }

    async function downloadedLines(): Promise<string[]> {
        downloads.reset();
        const alert = vi.spyOn(window, 'alert').mockImplementation(() => undefined);
        await clickGenerate();
        expect(alert).not.toHaveBeenCalled();
        expect(downloads.files).toHaveLength(1);
        const [file] = downloads.files;
        expect(file.name).toBe('duely.ics');
        expect(file.type).toBe('text/calendar');
        return (await readText(file)).replace(/\r?\n[ \t]/g, '').split(/\r?\n/);
    }

    async function verifyListEvents(): Promise<void> {
        await fillValidForm();
        const service = serviceAtCreator();
        const shared = service.events;
        const first = shared[0];
        const originalForm = appointmentForm();
        await clickRendered('[data-identifier="hide-full-appointment-form"]');
        expect((fixture.nativeElement as HTMLElement).querySelector('rac-appointment-form')).toBeNull();
        expect(component.visible[0]).toBe(false);
        await clickRendered('[data-identifier="hide-full-appointment-form"]');
        expect(appointmentForm()).not.toBe(originalForm);
        expect(appointmentForm().appointment).toBe(first);
        expect((fixture.nativeElement as HTMLElement).querySelector<HTMLInputElement>('input[formControlName="summary"]')?.value).toBe('KL06 export guard');
        await clickRendered('#add-appointment-btn');
        expect(component.appointments).toBe(shared);
        expect(shared).toHaveLength(2);
        expect((fixture.nativeElement as HTMLElement).querySelectorAll('rac-appointment-form')).toHaveLength(2);
        expect([...((fixture.nativeElement as HTMLElement).querySelectorAll('h2'))].map(item => item.textContent?.trim())).toEqual([en.APPOINTMENT + ' 1', en.APPOINTMENT + ' 2']);
        const remove = (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('[data-identifier="remove-appointment-btn"]');
        expect(remove).toHaveLength(2);
        TestBed.inject(NgZone).run(() => remove[1].click());
        await fixture.whenStable();
        expect(component.appointments).toBe(shared);
        expect(shared).toEqual([first]);
        expect((fixture.nativeElement as HTMLElement).querySelectorAll('rac-appointment-form')).toHaveLength(1);
        expect((fixture.nativeElement as HTMLElement).querySelector('[data-identifier="remove-appointment-btn"]')).toBeNull();
        expect(appointmentForm().appointment).toBe(first);
        expect(await downloadedLines()).toContain('SUMMARY:KL06 export guard');
    }

    function toggleButtons(): HTMLButtonElement[] {
        return [...(fixture.nativeElement as HTMLElement)
            .querySelectorAll<HTMLButtonElement>('[data-identifier="hide-full-appointment-form"]')];
    }

    function renderedSummaries(): string[] {
        return [...(fixture.nativeElement as HTMLElement)
            .querySelectorAll<HTMLInputElement>('input[formControlName="summary"]')]
            .map(input => input.value);
    }

    /** Types into the summary of one rendered card, not into the first one. */
    async function setSummaryAt(index: number, value: string): Promise<void> {
        const input = (fixture.nativeElement as HTMLElement)
            .querySelectorAll<HTMLInputElement>('input[formControlName="summary"]')[index];
        expect(input).toBeInstanceOf(HTMLInputElement);
        input.value = value;
        TestBed.inject(NgZone).run(() => input.dispatchEvent(new Event('input', {bubbles: true})));
        await fixture.whenStable();
        expect(input.value).toBe(value);
    }

    /** Clicks the remove button of one rendered card, as the user does. */
    async function removeAt(index: number): Promise<void> {
        const button = (fixture.nativeElement as HTMLElement)
            .querySelectorAll<HTMLButtonElement>('[data-identifier="remove-appointment-btn"]')[index];
        expect(button).toBeInstanceOf(HTMLButtonElement);
        TestBed.inject(NgZone).run(() => button.click());
        await fixture.whenStable();
    }

    /**
     * KL29: removal is a slice of two index-aligned arrays, so the survivors
     * must keep both their expansion and the model they were rendered from.
     */
    async function verifySurvivorRemoval(): Promise<void> {
        await fillValidForm();
        const service = serviceAtCreator();
        const shared = service.events;
        const first = shared[0];
        await clickRendered('#add-appointment-btn');
        await clickRendered('#add-appointment-btn');
        expect(shared).toHaveLength(3);
        await setSummaryAt(1, 'Second appointment');
        await setSummaryAt(2, 'Third appointment');
        const third = shared[2];
        // Every card starts open, so an accidental collapse would be visible.
        expect(component.visible).toEqual([true, true, true]);
        expect((fixture.nativeElement as HTMLElement).querySelectorAll('rac-appointment-form')).toHaveLength(3);

        // 1) Remove the middle card: both survivors stay open with their own data.
        await removeAt(1);

        // The service splices the shared array in place; no card works on a copy.
        expect(component.appointments).toBe(shared);
        expect(shared).toEqual([first, third]);
        expect(component.visible).toEqual([true, true]);
        expect((fixture.nativeElement as HTMLElement).querySelectorAll('rac-appointment-form')).toHaveLength(2);
        expect(toggleButtons().map(button => button.getAttribute('aria-expanded'))).toEqual(['true', 'true']);
        // Reused views re-hydrate from the model they were handed, so a survivor
        // never shows the removed card's text or keeps its controls.
        expect(renderedSummaries()).toEqual(['KL06 export guard', 'Third appointment']);
        const forms = fixture.debugElement.queryAll(By.directive(AppointmentFormComponent));
        expect((forms[0].componentInstance as AppointmentFormComponent).appointment).toBe(first);
        expect((forms[1].componentInstance as AppointmentFormComponent).appointment).toBe(third);
        // The removed card took its own trigger out of the DOM, so focus lands
        // on the card that took the freed position.
        expect(document.activeElement).toBe(toggleButtons()[1]);

        // 2) A collapsed card stays collapsed when its neighbour is removed: the
        //    state array is cut at the removed position, not shifted as a whole.
        await clickRendered('[data-identifier="hide-full-appointment-form"]');
        expect(component.visible).toEqual([false, true]);
        expect((fixture.nativeElement as HTMLElement).querySelectorAll('rac-appointment-form')).toHaveLength(1);
        await removeAt(0);
        expect(service.events).toEqual([third]);
        expect(component.visible).toEqual([true]);
        expect((fixture.nativeElement as HTMLElement).querySelectorAll('rac-appointment-form')).toHaveLength(1);
        expect(renderedSummaries()).toEqual(['Third appointment']);

        // Only the survivor is exported.
        const lines = await downloadedLines();
        expect(lines).toContain('SUMMARY:Third appointment');
        expect(lines).not.toContain('SUMMARY:KL06 export guard');
    }

    /** KL29: the last card has no successor, so focus walks back one card. */
    async function verifyLastRemovalFocus(): Promise<void> {
        await fillValidForm();
        const service = serviceAtCreator();
        const first = service.events[0];
        await clickRendered('#add-appointment-btn');
        expect(component.visible).toEqual([true, true]);
        await removeAt(1);
        expect(service.events).toEqual([first]);
        expect(component.visible).toEqual([true]);
        expect(toggleButtons()).toHaveLength(1);
        expect(document.activeElement).toBe(toggleButtons()[0]);
        expect((fixture.nativeElement as HTMLElement).querySelector('[data-identifier="remove-appointment-btn"]')).toBeNull();
    }

    /** KL29: a card that was loaded rather than added still gets its state. */
    async function verifyLoadedCardsAreOpen(): Promise<void> {
        const service = serviceAtCreator();
        service.events.push(service.defaultAppointment());
        expect(component.visible).toEqual([true]);
        await component.getAppointments();
        await fixture.whenStable();
        expect(component.visible).toEqual([true, true]);
        expect((fixture.nativeElement as HTMLElement).querySelectorAll('rac-appointment-form')).toHaveLength(2);
    }

    /**
     * KL30: the time picker is retained, not replaced.
     *
     * The parked ngx-mat-timepicker decision is superseded by that retention
     * decision, so the control the app actually mounts is pinned here: a change
     * back to a native time input has to delete this spec instead of quietly
     * swapping the control, and the all-day switch must keep using the
     * date-only control rather than a time input that ignores the mode.
     */
    async function verifyRetainedTimeControl(): Promise<void> {
        const host = fixture.nativeElement as HTMLElement;
        const start = host.querySelector('[formGroupName="start"]');
        const end = host.querySelector('[formGroupName="end"]');
        expect(start?.querySelector('ui5-datetime-picker')).toBeInstanceOf(HTMLElement);
        expect(end?.querySelector('ui5-datetime-picker')).toBeInstanceOf(HTMLElement);
        expect(host.querySelector('input[type="time"], input[type="datetime-local"]')).toBeNull();

        await clickRendered('input[formControlName="allDay"]');
        expect(start?.querySelector('ui5-date-picker')).toBeInstanceOf(HTMLElement);
        expect(start?.querySelector('ui5-datetime-picker')).toBeNull();

        await clickRendered('input[formControlName="allDay"]');
        expect(start?.querySelector('ui5-datetime-picker')).toBeInstanceOf(HTMLElement);
        expect(host.querySelector('input[type="time"], input[type="datetime-local"]')).toBeNull();
    }

    async function verifyRecurrenceUpdates(): Promise<void> {
        await fillValidForm();
        await clickRendered('[data-identifier="expand-recurring"]');
        await chooseNative('[data-identifier="recurrence-selectbox"]', 'MONTHLY');
        expect((fixture.nativeElement as HTMLElement).querySelector('mat-radio-button[value="MONTH"]')?.textContent?.trim()).toBe(en.EVERY + ' 5. ' + en['OF THE MONTH']);
        await editStartDate('2032-04-06');
        expect((fixture.nativeElement as HTMLElement).querySelector('mat-radio-button[value="MONTH"]')?.textContent?.trim()).toBe(en.EVERY + ' 6. ' + en['OF THE MONTH']);
        await chooseNative('[data-identifier="recurrence-selectbox"]', 'DAILY');
        await clickRendered('mat-radio-button[value="UNTIL"] input');
        await editPicker('rac-ui5-date-picker[formControlName="untilDate"] ui5-date-picker', '04/07/2032');
        expect(serviceAtCreator().events[0].recurringSettings?.untilDate).toBe('2032-04-07');
        await editPicker('[formGroupName="end"] ui5-datetime-picker', '04/08/2032, 10:00:00 AM');
        // KL10: the end date no longer rewrites the stored cutoff. The inclusive
        // final day stays what the user chose in the recurrence form (D5/D13).
        expect(serviceAtCreator().events[0].recurringSettings?.untilDate).toBe('2032-04-07');
        expect((fixture.nativeElement as HTMLElement).querySelector<HTMLElement & { value: string }>('rac-ui5-date-picker[formControlName="untilDate"] ui5-date-picker')?.value).toBe('04/07/2032');
        expect(appointmentForm().recurring.recurringForm.get('untilDate')?.value).toEqual(new Date(2032, 3, 7));
        expect(serviceAtCreator().events[0].valid).toEqual([true, true, true, true]);
    }

    async function verifyAlarms(): Promise<void> {
        await fillValidForm();
        await clickRendered('[data-identifier="add-alarm-button"]');
        const alarm = fixture.debugElement.query(By.directive(AlarmSettingsComponent)).componentInstance as AlarmSettingsComponent;
        expect(alarm.alarms).toBe(serviceAtCreator().events[0].alarms);
        expect(alarm.alarms).toHaveLength(1);
        await edit('rac-alarm-settings input[formControlName="triggerDelay"]', '15');
        await edit('rac-alarm-settings input[formControlName="description"]', 'I4 reminder');
        expect(alarm.alarms[0].triggerDelay).toBe(15);
        expect(alarm.alarms[0].trigger).toEqual(new Date('2032-04-05T08:45:00.000Z'));
        await clickRendered('[data-identifier="hide-full-appointment-form"]');
        await clickRendered('[data-identifier="hide-full-appointment-form"]');
        expect((fixture.nativeElement as HTMLElement).querySelector<HTMLInputElement>('rac-alarm-settings input[formControlName="description"]')?.value).toBe('I4 reminder');
        const lines = await downloadedLines();
        expect(lines).toContain('BEGIN:VALARM');
        expect(lines).toContain('ACTION:DISPLAY');
        expect(lines).toContain('TRIGGER;VALUE=DATE-TIME:20320405T084500Z');
        expect(lines).toContain('DESCRIPTION:I4 reminder');
        await clickRendered('[data-identifier="remove-alarm-button"]');
        expect(serviceAtCreator().events[0].alarms).toEqual([]);
        expect((fixture.nativeElement as HTMLElement).querySelector('.alarm')).toBeNull();
        expect(await downloadedLines()).not.toContain('BEGIN:VALARM');
    }

    async function verifyCollisions(): Promise<void> {
        expect((fixture.nativeElement as HTMLElement).querySelector('pre')).toBeNull();
        component.storage.settings.debug = 'ACTIVATED';
        await fillValidForm();
        await clickRendered('[data-identifier="expand-recurring"]');
        await chooseNative('[data-identifier="recurrence-selectbox"]', 'DAILY');
        await clickRendered('mat-radio-button[value="COUNT"] input');
        await edit('rac-recurring-settings input[formControlName="count"]', '3');
        await clickRendered('[data-identifier="add-exclusion-button"]');
        await chooseNative('rac-recurring-settings select[formControlName="type"]', 'date');
        await editPicker('[formArrayName="exclusions"] ui5-date-picker', '04/06/2032');
        expect(serviceAtCreator().events[0].recurringSettings?.exclusions[0].date).toBe('2032-04-06');
        const lines = await downloadedLines();
        const rule = lines.find(line => line.startsWith('RRULE:'));
        expect(rule?.split(';')).toContain('COUNT=3');
        expect(rule).toContain('FREQ=DAILY');
        expect(lines.find(line => line.startsWith('EXDATE'))).toContain('20320406T090000');
        expect(component.collisions).toBe(serviceAtCreator().getCollisions());
        // KL09: the valid form is a named Europe/Berlin event at 09:00, so the
        // excluded occurrence is the real 07:00Z instant of that wall clock.
        expect(component.collisions).toEqual([{ date: new Date('2032-04-06T07:00:00.000Z'),
            reason: en['EXCLUDED BY USER'], timezone: 'Europe/Berlin' }]);
        const rows = (fixture.nativeElement as HTMLElement).querySelectorAll('table.duely-table tbody tr');
        expect(rows).toHaveLength(1);
        expect([...rows[0].querySelectorAll('td')].map(cell => cell.textContent)).toEqual(['Apr 06 2032', en['EXCLUDED BY USER']]);
        const pre = (fixture.nativeElement as HTMLElement).querySelector('pre');
        expect(pre).toBeInstanceOf(HTMLPreElement);
        expect(JSON.parse(pre?.textContent ?? 'null')).toEqual(JSON.parse(JSON.stringify(component.appointments)));
        await chooseNative('[data-identifier="recurrence-selectbox"]', 'NEVER');
        expect(await downloadedLines()).not.toContain('RRULE:FREQ=DAILY;COUNT=3');
        expect(component.collisions).toEqual([]);
        expect((fixture.nativeElement as HTMLElement).querySelector('table.duely-table')).toBeNull();
    }

    async function verifyAdvanced(): Promise<void> {
        await fillValidForm();
        await clickRendered('rac-advanced-settings .section-toggle');
        await chooseNative('rac-advanced-settings select[formControlName="status"]', 'tentative');
        await chooseNative('rac-advanced-settings select[formControlName="timezone"]', 'Europe/Berlin');
        const lines = await downloadedLines();
        expect(lines).toContain('STATUS:TENTATIVE');
        expect(lines).toContain('DTSTART;TZID=Europe/Berlin:20320405T090000');
        expect(lines).toContain('DTEND;TZID=Europe/Berlin:20320405T100000');
        await chooseNative('rac-advanced-settings select[formControlName="timezone"]', 'floating');
        await editPicker('[formGroupName="end"] ui5-datetime-picker', '04/06/2032, 10:00:00 AM');
        await clickRendered('input[formControlName="allDay"]');
        expect(serviceAtCreator().events[0].allDay).toBe(true);
        expect((fixture.nativeElement as HTMLElement).querySelector('ui5-datetime-picker')).toBeNull();
        const allDay = await downloadedLines();
        expect(allDay).toContain('DTSTART;VALUE=DATE:20320405');
        expect(allDay).toContain('DTEND;VALUE=DATE:20320406');
        await clickRendered('input[formControlName="allDay"]');
        expect(serviceAtCreator().events[0].allDay).toBe(false);
        expect((fixture.nativeElement as HTMLElement).querySelector<HTMLElement & { value: string }>('ui5-datetime-picker')?.value).toBe('04/05/2032, 09:00:00 AM');
    }
});

class DelayedCreatorTranslations implements TranslateLoader {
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

// A delayed component-local load isolates the Promise notification from RouterOutlet activation
// and translation signals. No test refreshes a view after releasing its appointment load.
describe('CreatorComponent routed startup', () => {
    let previousSettings: string | null;
    let loader: DelayedCreatorTranslations;
    let harness: RouterTestingHarness;

    beforeEach(() => {
        previousSettings = localStorage.getItem('settings');
        localStorage.setItem('settings', JSON.stringify({ language: 'en', timeZone: 'floating' }));
        loader = new DelayedCreatorTranslations();
        TestBed.configureTestingModule({
            providers: [provideTestUi5Runtime(), provideZoneChangeDetection(), provideRouter(routes), provideHttpClient(),
                provideDuelyIcons(), AutoRedirectGuard,
                provideTranslateService({ loader: { provide: TranslateLoader, useValue: loader } }),
                { provide: StorageService, useFactory: selectStorageService }]
        });
    });

    afterEach(() => {
        vi.restoreAllMocks();
        if (previousSettings === null) localStorage.removeItem('settings');
        else localStorage.setItem('settings', previousSettings);
    });

    async function settledTranslations(): Promise<void> {
        const translate = TestBed.inject(TranslateService);
        translate.setTranslation('en', en);
        translate.setTranslation('de', de);
        await firstValueFrom(translate.use('en'));
    }

    async function mount(): Promise<CreatorComponent> {
        harness = await RouterTestingHarness.create();
        harness.fixture.autoDetectChanges();
        const component = await harness.navigateByUrl('/', CreatorComponent);
        expect(TestBed.inject(Router).url).toBe('/');
        expect(harness.routeNativeElement).toBeInstanceOf(HTMLElement);
        return component;
    }

    function expectFirstForm(component: CreatorComponent, summary: string): void {
        const forms = harness.routeNativeElement?.querySelectorAll('rac-appointment-form');
        expect(forms).toHaveLength(1);
        expect(forms?.[0].querySelector<HTMLInputElement>('input[formControlName="summary"]')?.value).toBe(summary);
        expect(harness.routeDebugElement?.injector.get(AppointmentsService).events).toBe(component.appointments);
        expect(component.appointments).toHaveLength(1);
    }

    it('renders the real immediate-load form with settled translations before any click', () => verifyImmediate());
    it('renders a delayed empty-load form with settled translations without a click', () => verifyDelayed(false));
    it('renders a delayed existing-load form with settled translations without a click', () => verifyDelayed(true));
    it('renders cold and live translations on the same Creator without a click', () => verifyColdTranslations());

    async function verifyImmediate(): Promise<void> {
        await settledTranslations();
        const component = await mount();
        await harness.fixture.whenStable();
        expectFirstForm(component, '');
        expect(harness.routeNativeElement?.querySelector('#add-appointment-btn')?.textContent).toContain(en['ADD APPOINTMENT']);
        const service = harness.routeDebugElement?.injector.get(AppointmentsService);
        await harness.navigateByUrl('/about');
        const reopened = await harness.navigateByUrl('/', CreatorComponent);
        await harness.fixture.whenStable();
        expect(reopened).not.toBe(component);
        expect(harness.routeDebugElement?.injector.get(AppointmentsService)).not.toBe(service);
        expectFirstForm(reopened, '');
    }

    async function verifyDelayed(existing: boolean): Promise<void> {
        await settledTranslations();
        let release: (() => void) | undefined;
        const load = vi.spyOn(AppointmentsService.prototype, 'getAppointments').mockImplementation(function (this: AppointmentsService) {
            if (existing) {
                const appointment = this.defaultAppointment();
                appointment.summary = 'Existing appointment';
                this.addAppointment(appointment);
            }
            return new Promise<Appointment[]>(resolve => { release = () => resolve(this.events); });
        });
        const component = await mount();
        await harness.fixture.whenStable();
        expect(load).toHaveBeenCalledTimes(1);
        expect(harness.routeNativeElement?.querySelectorAll('rac-appointment-form')).toHaveLength(0);
        expect(component.appointments).toEqual([]);
        expect(release).toBeTypeOf('function');
        TestBed.inject(NgZone).run(() => release?.());
        await harness.fixture.whenStable();
        expectFirstForm(component, existing ? 'Existing appointment' : '');
        const service = harness.routeDebugElement?.injector.get(AppointmentsService);
        expect(load.mock.contexts[0]).toBe(service);
        expect(component.appointments).toBe(service?.events);
        expect(component.visible[0]).toBe(true);
        expect(TestBed.inject(TranslateService).getCurrentLang()).toBe('en');
    }

    async function verifyColdTranslations(): Promise<void> {
        const translate = TestBed.inject(TranslateService);
        const pendingEnglish = firstValueFrom(translate.use('en'));
        const component = await mount();
        await harness.fixture.whenStable();
        expectFirstForm(component, '');
        const mounted = harness.routeNativeElement;
        const label = () => mounted?.querySelector('#add-appointment-btn')?.textContent;
        expect(label()).toContain('ADD APPOINTMENT');
        TestBed.inject(NgZone).run(() => loader.resolve('en', en));
        await pendingEnglish;
        await harness.fixture.whenStable();
        expect(label()).toContain(en['ADD APPOINTMENT']);
        const pendingGerman = firstValueFrom(translate.use('de'));
        TestBed.inject(NgZone).run(() => loader.resolve('de', de));
        await pendingGerman;
        await harness.fixture.whenStable();
        expect(label()).toContain(de['ADD APPOINTMENT']);
        await firstValueFrom(TestBed.inject(NgZone).run(() => translate.use('en')));
        await harness.fixture.whenStable();
        expect(harness.routeNativeElement).toBe(mounted);
        expect(label()).toContain(en['ADD APPOINTMENT']);
        expectFirstForm(component, '');
    }
});
