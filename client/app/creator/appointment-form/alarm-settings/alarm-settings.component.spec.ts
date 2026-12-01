import { ComponentFixture, TestBed, inject } from '@angular/core/testing';
import { TranslateService, provideTranslateService } from '@ngx-translate/core';
import { StorageService } from '../../../storage/storage.service';
import { subMinutes } from 'date-fns';
import { AlarmData } from '../../alarmData';

import { AlarmSettingsComponent } from './alarm-settings.component';
import { FormArray, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AppointmentsService } from '../../appointments.service';
import { provideDuelyIcons } from '../../../shared/icons/icon.provider';
import { DUELY_ICONS } from '../../../shared/icons/duely-icons';

describe('AlarmSettingsComponent', () => {
    let component: AlarmSettingsComponent;
    let fixture: ComponentFixture<AlarmSettingsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ReactiveFormsModule, AlarmSettingsComponent],
            providers: [provideTranslateService(), StorageService, AppointmentsService, provideDuelyIcons()]
        })
            .compileComponents();
    });

    beforeEach(inject([AppointmentsService], (service: AppointmentsService) => {
        fixture = TestBed.createComponent(AlarmSettingsComponent);
        component = fixture.componentInstance;
        component.appointment = service.defaultAppointment();
        component.alarms = [];
        fixture.detectChanges();
    }));

    it('should be created', inject([TranslateService], () => {
        expect(component).toBeTruthy();
    }));

    it('renders the registered add and remove SVG paths', () => {
        const host = fixture.nativeElement as HTMLElement;
        host.querySelector<HTMLButtonElement>('[data-identifier="add-alarm-button"]')!.click();
        fixture.detectChanges();
        expect(host.querySelector('[data-identifier="add-alarm-button"] svg path')?.getAttribute('d')).toBe(DUELY_ICONS.add);
        expect(host.querySelector('[data-identifier="remove-alarm-button"] svg path')?.getAttribute('d')).toBe(DUELY_ICONS.remove);
    });

    it('should create a form', inject([TranslateService], () => {
        component.createForm();
        expect(component.alarmsForm).toBeDefined();
    }));

    it('should send validator information to appointment', inject([TranslateService], () => {
        component.endValidation();
        expect(component.appointment.valid![2]).toEqual(component.alarmsForm.valid);
    }));

    it('should add an alarm', inject([TranslateService], () => {
        const numAlarms = component.alarms.length;
        const defaultAlarm = <AlarmData>{
            type: 'display',
            triggerDelay: 10,
            triggerUnit: 'MINUTES',
            repeat: 1,
            intervalMinutes: 5,
            trigger: subMinutes(component.appointment.start, 10),
            interval: 5 * 60
        };
        vi.spyOn(component.alarms, 'push');
        const setAlarmsSpy = vi.spyOn(component, 'setAlarms');
        component.addAlarm();
        expect(component.alarms.length).toEqual(numAlarms + 1);
        expect(component.alarms.push).toHaveBeenCalledWith(defaultAlarm);
        expect(setAlarmsSpy).toHaveBeenCalledWith(component.alarms);
    }));

    it('should remove an alarm', inject([TranslateService], () => {
        const defaultAlarm = <AlarmData>{
            type: 'display',
            triggerDelay: 10,
            triggerUnit: 'MINUTES',
            repeat: 1,
            intervalMinutes: 5,
            trigger: subMinutes(component.appointment.start, 10),
            interval: 5 * 60
        };

        component.alarms.push(defaultAlarm);
        const numAlarms = component.alarms.length;
        component.removeAlarm(defaultAlarm);
        expect(component.alarms.length).toEqual(numAlarms - 1);

    }));

    it('should update the alarmforms', inject([TranslateService], () => {
        component.addAlarm();
        const setControlSpy = vi.spyOn(component.alarmsForm, 'setControl');
        component.setAlarms(component.alarms);
        expect(setControlSpy).toHaveBeenCalled();

    }));

    it('should recalculate the trigger correctly', inject([TranslateService], () => {
        const defaultAlarm = <AlarmData>{
            type: 'display',
            triggerDelay: 10,
            triggerUnit: 'MINUTES',
            repeat: 1,
            intervalMinutes: 5
        };
        const expectedTrigger = subMinutes(component.appointment.start, 10);
        component.recalculateTrigger(defaultAlarm);
        expect(defaultAlarm.trigger).toEqual(expectedTrigger);

    }));

    it('should recalculate the interval correctly', inject([TranslateService], () => {
        const defaultAlarm = <AlarmData>{
            type: 'display',
            triggerDelay: 10,
            triggerUnit: 'MINUTES',
            repeat: 1,
            intervalMinutes: 5
        };
        const expectedInterval = 5 * 60;
        component.recalculateInterval(defaultAlarm);
        expect(defaultAlarm.interval).toEqual(expectedInterval);

    }));

    // KL12: the rows below replace the former [(ngModel)] mirrors, so they are
    // exercised through the real appointment input the creator supplies.
    function row(index: number): FormGroup {
        return (component.alarmsForm.controls['alarms'] as FormArray).at(index) as FormGroup;
    }

    function buildWithAlarms(alarms: AlarmData[]): void {
        const appointment = TestBed.inject(AppointmentsService).defaultAppointment();
        appointment.start = new Date('2032-04-05T09:00:00Z');
        appointment.end = new Date('2032-04-05T10:00:00Z');
        appointment.alarms = alarms;
        fixture.componentRef.setInput('appointment', appointment);
        fixture.detectChanges();
    }

    function stored(overrides: Partial<AlarmData>): AlarmData {
        return {type: 'display', triggerDelay: 10, triggerUnit: 'MINUTES', repeat: 1, ...overrides};
    }

    it('renders one row per stored alarm and keeps the model identity', () => {
        buildWithAlarms([stored({description: 'first'}), stored({description: 'second'}),
            stored({description: 'third'})]);
        expect(component.alarms).toBe(component.appointment.alarms);
        expect((component.alarmsForm.controls['alarms'] as FormArray).length).toBe(3);
        expect((fixture.nativeElement as HTMLElement).querySelectorAll('.alarm')).toHaveLength(3);
        expect(component.appointment.valid![2]).toBe(true);
    });

    it('projects an edited row into the alarm the export reads', () => {
        buildWithAlarms([stored({description: 'first'}), stored({description: 'second'})]);
        row(0).controls['triggerDelay'].setValue(15);
        row(0).controls['triggerUnit'].setValue('HOURS');
        row(0).controls['type'].setValue('audio');
        // [formGroupName] is a property binding, so the row is addressed by its
        // rendered card rather than by an attribute selector.
        const note = (fixture.nativeElement as HTMLElement)
            .querySelectorAll('.alarm')[0].querySelector<HTMLInputElement>('input[formControlName="description"]');
        expect(note).toBeInstanceOf(HTMLInputElement);
        note!.value = 'edited';
        note!.dispatchEvent(new Event('input', {bubbles: true}));
        note!.dispatchEvent(new Event('change', {bubbles: true}));
        fixture.detectChanges();
        const edited = component.alarms[0];
        expect(edited.triggerDelay).toBe(15);
        expect(edited.triggerUnit).toBe('HOURS');
        expect(edited.type).toBe('audio');
        expect(edited.description).toBe('edited');
        expect(component.alarms[1].description).toBe('second');
    });

    it('derives the stored trigger from the row that was just projected', () => {
        buildWithAlarms([stored({})]);
        row(0).controls['triggerDelay'].setValue(15);
        component.onTriggerChange(0);
        expect(component.alarms[0].trigger).toEqual(new Date('2032-04-05T08:45:00.000Z'));
        row(0).controls['triggerUnit'].setValue('HOURS');
        component.onTriggerChange(0);
        expect(component.alarms[0].trigger).toEqual(new Date('2032-04-04T18:00:00.000Z'));
    });

    it('keeps a stored interval in minutes when another field of the row is edited', () => {
        // KL12: the row is seeded from `intervalMinutes`, not re-derived from the
        // seconds, so the first edit of any other field cannot overwrite it.
        buildWithAlarms([stored({repeat: 3, intervalMinutes: 15})]);
        expect(row(0).controls['intervalMinutes'].value).toBe(15);
        row(0).controls['description'].setValue('kept');
        expect(component.alarms[0].intervalMinutes).toBe(15);
    });

    it('keeps the remaining rows aligned with their alarms after a removal', () => {
        buildWithAlarms([stored({description: 'first'}), stored({description: 'second'}),
            stored({description: 'third'})]);
        component.removeAlarm(component.alarms[1]);
        expect(component.alarms.map(item => item.description)).toEqual(['first', 'third']);
        expect((component.alarmsForm.controls['alarms'] as FormArray).length).toBe(2);
        row(1).controls['description'].setValue('edited third');
        expect(component.alarms[1].description).toBe('edited third');
        expect(component.alarms[0].description).toBe('first');
    });

});