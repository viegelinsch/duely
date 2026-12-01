import {ComponentFixture, TestBed, inject } from '@angular/core/testing';
import { TranslateService, provideTranslateService } from '@ngx-translate/core';
import { StorageService } from '../../../storage/storage.service';
import { AppointmentsService } from '../../appointments.service';
import { AdvancedSettingsComponent } from './advanced-settings.component';
import { ReactiveFormsModule } from '@angular/forms';
import { provideDuelyIcons } from '../../../shared/icons/icon.provider';
import { DUELY_ICONS } from '../../../shared/icons/duely-icons';

describe('AdvancedSettingsComponent', () => {
  let component: AdvancedSettingsComponent;
  let fixture: ComponentFixture<AdvancedSettingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ AdvancedSettingsComponent, ReactiveFormsModule ],
      providers: [ provideTranslateService(), StorageService, AppointmentsService, provideDuelyIcons() ]
    })
    .compileComponents();
  });

  beforeEach(inject([AppointmentsService], (service: AppointmentsService) => {
    fixture = TestBed.createComponent(AdvancedSettingsComponent);
    component = fixture.componentInstance;
    component.appointment = service.defaultAppointment();
    fixture.detectChanges();
  }));

  it('should be created', inject([TranslateService],
      () => {
    expect(component).toBeTruthy();
  }));

  it('should set the validation correctly', inject([TranslateService],
      () => {
    component.endValidation();
    expect(component.appointment.valid![3]).toEqual(component.advancedForm.valid);
  }));

  it('should update the appointment', inject([TranslateService],
      () => {
    component.updateAppointment();
    expect(component.appointment.status).toEqual(component.status);
    expect(component.appointment.floating).toEqual(component.timezone === 'floating');
    expect(component.appointment.timezone).toEqual(component.timezone === 'floating' ? undefined : component.timezone);

  }));

  it('should be created', inject([TranslateService],
      () => {
    expect(component).toBeTruthy();
  }));

  it('renders the registered SVG chevron on collapse and expansion', () => {
    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('mat-icon svg path')?.getAttribute('d')).toBe(DUELY_ICONS.chevron_right);
    host.querySelector<HTMLButtonElement>('button.section-toggle')!.click();
    fixture.detectChanges();
    expect(host.querySelector('mat-icon svg')?.getAttribute('viewBox')).toBe('0 0 24 24');
    expect(host.querySelector('mat-icon svg path')?.getAttribute('d')).toBe(DUELY_ICONS.expand_more);
  });

  /* TODO: test createForm / ngOnOnit & ngOnChanges */
});

describe('AdvancedSettingsComponent with a stored legacy time-zone alias', () => {
  let component: AdvancedSettingsComponent;
  let fixture: ComponentFixture<AdvancedSettingsComponent>;

  beforeEach(async () => {
    localStorage.setItem('settings', JSON.stringify({ timeZone: 'US/Eastern' }));
    await TestBed.configureTestingModule({
      imports: [ AdvancedSettingsComponent, ReactiveFormsModule ],
      providers: [ provideTranslateService(), StorageService, AppointmentsService, provideDuelyIcons() ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdvancedSettingsComponent);
    component = fixture.componentInstance;
    component.appointment = TestBed.inject(AppointmentsService).defaultAppointment();
    // A new appointment already carries the mandatory default zone (KL10), so the
    // case clears it to keep testing the stored-preference fallback.
    component.appointment.timezone = undefined;
    component.hideSettings = false;
    fixture.detectChanges();
  });

  afterEach(() => localStorage.removeItem('settings'));

  it('offers the stored alias and selects it instead of a blank control', () => {
    const host = fixture.nativeElement as HTMLElement;
    const select = host.querySelector<HTMLSelectElement>('select[formControlName="timezone"]');
    if (!select) {
      throw new Error('The time-zone select did not render');
    }
    const values = Array.from(select.options).map((option) => option.value);
    expect(values).toContain('US/Eastern');
    expect(select.value).toEqual('US/Eastern');
    expect(component.appointment.timezone).toEqual('US/Eastern');
    expect(component.appointment.floating).toBeUndefined();
  });
});
