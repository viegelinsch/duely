import { inject, ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateService, provideTranslateService } from '@ngx-translate/core';
import { By } from '@angular/platform-browser';

import { AppointmentFormComponent } from './appointment-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { RecurringSettingsComponent } from './recurring-settings/recurring-settings.component';
import { AlarmSettingsComponent } from './alarm-settings/alarm-settings.component';
import { AdvancedSettingsComponent } from './advanced-settings/advanced-settings.component';
import { AppointmentsService } from '../appointments.service';
import { StorageService } from '../../storage/storage.service';
import { provideTestUi5Runtime } from '../../shared/ui5-date-picker/ui5-date-picker.testing';
import { ui5DateTimeText } from '../../shared/ui5-date-picker/ui5-date-picker.component';
import { provideDuelyIcons } from '../../shared/icons/icon.provider';
import { DUELY_ICONS } from '../../shared/icons/duely-icons';



describe('AppointmentFormComponent', () => {
    let component: AppointmentFormComponent;
    let fixture: ComponentFixture<AppointmentFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ReactiveFormsModule, AppointmentFormComponent,
                RecurringSettingsComponent, AlarmSettingsComponent, AdvancedSettingsComponent],
            providers: [provideTranslateService(), AppointmentsService, StorageService, provideDuelyIcons(), provideTestUi5Runtime()]
        })
            .compileComponents();
    });

    beforeEach(inject([AppointmentsService], (service: AppointmentsService) => {
        fixture = TestBed.createComponent(AppointmentFormComponent);
        component = fixture.componentInstance;
        const appointment = service.defaultAppointment();
        appointment.start = new Date('2032-03-27T22:00:00Z');
        appointment.end = new Date('2032-03-27T23:00:00Z');
        appointment.recurringSettings!.untilDate = '2032-04-03';
        appointment.alarms = [];
        fixture.componentRef.setInput('appointment', appointment);
        fixture.detectChanges();
    }));

    it('should be created', inject([TranslateService], () => {
        expect(component).toBeTruthy();
    }));

    it('renders the nested form icons as registered SVG paths', () => {
        const icons = (fixture.nativeElement as HTMLElement).querySelectorAll('mat-icon');
        expect(icons.length).toBeGreaterThan(0);
        for (const icon of icons) {
            const name = icon.getAttribute('data-mat-icon-name')!;
            expect(icon.getAttribute('data-mat-icon-namespace')).toBe('duely');
            expect(icon.querySelector('svg')?.getAttribute('viewBox')).toBe('0 0 24 24');
            expect(icon.querySelector('svg path')?.getAttribute('d')).toBe(DUELY_ICONS[name]);
        }
    });

    it('should set the validation correct', inject([TranslateService], () => {
        component.endValidation();
        expect(component.appointment.valid![0]).toEqual(component.appointmentForm.valid);
    }));

    it('should create an appointmentForm', inject([TranslateService], () => {
        component.createForm();
        expect(component.appointmentForm).toBeDefined();
    }));

    it('should give correct daysInMonth', inject([TranslateService], () => {
        expect(component.getDaysInMonth(4, 2010)).toEqual(30);
        expect(component.getDaysInMonth(2, 2004)).toEqual(29);
        expect(component.getDaysInMonth(2, 2100)).toEqual(28);
        expect(component.getDaysInMonth(3, 2009)).toEqual(31);

    }));

    function input(selector: string): HTMLInputElement {
        const element = (fixture.nativeElement as HTMLElement).querySelector<HTMLInputElement>(selector);
        expect(element).not.toBeNull();
        return element!;
    }

    async function edit(selector: string, value: string, blur = false): Promise<void> {
        const element = input(selector);
        element.value = value;
        element.dispatchEvent(new Event('input', {bubbles: true}));
        element.dispatchEvent(new Event('change', {bubbles: true}));
        if (blur) element.dispatchEvent(new Event('blur'));
        fixture.detectChanges();
        await fixture.whenStable();
        fixture.detectChanges();
    }

    async function editPicker(side: string, iso: string, valid = true): Promise<void> {
        await fixture.whenStable();
        const picker = (fixture.nativeElement as HTMLElement).querySelector(`[formGroupName="${side}"] ui5-datetime-picker`)!;
        picker.dispatchEvent(new CustomEvent('change', { detail: { value: ui5DateTimeText(new Date(iso), 'en'), valid } }));
        fixture.detectChanges();
        await fixture.whenStable();
    }

    it('should keep duration through the combined start listener across the DST weekend', async () => {
        const update = vi.spyOn(component.recurring, 'updateRepeatsBy');
        const notify = vi.spyOn(component.recurring, 'markForCheck');
        await fixture.whenStable();
        await editPicker('start', '2032-03-28T22:00:00Z');
        expect(component.appointment.start).toEqual(new Date('2032-03-28T22:00:00Z'));
        expect(component.appointment.end).toEqual(new Date('2032-03-28T23:00:00Z'));
        expect(component.appointmentForm.get('end.date')!.value).toEqual(new Date(2032, 2, 28));
        expect(component.appointmentForm.get('end.dateTime')!.value).toEqual(new Date('2032-03-28T23:00:00Z'));
        expect(update).toHaveBeenCalled();
        expect(notify).toHaveBeenCalled();
    });

    it('preserves duration through midnight when date and time change together', async () => {
        await editPicker('start', '2032-04-05T23:30:15Z');
        expect(component.appointment.end).toEqual(new Date('2032-04-06T00:30:15Z'));
        expect(component.appointmentForm.get('end.dateTime')!.value).toEqual(new Date('2032-04-06T00:30:15Z'));
        expect(component.appointmentForm.get('end.date')!.value).toEqual(new Date(2032, 3, 6));
    });

    it('repairs an end before the start across month boundaries without losing seconds', async () => {
        await editPicker('end', '2032-02-29T23:10:17Z');
        expect(component.appointment.start).toEqual(new Date('2032-02-29T22:00:00Z'));
        expect(component.appointment.end).toEqual(new Date('2032-02-29T23:10:17Z'));
        await editPicker('end', '2032-02-29T21:00:05Z');
        expect(component.appointment.start).toEqual(new Date('2032-02-29T21:00:05Z'));
        expect(component.appointment.end).toEqual(component.appointment.start);
    });

    it('rejects invalid and empty end commits and restores validity after correction', async () => {
        await edit('input[formControlName="summary"]', 'End validation');
        await editPicker('end', '2032-03-27T23:00:00Z', false);
        expect(component.appointmentForm.get('end.dateTime')!.hasError('ui5DateParse')).toBe(true);
        expect(component.appointment.valid![0]).toBe(false);
        expect(component.appointment.end).toEqual(new Date('2032-03-27T23:00:00Z'));
        const picker = (fixture.nativeElement as HTMLElement).querySelector('[formGroupName="end"] ui5-datetime-picker')!;
        picker.dispatchEvent(new CustomEvent('change', {detail: {value: '', valid: true}}));
        fixture.detectChanges();
        expect(component.appointmentForm.get('end.dateTime')!.hasError('required')).toBe(true);
        await editPicker('end', '2032-03-27T23:15:00Z');
        expect(component.appointment.valid![0]).toBe(true);
    });

    it('converts both all-day pickers once and excludes inactive controls from validity', async () => {
        await edit('input[formControlName="summary"]', 'All-day validation');
        const allDay = input('input[formControlName="allDay"]');
        allDay.checked = true;
        allDay.dispatchEvent(new Event('change', {bubbles: true}));
        fixture.detectChanges();
        await fixture.whenStable();
        expect(component.appointmentForm.get('start.dateTime')!.disabled).toBe(true);
        expect(component.appointmentForm.get('end.dateTime')!.disabled).toBe(true);
        expect(component.appointmentForm.get('end.date')!.value).toEqual(new Date(2032, 2, 27));
        expect(component.appointment.end).toEqual(new Date('2032-03-28T23:00:00Z'));
        expect(component.appointment.valid![0]).toBe(true);
        const end = (fixture.nativeElement as HTMLElement).querySelector('[formGroupName="end"] ui5-date-picker')!;
        end.dispatchEvent(new CustomEvent('change', {detail: {value: '03/26/2032', valid: true}}));
        fixture.detectChanges();
        expect(component.appointment.start).toEqual(new Date('2032-03-26T22:00:00Z'));
        expect(component.appointment.end).toEqual(new Date('2032-03-27T23:00:00Z'));
        expect(component.appointmentForm.get('end.date')!.value).toEqual(new Date(2032, 2, 26));
        end.dispatchEvent(new CustomEvent('change', {detail: {value: '', valid: true}}));
        fixture.detectChanges();
        expect(component.appointment.valid![0]).toBe(false);
        allDay.checked = false;
        allDay.dispatchEvent(new Event('change', {bubbles: true}));
        fixture.detectChanges();
        await fixture.whenStable();
        expect(component.appointmentForm.get('end.date')!.disabled).toBe(true);
        expect(component.appointment.valid![0]).toBe(true);
    });

    it('guards summary input, model synchronization and validity through real input events', async () => {
        await edit('input[formControlName="summary"]', 'Guard');
        expect(component.appointment.summary).toBe('Guard');
        expect(component.appointment.valid![0]).toBe(true);
        await edit('input[formControlName="summary"]', '');
        expect(component.appointment.summary).toBe('');
        expect(component.appointment.valid![0]).toBe(false);
        await edit('input[formControlName="summary"]', 'x'.repeat(26));
        expect(component.appointmentForm.get('summary')!.hasError('maxlength')).toBe(true);
        expect(component.appointment.valid![0]).toBe(false);
    });

    it('keeps time duration and alarm alias through real blur events and public export', async () => {
        const alarms = component.appointment.alarms;
        const child = fixture.debugElement.query(By.directive(AlarmSettingsComponent)).componentInstance as AlarmSettingsComponent;
        expect(child.alarms).toBe(alarms);
        await edit('input[formControlName="summary"]', 'Form export');
        await editPicker('start', '2032-03-27T20:30:00Z');
        expect(component.appointment.start).toEqual(new Date('2032-03-27T20:30:00Z'));
        expect(component.appointment.end).toEqual(new Date('2032-03-27T21:30:00Z'));
        expect(component.appointment.alarms).toBe(alarms);
        expect(child.alarms).toBe(alarms);
        const service = TestBed.inject(AppointmentsService);
        service.addAppointment(component.appointment);
        const ics = service.getICalString().replace(/\r?\n[ \t]/g, '');
        expect(ics).toContain('SUMMARY:Form export');
        expect(ics).toContain('DTSTART;TZID=Europe/Berlin:20320327T203000');
        expect(ics).toContain('DTEND;TZID=Europe/Berlin:20320327T213000');
    });

    it('updates the rendered recurrence summary after an imperative parent date change', async () => {
        const child = component.recurring;
        child.hideSettings = false;
        child.recurringSettings.frequency = 'MONTHLY';
        child.markForCheck();
        fixture.detectChanges();
        component.appointment.start = new Date('2032-04-14T12:00:00Z');
        component.onStartDateChange();
        fixture.detectChanges();
        await fixture.whenStable();
        expect(child.month).toBe('EVERY 14. OF THE MONTH');
        expect((fixture.nativeElement as HTMLElement).textContent).toContain('EVERY 14. OF THE MONTH');
    });

    it('intended guard: moving the end date backward must retain an already valid 22:00 start', async () => {
        await editPicker('end', '2032-03-26T23:00:00Z');
        expect(component.appointment.end).toEqual(new Date('2032-03-26T23:00:00Z'));
        expect(component.appointment.start).toEqual(new Date('2032-03-26T22:00:00Z'));
        expect(component.appointmentForm.get('start.dateTime')!.value).toEqual(new Date('2032-03-26T22:00:00Z'));
        expect((fixture.nativeElement as HTMLElement).querySelector<HTMLElement & { value: string }>('ui5-datetime-picker')?.value).toBe('03/26/2032, 10:00:00 PM');
    });

    it('keeps a saved UNTIL independent of the real end-date input', async () => {
        // KL10: the end date no longer edits the stored cutoff, so an occurrence
        // that starts on the final day keeps its full extent (D5/D13).
        await editPicker('end', '2032-04-05T23:00:00Z');
        expect(component.appointment.recurringSettings!.untilDate).toBe('2032-04-03');
        expect(component.recurring.recurringForm.get('untilDate')!.value).toEqual(new Date(2032, 3, 3));
        expect(component.appointment.valid![3]).toBe(true);
    });

    it('projects every text and all-day edit into the model the export reads', async () => {
        await edit('input[formControlName="summary"]', 'Projected');
        await edit('input[formControlName="location"]', 'Leipzig');
        await edit('textarea[formControlName="description"]', 'Written from the control');
        expect(component.appointment.summary).toBe('Projected');
        expect(component.appointment.location).toBe('Leipzig');
        expect(component.appointment.description).toBe('Written from the control');
        const allDay = input('input[formControlName="allDay"]');
        allDay.checked = true;
        allDay.dispatchEvent(new Event('change', {bubbles: true}));
        fixture.detectChanges();
        await fixture.whenStable();
        expect(component.appointment.allDay).toBe(true);
        expect(component.appointmentForm.get('allDay')!.value).toBe(true);
        // Unchecking returns to a timed appointment, and validity is republished
        // from the form rather than from the removed ngModel mirror.
        allDay.checked = false;
        allDay.dispatchEvent(new Event('change', {bubbles: true}));
        fixture.detectChanges();
        expect(component.appointment.allDay).toBe(false);
        expect(component.appointmentForm.get('allDay')!.value).toBe(false);
        expect(component.appointment.valid![0]).toBe(true);
    });

    it('hydrates the controls and the picker days from the model on a rebuilt view', async () => {
        const appointment = TestBed.inject(AppointmentsService).defaultAppointment();
        appointment.summary = 'Reopened';
        appointment.location = 'Hamburg';
        appointment.description = 'Survives a collapse';
        appointment.allDay = true;
        appointment.start = new Date('2032-04-05T00:00:00Z');
        appointment.end = new Date('2032-04-07T00:00:00Z');
        const rebuilt = TestBed.createComponent(AppointmentFormComponent);
        rebuilt.componentRef.setInput('appointment', appointment);
        rebuilt.detectChanges();
        await rebuilt.whenStable();
        const form = rebuilt.componentInstance.appointmentForm;
        expect(form.get('summary')!.value).toBe('Reopened');
        expect(form.get('location')!.value).toBe('Hamburg');
        expect(form.get('description')!.value).toBe('Survives a collapse');
        expect(form.get('allDay')!.value).toBe(true);
        expect(form.get('start.date')!.value).toEqual(new Date(2032, 3, 5));
        expect(form.get('start.dateTime')!.disabled).toBe(true);
        // KL08 D6: the model end is exclusive, so the picker shows 2032-04-06.
        expect(form.get('end.date')!.value).toEqual(new Date(2032, 3, 6));
        expect(form.get('end.dateTime')!.disabled).toBe(true);
        rebuilt.destroy();
    });

    /*it('should keep the duration when changing the start time', inject([TranslateService],
        (translate: TranslateService) => {
      const testTime = moment.utc('21:30', 'HH:mm');
      const oldEndTime = moment.utc(component.appointment.end);
      const duration = oldEndTime.diff(component.appointment.start);
      component.createForm();
      component.appointmentForm.get('start.time').setValue(testTime);
      component.onStartTimeChange();
      expect(moment.utc(component.appointment.start).add(duration).valueOf()).toEqual(component.appointment.end.valueOf());
    }));*/

    /*it('should adjust starttime when endtime is before starttime', inject([TranslateService],
        (translate: TranslateService) => {
      component.appointment.start = new Date('2017-07-13T06:00:00.000Z'); // same date is important
      component.appointment.end = new Date('2017-07-13T04:00:00.000Z');
      component.validateStartTime();
      component.validateEndTime();
      component.createForm();
      component.onEndTimeChange();
      expect(component.appointment.start.valueOf()).toEqual(component.appointment.end.valueOf());
    }));*/


});
