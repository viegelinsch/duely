import { inject, ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateService, provideTranslateService } from '@ngx-translate/core';

import { RecurringSettingsComponent } from './recurring-settings.component';
import { FormArray, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { provideTestUi5Runtime } from '../../../shared/ui5-date-picker/ui5-date-picker.testing';
import type { Ui5PickerElement } from '../../../shared/ui5-date-picker/ui5-date-picker-runtime.service';
import { StorageService } from '../../../storage/storage.service';
import { AppointmentsService } from '../../appointments.service';
import { HolidayCatalogService } from '../../../DatesAndCollisions/HolidayCatalogService';
import { loadHolidayCatalogue } from '../../../DatesAndCollisions/holiday-catalogue';
import { provideDuelyIcons } from '../../../shared/icons/icon.provider';
import { DUELY_ICONS } from '../../../shared/icons/duely-icons';

// KL16: the catalogue is a lazily imported chunk in the app; specs load it once.
beforeAll(async () => { await loadHolidayCatalogue(); });



describe('RecurringSettingsComponent', () => {
    let component: RecurringSettingsComponent;
    let fixture: ComponentFixture<RecurringSettingsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ReactiveFormsModule, RecurringSettingsComponent],
            providers: [provideTranslateService(), AppointmentsService, StorageService, provideDuelyIcons(), provideTestUi5Runtime()]
        })
            .compileComponents();
    });

    beforeEach(inject([AppointmentsService], (service: AppointmentsService) => {
        fixture = TestBed.createComponent(RecurringSettingsComponent);
        component = fixture.componentInstance;
        const appointment = service.defaultAppointment();
        appointment.start = new Date('2032-03-27T09:00:00Z');
        appointment.end = new Date('2032-03-27T10:00:00Z');
        appointment.recurringSettings!.untilDate = '2032-04-03';
        fixture.componentRef.setInput('appointment', appointment);
        fixture.detectChanges();
    }));

    it('should be created', inject([TranslateService], () => {
        expect(component).toBeTruthy();
    }));

    it('renders the registered recurrence, add and remove SVG paths', () => {
        const host = fixture.nativeElement as HTMLElement;
        expect(host.querySelector('[data-identifier="expand-recurring"] svg path')?.getAttribute('d')).toBe(DUELY_ICONS.chevron_right);
        component.recurringForm.controls['frequency'].setValue('DAILY');
        host.querySelector<HTMLButtonElement>('[data-identifier="expand-recurring"]')!.click();
        fixture.detectChanges();
        host.querySelector<HTMLButtonElement>('[data-identifier="add-exclusion-button"]')!.click();
        fixture.detectChanges();
        expect(host.querySelector('[data-identifier="expand-recurring"] svg path')?.getAttribute('d')).toBe(DUELY_ICONS.expand_more);
        expect(host.querySelector('[data-identifier="add-exclusion-button"] svg path')?.getAttribute('d')).toBe(DUELY_ICONS.add);
        expect(host.querySelector('[data-identifier="remove-exclusion-button"] svg path')?.getAttribute('d')).toBe(DUELY_ICONS.remove);
    });

    it('should update recurrence validity for COUNT and remove that constraint for UNTIL', () => {
        component.recurringForm.get('ends')!.setValue('COUNT');
        component.recurringForm.get('count')!.setValue(0);
        expect(component.appointment.valid![1]).toBe(false);
        component.recurringForm.get('count')!.setValue(3);
        expect(component.appointment.valid![1]).toBe(true);
        component.recurringForm.get('ends')!.setValue('UNTIL');
        component.recurringForm.get('count')!.setValue(0);
        expect(component.appointment.valid![1]).toBe(true);
    });

    async function revealUntil(): Promise<Ui5PickerElement> {
        // KL12: the controls are the source for an edit; the projection writes
        // the model the template reads, so a reveal is driven through the form.
        component.recurringForm.controls['frequency'].setValue('DAILY');
        component.recurringForm.controls['ends'].setValue('UNTIL');
        component.hideSettings = false;
        component.markForCheck();
        fixture.detectChanges();
        await fixture.whenStable();
        fixture.detectChanges();
        const element = (fixture.nativeElement as HTMLElement).querySelector<Ui5PickerElement>('rac-ui5-date-picker[formControlName="untilDate"] ui5-date-picker');
        expect(element).not.toBeNull();
        return element!;
    }

    it('intended guard: hydrates the saved UNTIL calendar day on first reveal and reopening', async () => {
        const first = await revealUntil();
        expect.soft(first.value).toBe('04/03/2032');
        expect.soft(component.recurringForm.controls['untilDate'].value).toEqual(new Date(2032, 3, 3));
        component.hideSettings = true;
        component.markForCheck();
        fixture.detectChanges();
        const reopened = await revealUntil();
        expect(reopened.value).toBe('04/03/2032');
        expect(component.recurringSettings.untilDate).toBe('2032-04-03');
    });

    it('keeps a picker-selected UNTIL day on reopening and exports it through the public flow', async () => {
        const element = await revealUntil();
        element.value = '04/05/2032';
        element.dispatchEvent(new CustomEvent('change', {detail: {value: element.value, valid: true}}));
        fixture.detectChanges();
        await fixture.whenStable();
        expect(component.recurringForm.controls['untilDate'].value).toEqual(new Date(2032, 3, 5));
        expect(component.recurringSettings.untilDate).toBe('2032-04-05');
        component.hideSettings = true;
        component.markForCheck();
        fixture.detectChanges();
        expect((await revealUntil()).value).toBe('04/05/2032');
        const service = TestBed.inject(AppointmentsService);
        service.addAppointment(component.appointment);
        const ics = service.getICalString().replace(/\r?\n[ \t]/g, '');
        const rule = ics.split(/\r?\n/).find(line => line.startsWith('RRULE:'));
        expect(rule).toContain('FREQ=DAILY');
        // The mandatory default zone makes the inclusive final day a real UTC
        // instant (2032-04-05 23:59:59 Europe/Berlin = 21:59:59Z).
        expect(rule).toContain('UNTIL=20320405T215959Z');
    });

    it('rejects empty and invalid active cutoffs, but ignores the inactive date', async () => {
        const picker = await revealUntil();
        picker.dispatchEvent(new CustomEvent('change', {detail: {value: '02/31/2032', valid: false}}));
        fixture.detectChanges();
        expect(component.appointment.valid![1]).toBe(false);
        expect(component.recurringSettings.untilDate).toBe('2032-04-03');
        picker.dispatchEvent(new CustomEvent('change', {detail: {value: '', valid: true}}));
        fixture.detectChanges();
        expect(component.recurringForm.controls['untilDate'].hasError('required')).toBe(true);
        component.recurringForm.controls['ends'].setValue('NEVER');
        expect(component.appointment.valid![1]).toBe(true);
        expect(component.recurringForm.controls['untilDate'].disabled).toBe(true);
    });

    it('hydrates, edits and removes UI5 exclusion dates without shifting remaining rows', async () => {
        await revealUntil();
        component.addExclusion();
        component.addExclusion();
        const rows = component.recurringForm.controls['exclusions'] as FormArray;
        (rows.at(0) as FormGroup).controls['type'].setValue('date');
        (rows.at(1) as FormGroup).controls['type'].setValue('date');
        component.markForCheck();
        fixture.detectChanges();
        await fixture.whenStable();
        const pickers = (fixture.nativeElement as HTMLElement).querySelectorAll('[formArrayName="exclusions"] ui5-date-picker');
        pickers[1].dispatchEvent(new CustomEvent('change', {detail: {value: '04/06/2032', valid: true}}));
        fixture.detectChanges();
        expect(component.exclusions[1].date).toBe('2032-04-06');
        pickers[0].dispatchEvent(new CustomEvent('change', {detail: {value: '', valid: true}}));
        fixture.detectChanges();
        expect(component.appointment.valid![1]).toBe(false);
        component.removeExclusion(component.exclusions[0]);
        component.markForCheck();
        fixture.detectChanges();
        await fixture.whenStable();
        expect(component.exclusions).toHaveLength(1);
        expect(component.exclusions[0].date).toBe('2032-04-06');
        const remaining = (fixture.nativeElement as HTMLElement).querySelector<Ui5PickerElement>('[formArrayName="exclusions"] ui5-date-picker')!;
        expect(remaining.value).toBe('04/06/2032');
        remaining.dispatchEvent(new CustomEvent('change', {detail: {value: '04/07/2032', valid: true}}));
        fixture.detectChanges();
        expect(component.exclusions[0].date).toBe('2032-04-07');
        expect(component.appointment.valid![1]).toBe(true);
    });

    it('projects every recurrence edit into the model the export reads', () => {
        const form = component.recurringForm;
        const settings = component.recurringSettings;
        form.controls['frequency'].setValue('WEEKLY');
        form.controls['interval'].setValue(3);
        form.controls['monday'].setValue(true);
        form.controls['friday'].setValue(true);
        form.controls['repByMonthly'].setValue('WEEK');
        form.controls['repByYearly'].setValue('WORKYEAR');
        form.controls['ends'].setValue('COUNT');
        form.controls['count'].setValue(7);
        expect(settings.frequency).toBe('WEEKLY');
        expect(settings.interval).toBe(3);
        expect(settings.monday).toBe(true);
        expect(settings.tuesday).toBe(false);
        expect(settings.friday).toBe(true);
        expect(settings.repByMonthly).toBe('WEEK');
        expect(settings.repByYearly).toBe('WORKYEAR');
        expect(settings.ends).toBe('COUNT');
        expect(settings.count).toBe(7);
        expect(component.appointment.valid![1]).toBe(true);
    });

    it('hydrates the controls from the model when the view is rebuilt', async () => {
        const appointment = TestBed.inject(AppointmentsService).defaultAppointment();
        appointment.start = new Date('2032-03-27T09:00:00Z');
        appointment.end = new Date('2032-03-27T10:00:00Z');
        const settings = appointment.recurringSettings!;
        settings.frequency = 'WEEKLY';
        settings.interval = 3;
        settings.ends = 'COUNT';
        settings.monday = true;
        settings.wednesday = true;
        settings.count = 7;
        settings.repByMonthly = 'WEEK';
        settings.repByYearly = 'WORKYEAR';
        settings.untilDate = '2032-05-01';
        const rebuilt = TestBed.createComponent(RecurringSettingsComponent);
        rebuilt.componentRef.setInput('appointment', appointment);
        rebuilt.detectChanges();
        await rebuilt.whenStable();
        const controls = rebuilt.componentInstance.recurringForm.controls;
        expect(controls['frequency'].value).toBe('WEEKLY');
        expect(controls['interval'].value).toBe(3);
        expect(controls['ends'].value).toBe('COUNT');
        expect(controls['monday'].value).toBe(true);
        expect(controls['tuesday'].value).toBe(false);
        expect(controls['wednesday'].value).toBe(true);
        expect(controls['count'].value).toBe(7);
        expect(controls['repByMonthly'].value).toBe('WEEK');
        expect(controls['repByYearly'].value).toBe('WORKYEAR');
        expect(controls['untilDate'].value).toEqual(new Date(2032, 4, 1));
        // The rebuild must not feed the pre-hydration controls back into the model.
        expect(settings.frequency).toBe('WEEKLY');
        expect(settings.interval).toBe(3);
        rebuilt.destroy();
    });

    it('keeps the exclusion rows aligned with the model when one is removed', () => {
        component.addExclusion();
        component.addExclusion();
        const rows = (): FormArray => component.recurringForm.controls['exclusions'] as FormArray;
        expect(rows().length).toBe(2);
        (rows().at(0) as FormGroup).controls['type'].setValue('date');
        expect(component.recurringSettings.exclusions[0].type).toBe('date');
        component.removeExclusion(component.recurringSettings.exclusions[0]);
        expect(component.recurringSettings.exclusions).toHaveLength(1);
        expect(rows().length).toBe(1);
        (rows().at(0) as FormGroup).controls['type'].setValue('holidays');
        expect(component.recurringSettings.exclusions).toHaveLength(1);
        expect(component.recurringSettings.exclusions[0].type).toBe('holidays');
    });

    it('should return countries', () => {
        const holidaySpy = vi.spyOn(TestBed.inject(HolidayCatalogService), 'getCountries')
            .mockReturnValue({ 'a': 'A', 'b': 'B' });
        const ret = component.getCountries();
        expect(ret).toEqual([['a', 'A'], ['b', 'B']]);
        expect(holidaySpy).toHaveBeenCalled();
    });

    it('should return states', () => {
        const holidaySpy = vi.spyOn(TestBed.inject(HolidayCatalogService), 'getStates')
            .mockReturnValue({ 'a': 'A', 'b': 'B' });
        const ret = component.getStates('xyz');
        expect(ret).toEqual([['a', 'A'], ['b', 'B']]);
        expect(holidaySpy).toHaveBeenCalledWith('xyz');
    });

    it('should return regions', () => {
        const holidaySpy = vi.spyOn(TestBed.inject(HolidayCatalogService), 'getRegions')
            .mockReturnValue({ 'a': 'A', 'b': 'B' });
        const ret = component.getRegions('abc', 'def');
        expect(ret).toEqual([['a', 'A'], ['b', 'B']]);
        expect(holidaySpy).toHaveBeenCalledWith('abc', 'def');
    });

    it('should return no states if country does not exist', () => {
        const holidaySpy = vi.spyOn(TestBed.inject(HolidayCatalogService), 'getStates').mockReturnValue(null);
        const ret = component.getStates('xyz');
        expect(ret).toBeUndefined();
        expect(holidaySpy).toHaveBeenCalledWith('xyz');
    });

    it('should return no regions if state does not exist', () => {
        const holidaySpy = vi.spyOn(TestBed.inject(HolidayCatalogService), 'getRegions').mockReturnValue(null);
        const ret = component.getRegions('abc', 'def');
        expect(ret).toBeUndefined();
        expect(holidaySpy).toHaveBeenCalledWith('abc', 'def');
    });

});
