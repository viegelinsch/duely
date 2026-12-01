/**
 * This file contains a description of recurring appointment settings.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { Component, Input, OnInit, AfterViewChecked, OnChanges, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import type { Appointment } from '../../appointment';
import { Exclusion } from '../../exclusion';
import { RecurringSettings } from '../../recurring-settings';
import { Subscription } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Ui5DatePickerComponent } from '../../../shared/ui5-date-picker/ui5-date-picker.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { StorageService } from '../../../storage/storage.service';
import { HolidayCatalogService } from '../../../DatesAndCollisions/HolidayCatalogService';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { addYears, format } from 'date-fns';
import {
  formatWallDate, pickerDayFromWallValue, wallDayNumber, wallDayNumberFromPicker
} from '../../../shared/wall-clock';
import { CustomValidators } from '../../../validation/custom-validators';


/**
 * Description of the structure of how appointments can be repeated.
 */
@Component({
  selector: 'rac-recurring-settings',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    Ui5DatePickerComponent,
    MatCheckboxModule,
    MatRadioModule,
    MatIconModule,
    MatButtonModule,
    TranslatePipe
  ],
  templateUrl: './recurring-settings.component.html',
  styleUrls: ['./recurring-settings.component.scss']
})
export class RecurringSettingsComponent implements OnChanges, OnInit, AfterViewChecked, OnChanges {
  @Input() appointment!: Appointment;
  public recurringSettings!: RecurringSettings;
  public exclusions!: Exclusion[];
  public hideSettings = true;
  public month!: string;
  /** the text displayed in repeats by section if monthly is selected a repeat interval (e.g. Every 23. last) */
  public monthInv!: string;
  /** the text displayed in repeats by section if monthly is selected a repeat interval (e.g. Every second tuesday) */
  public week!: string;
  /** the text displayed in repeats by section if monthly is selected a repeat interval (e.g. Every second last tuesday) */
  public weekInv!: string;
  /** the text displayed in repeats by section if yearly is selected a repeat interval (e.g. Every 23.3.) */
  public dayMonthYear!: string;
  /** the text displayed in repeats by section if yearly is selected a repeat interval (e.g. Every 25. tuesday) */
  public weekYear!: string;
  /** the text displayed in repeats by section if yearly is selected a repeat interval (e.g. Every 25. last tuesday) */
  public weekInvYear!: string;
  /** Contains strings of all countries provided by date-holidays */
  public countries: string[][];
  /** Contains strings of all states of current country */
  public states: string[][][];
  /** Contains strings of all states of current state and country in given appointment */
  public regions: string[][][];
  /** Determines wether the Selectbox 'States' of given appointment is visible or not */
  public statesVisible: boolean[];
  /** Determines wether the Selectbox 'Regions' of given appointment is visible or not */
  public regionsVisible: boolean[];
  /** Cities (for time zone settings) */
  public cities!: string[];
  /** the date format used in the date forms */
  public datePattern = /\d{4}-\d{2}-\d{2}/;
  public work!: string;
  public workInv!: string;
  public dayMonthYearInv!: string;
  public workInvYear!: string;
  public workYear!: string;

  recurringForm!: FormGroup;
  private subscription: Subscription[] = [];
  /** True while the controls are being rebuilt from the model. */
  private hydrating = false;
  /** constructs an appointment form filled with standart values  */
  constructor(
    private fb: FormBuilder, 
    public storage: StorageService, 
    public translate: TranslateService,
    private cdr: ChangeDetectorRef,
    private holidays: HolidayCatalogService
  ) {
    this.countries = this.getCountries();
    this.states = [];
    this.regions = [];
    this.statesVisible = [];
    this.regionsVisible = [];
    this.createForm();
  }

  /** checks selection and updates the form  */
  ngOnInit(): void {
    if (!this.appointment.recurringSettings) {
      this.appointment.recurringSettings = {
        // Default values for form data
        frequency: 'NEVER',
        interval: 1,
        ends: 'NEVER',
        monday: false,
        tuesday: false,
        wednesday: false,
        thursday: false,
        friday: false,
        saturday: false,
        sunday: false,
        repByMonthly: 'MONTH',
        repByYearly: 'DAYMONTHYEAR',
        count: 1,
        untilDate: this.defaultUntilDate(),
        exclusions: [],
      };
    }
    this.recurringSettings = this.appointment.recurringSettings;
    // The UNTIL picker has to start on the day the appointment already stores.
    // Without this the control keeps the form default (today + 100 years) and
    // the first reveal of the ENDS section shows a date the appointment does not
    // use; the saved date-only string is hydrated as a local picker day so the
    // calendar and the model agree in every host timezone.
    const savedUntil = pickerDayFromWallValue(this.recurringSettings.untilDate);
    if (savedUntil !== null) {
      this.recurringForm.controls['untilDate'].setValue(savedUntil);
    }
    this.subscription[0] = this.recurringForm.controls['ends'].valueChanges.subscribe((end: string) => {
      if (end === 'COUNT') {
        this.recurringForm.controls['count'].setValidators([
          Validators.min(1), Validators.required.bind(Validators), CustomValidators.integer()
        ]);
      } else {
        this.recurringForm.controls['count'].setValidators([]);
      }
      this.recurringForm.controls['count'].updateValueAndValidity();
    });
    // KL12: one explicit direction. The controls are the source for an edit and
    // every change is projected into the model the export reads before validity
    // is republished.
    this.subscription[1] = (this.recurringForm.valueChanges.subscribe(() => {
      // A rebuild writes every control from the model; projecting halfway
      // through it would write the not-yet-hydrated controls back into it.
      if (!this.hydrating) {
        this.projectForm();
      }
      this.endValidation();
    }));
    this.subscription[2] = this.translate.onLangChange.subscribe(() => {
      this.updateRepeatsBy();
      this.markForCheck();
    });
    // The model survives a collapse/reopen, the view does not, so the controls
    // are hydrated from it once the form is live.
    this.hydrateForm();
  }

  /** Marks this view dirty so OnPush refreshes after an imperative parent call. */
  public markForCheck(): void {
    this.cdr.markForCheck();
  }

  /** updates the repeats  */
  ngAfterViewChecked(): void {
    this.updateRepeatsBy();
  }

  /** get the data, checks the validaton of the reccuringsettings */
  public endValidation() {
    const recurring = this.recurringForm.controls['frequency'].value !== 'NEVER';
    const until = this.recurringForm.controls['untilDate'];
    const untilActive = recurring && this.recurringForm.controls['ends'].value === 'UNTIL';
    if (untilActive && until.disabled) until.enable({ emitEvent: false });
    if (!untilActive && until.enabled) until.disable({ emitEvent: false });
    const rows = this.recurringForm.controls['exclusions'] as FormArray;
    for (const row of rows.controls) {
      const group = row as FormGroup;
      const date = group.controls['date'];
      const active = recurring && group.controls['type'].value === 'date';
      if (active && date.disabled) date.enable({ emitEvent: false });
      if (!active && date.enabled) date.disable({ emitEvent: false });
    }
    this.appointment.valid![1] = this.recurringForm.valid;
  }

  /**
   * Writes the edited controls into the model the export reads.
   *
   * KL12: this replaces the former `[(ngModel)]` mirrors. `untilDate` and each
   * exclusion `date` keep their own listeners, because the model stores a
   * date-only string there while the control holds a picker day.
   */
  private projectForm(): void {
    const controls = this.recurringForm.controls;
    const settings = this.recurringSettings;
    settings.frequency = controls['frequency'].value as RecurringSettings['frequency'];
    settings.interval = controls['interval'].value as number;
    settings.ends = controls['ends'].value as RecurringSettings['ends'];
    settings.monday = controls['monday'].value === true;
    settings.tuesday = controls['tuesday'].value === true;
    settings.wednesday = controls['wednesday'].value === true;
    settings.thursday = controls['thursday'].value === true;
    settings.friday = controls['friday'].value === true;
    settings.saturday = controls['saturday'].value === true;
    settings.sunday = controls['sunday'].value === true;
    settings.repByMonthly = controls['repByMonthly'].value as RecurringSettings['repByMonthly'];
    settings.repByYearly = controls['repByYearly'].value as RecurringSettings['repByYearly'];
    settings.count = controls['count'].value as number | undefined;
    const groups = controls['exclusions'] as FormArray;
    for (let i = 0; i < groups.length && i < settings.exclusions.length; i++) {
      const group = groups.controls[i] as FormGroup;
      const exclusion = settings.exclusions[i];
      exclusion.type = group.controls['type'].value as string;
      exclusion.holiday_countries = group.controls['holiday_countries'].value as string | undefined;
      exclusion.holiday_states = group.controls['holiday_states'].value as string | undefined;
      exclusion.holiday_regions = group.controls['holiday_regions'].value as string | undefined;
    }
  }

  /**
   * Hydrates the controls from the model. `untilDate` is converted to a picker
   * day in `ngOnInit`, since only that control needs the calendar conversion.
   */
  private hydrateForm(): void {
    if (!this.recurringSettings) {
      return;
    }
    const settings = this.recurringSettings;
    this.recurringForm.patchValue({
      frequency: settings.frequency,
      interval: settings.interval,
      ends: settings.ends,
      monday: settings.monday,
      tuesday: settings.tuesday,
      wednesday: settings.wednesday,
      thursday: settings.thursday,
      friday: settings.friday,
      saturday: settings.saturday,
      sunday: settings.sunday,
      repByMonthly: settings.repByMonthly ?? 'MONTH',
      repByYearly: settings.repByYearly ?? 'DAYMONTHYEAR',
      count: settings.count
    });
  }

  /** The default UNTIL day: one hundred years from today, as a date-only string. */
  private defaultUntilDate(): string {
    return format(addYears(new Date(), 100), 'yyyy-MM-dd');
  }

  /** gets event data, checks the end date. Checks if it is not
   * before the first start day and updates it
   */
  endDateListener(event: { value: Date | null }): void {
    const value = event.value;
    if (value == null) {
      return;
    }
    const pickedDay = wallDayNumberFromPicker(value);
    const startDay = wallDayNumber(this.appointment.start);
    // KL08 D5/D13: the final day limits *start* days, so it is validated against
    // the first scheduled start. Comparing against the appointment end (as the
    // previous listener did) rejected valid overnight series and silently moved
    // the cutoff when an end date passed it.
    if (startDay === null || pickedDay >= startDay) {
      this.recurringSettings.untilDate = formatWallDate(new Date(pickedDay));
      return;
    }
    const saved = pickerDayFromWallValue(this.recurringSettings.untilDate);
    this.recurringForm.controls['untilDate'].setValue(saved);
  }

  /** Checks if there is an object recurringSetttings in the array, if not, adds it. */
  ngOnChanges(): void {
    if (Object.prototype.hasOwnProperty.call(this.appointment, 'recurringSettings')) {
      if (!Object.prototype.hasOwnProperty.call(this.appointment.recurringSettings!, 'exclusions')) {
        this.appointment.recurringSettings!.exclusions = [];
      }

      this.exclusions = this.appointment.recurringSettings!.exclusions;
      this.rebuildControls();
    }
  }

  /**
   * Rebuilds the scalars and the exclusion rows as one unit, so the value
   * changes they raise never project a half-hydrated form into the model.
   */
  private rebuildControls(): void {
    this.hydrating = true;
    try {
      this.hydrateForm();
      this.setExclusions(this.exclusions);
    } finally {
      this.hydrating = false;
    }
  }


  /**
   * used to translate values of the holiday database to an array
   * @return translatet array
   */
  private objectToArray(obj: Record<string, string>): string[][] {
    const result = Object.keys(obj).map(function(e) {
      return [e, obj[e]];
    });
    return result;
  }

  /**
   * returns all countries of the holiday database as an array
   * @return all countries of the holiday database as an array
   */
  public getCountries(): string[][] {
    return this.objectToArray(this.holidays.getCountries());
  }

  /**
   * returns all states of the holiday database as an array
   * @return all states of the holiday database as an array
   */
  public getStates(country: string): string[][] | undefined {
    const states = this.holidays.getStates(country);
    if (states == null || states === undefined) {
      return undefined;
    }
    return this.objectToArray(states);
  }

  /**
   * returns all regions of the holiday database as an array
   * @return all regions of the holiday database as an array
   */
  public getRegions(country: string, state: string): string[][] | undefined {
    const regions = this.holidays.getRegions(country, state);
    if (regions == null || regions === undefined) {
      return undefined;
    }
    return this.objectToArray(regions);
  }

  /**
   * sets the value for a selectbox filled with all states and grants visibility
   * @param the position of the exclusionsform (see html)
   */
  public showStates(i: number): void {
    const exclusions = this.recurringForm.controls['exclusions'] as FormArray;
    const group = exclusions.controls[i] as FormGroup;
    const country = group.controls['holiday_countries'].value as string;
    const states = this.getStates(country);
    this.states[i] = states ?? [];
    if (states !== undefined) {
      this.statesVisible[i] = true;
      this.regionsVisible[i] = false;
      // KL12: the control carries the selection; the projection writes it into
      // the model. Writing the model here would leave the select blank.
      group.controls['holiday_states'].setValue(this.states[i][0][0]);
    } else {
      this.statesVisible[i] = false;
      this.regionsVisible[i] = false;
      group.controls['holiday_states'].setValue('');
    }
    this.showRegions(i);
  }

  /**
   * sets the value for a selectbox filled with all regions and grants visibility
   * @param the position of the exclusionsform (see html)
   */
  public showRegions(i: number): void {
    const exclusions = this.recurringForm.controls['exclusions'] as FormArray;
    const group = exclusions.controls[i] as FormGroup;
    const country = group.controls['holiday_countries'].value as string;
    const state = group.controls['holiday_states'].value as string;
    const regions = this.getRegions(country, state);
    this.regions[i] = regions ?? [];
    if (regions !== undefined) {
      this.statesVisible[i] = true;
      this.regionsVisible[i] = true;
      group.controls['holiday_regions'].setValue(this.regions[i][0][0]);
    } else {
      this.regionsVisible[i] = false;
      group.controls['holiday_regions'].setValue('');
    }
  }

  /**
   * This method is used to remove an exclusion
   * @param exclusion tells which exclusion has to be removed
   */
  public removeExclusion(exclusion: Exclusion): void {
    const index = this.exclusions.indexOf(exclusion);
    if (index > -1) {
      this.exclusions.splice(index, 1);
      // KL12: rebuild the array so every rendered row keeps pointing at the
      // exclusion it edits. Leaving the stale group behind shifted the
      // projection of every later row by one.
      this.setExclusions(this.exclusions);
    }
  }

  /** creates the reccuring form */
  private createForm(): void {
    this.recurringForm = this.fb.group({
      frequency: 'NEVER',
      interval: [
        1, [
          Validators.required.bind(Validators),
          Validators.min(1),
        ]
      ],
      ends: 'NEVER',
      monday: false,
      tuesday: false,
      wednesday: false,
      thursday: false,
      friday: false,
      saturday: false,
      sunday: false,
      repByMonthly: 'MONTH',
      repByYearly: 'DAYMONTHYEAR',
      count: null,
      untilDate: [pickerDayFromWallValue(this.defaultUntilDate()), Validators.required.bind(Validators)],
      exclusions: this.fb.array([]),
    });
  }

  /**
   * This method return how many days a month has.
   * @param month the month of which the amount of days is calculated
   * @param year the year of which the amount of days of a month is calculated
   * @return This method return how many days a month has.
   */
  private getDaysInMonth(month: number, year: number): number {
    if (month === 4 || month === 6 || month === 9 || month === 11) {
      return 30;
    } else if (month === 2) {
      if ((year % 4 === 0 && year % 100 !== 0) || (year % 4 === 0 && year % 100 === 0 && year % 400 === 0)) {
        return 29;
      } else {
        return 28;
      }
    } else {
      return 31;
    }
  }

  /**
   * This method adds an empty exclusion to the creator form.
   */
  public addExclusion(): void {
    const newExclusion = <Exclusion>{
      type: 'holidays',
      holiday_countries: this.storage.settings.country != null ? this.storage.settings.country : '',
      holiday_states: this.storage.settings.state != null ? this.storage.settings.state : '',
      holiday_regions: this.storage.settings.region != null ? this.storage.settings.region : '',
      date: format(new Date(), 'yyyy-MM-dd'),
    };
    this.recurringSettings.exclusions.push(newExclusion);
    this.setExclusions(this.recurringSettings.exclusions);
    const length = this.recurringSettings.exclusions.length;
    this.showStates(length - 1);
    this.selectStoredOption(length - 1, 'holiday_states', this.storage.settings.state);
    this.showRegions(length - 1);
    this.selectStoredOption(length - 1, 'holiday_regions', this.storage.settings.region);
  }

  /**
   * Re-selects a stored state or region when the refreshed option list offers
   * it. The first option has already won at this point, which is what a manual
   * country change should show.
   */
  private selectStoredOption(index: number, control: 'holiday_states' | 'holiday_regions',
                             preferred: string | undefined): void {
    if (preferred === undefined || preferred === '') {
      return;
    }
    const options = control === 'holiday_states' ? this.states[index] : this.regions[index];
    if ((options ?? []).some(option => option[0] === preferred)) {
      const exclusions = this.recurringForm.controls['exclusions'] as FormArray;
      (exclusions.controls[index] as FormGroup).controls[control].setValue(preferred);
    }
  }

  /** this method gets the event and an number.
   * sets the date
   */
  setExclusionDate(event: { value: Date | null }, i: number): void {
    if (event.value != null) {
      this.exclusions[i].date = format(event.value, 'yyyy-MM-dd');
    }
  }

  /** gets all exclusion countries and the date and puts it
   * into and array
   */
  private setExclusions(exclusions: Exclusion[]): void {
    const exclusionFGs = exclusions.map(exclusion => this.fb.group({
        type: exclusion.type,
        holiday_countries: exclusion.holiday_countries,
        holiday_states: exclusion.holiday_states,
        holiday_regions: exclusion.holiday_regions,
        date: [pickerDayFromWallValue(exclusion.date), Validators.required.bind(Validators)],
    }));
    const exclusionsFormArray = this.fb.array(exclusionFGs);
    this.recurringForm.setControl('exclusions', exclusionsFormArray);
  }

  /**
   * This method updates the texts in the repeats-by-section (e.g.: Instead of "weekday of year" the text reads
   * "Every third Friday of the month").
   */
   public updateRepeatsBy(): void {
     const start = new Date(this.appointment.start);
     const currentDate = new Date(start.getTime());
     const day: number = start.getDay();
     const weekday: string[] = new Array<string>(7);
     const month: string[] = new Array<string>(12);
     weekday[0] = this.translate.instant('SUNDAY') as string;
     weekday[1] = this.translate.instant('MONDAY') as string;
     weekday[2] = this.translate.instant('TUESDAY') as string;
     weekday[3] = this.translate.instant('WEDNESDAY') as string;
     weekday[4] = this.translate.instant('THURSDAY') as string;
     weekday[5] = this.translate.instant('FRIDAY') as string;
     weekday[6] = this.translate.instant('SATURDAY') as string;
     month[0] = this.translate.instant('JANUARY') as string;
     month[1] = this.translate.instant('FEBRUARY') as string;
     month[2] = this.translate.instant('MARCH') as string;
     month[3] = this.translate.instant('APRIL') as string;
     month[4] = this.translate.instant('MAY') as string;
     month[5] = this.translate.instant('JUNE') as string;
     month[6] = this.translate.instant('JULY') as string;
     month[7] = this.translate.instant('AUGUST') as string;
     month[8] = this.translate.instant('SEPTEMBER') as string;
     month[9] = this.translate.instant('OCTOBER') as string;
     month[10] = this.translate.instant('NOVEMBER') as string;
     month[11] = this.translate.instant('DECEMBER') as string;
     // Monthly

     // repeat by x-th weekday of month
     currentDate.setDate(1);
     while (day !== currentDate.getDay()) {
       currentDate.setDate(currentDate.getDate() + 1);
     }
     let weeks = (start.getDate() - currentDate.getDate()) / 7 + 1;
     this.week = this.translate.instant('EVERY') + ' ';
     if (weeks === 1) {
       this.week = this.week + this.translate.instant('FIRST') + ' ';
     } else if (weeks === 2) {
       this.week = this.week + this.translate.instant('SECOND') + ' ';
     } else if (weeks === 3) {
       this.week = this.week + this.translate.instant('THIRD') + ' ';
     } else if (weeks === 4) {
       this.week = this.week + this.translate.instant('FOURTH') + ' ';
     } else {
       this.week = this.week + this.translate.instant('FIFTH') + ' ';
     }
     this.week = this.week + weekday[day] + ' ' + this.translate.instant('OF THE MONTH');

     // repeat by x-th weekday of month (count from end)
     const i = this.getDaysInMonth(start.getMonth(), start.getFullYear());
     currentDate.setDate(i);
     while (day !== currentDate.getDay()) {
       currentDate.setDate(currentDate.getDate() - 1);
     }
     weeks = (currentDate.getDate() - start.getDate()) / 7 + 1;
     this.weekInv = this.translate.instant('EVERY') + ' ';
     if (weeks === 1) {
       this.weekInv = this.weekInv + this.translate.instant('LAST') + ' ';
     } else if (weeks === 2) {
       this.weekInv = this.weekInv + this.translate.instant('SECOND LAST') + ' ';
     } else if (weeks === 3) {
       this.weekInv = this.weekInv + this.translate.instant('THIRD LAST') + ' ';
     } else if (weeks === 4) {
       this.weekInv = this.weekInv + this.translate.instant('FOURTH LAST') + ' ';
     } else {
       this.weekInv = this.weekInv + this.translate.instant('FIFTH LAST') + ' ';
     }
     this.weekInv = this.weekInv + weekday[day] + ' ' + this.translate.instant('OF THE MONTH');

     // repeat by day of month
     this.month = this.translate.instant('EVERY') + ' ' + start.getDate() + '. ' + this.translate.instant('OF THE MONTH');

     // repeat by day of month (count from end)
     this.monthInv = this.translate.instant('EVERY') + ' ';
     this.monthInv = this.monthInv + this.translate.instant('LAST DAY') + ' ' + this.translate.instant('OF THE MONTH');

     // repeat by day workday
     currentDate.setDate(1);
     currentDate.setMonth(start.getMonth());
     currentDate.setFullYear(start.getFullYear());
     let isWorkDay = start.getDay() !== 0 && start.getDay() !== 6;
     let workdays = 1;
     while (currentDate.valueOf() < start.valueOf()) {
       if (isWorkDay && currentDate.getDay() !== 0 && currentDate.getDay() !== 6) {
         workdays++;
       } else if (!isWorkDay && (currentDate.getDay() === 0 || currentDate.getDay() === 6)) {
         workdays++;
       }
       currentDate.setDate(currentDate.getDate() + 1);
     }
     this.work = this.translate.instant('EVERY') + ' ' + workdays + '. ';
     if (isWorkDay) {
       this.work = this.work + this.translate.instant('WORKDAY') + ' ';
     } else {
       this.work = this.work + this.translate.instant('WEEKENDDAY') + ' ';
     }
     this.work = this.work + this.translate.instant('OF THE MONTH');

     // repeat by day workday INVERTED
     currentDate.setDate(this.getDaysInMonth(start.getMonth() + 1, start.getFullYear()));
     currentDate.setMonth(start.getMonth());
     currentDate.setFullYear(start.getFullYear());
     isWorkDay = start.getDay() !== 0 && start.getDay() !== 6;
     workdays = 1;
     while (currentDate.valueOf() > start.valueOf()) {
       if (isWorkDay && currentDate.getDay() !== 0 && currentDate.getDay() !== 6) {
         workdays++;
       } else if (!isWorkDay && (currentDate.getDay() === 0 || currentDate.getDay() === 6)) {
         workdays++;
       }
       currentDate.setDate(currentDate.getDate() - 1);
     }
     this.workInv = this.translate.instant('EVERY') + ' ';
     if (workdays !== 1) {
       this.workInv = this.workInv + '' + workdays + '. ';
     }
     if (isWorkDay) {
       this.workInv = this.workInv + this.translate.instant('LAST') + ' ' + this.translate.instant('WORKDAY') + ' ';
     } else {
       this.workInv = this.workInv + this.translate.instant('LAST') + ' ' + this.translate.instant('WEEKENDDAY') + ' ';
     }
     this.workInv = this.workInv + this.translate.instant('OF THE MONTH');


     // yearly

      // repeat by day and month (Every 3.2.)
      this.dayMonthYear = this.translate.instant('EVERY') + ' ' + start.getDate() + '.'
      + (start.getMonth() + 1) + '. ' + this.translate.instant('OF THE YEAR');

      // repeat by last day
      this.dayMonthYearInv = this.translate.instant('EVERY') + ' ' + this.translate.instant('LAST') + ' ' +
      this.translate.instant('DAY') + ' ' + this.translate.instant('OF') + ' ' + month[start.getMonth()];

     // repeat by weekday of year INVERTED
     this.weekInvYear = this.translate.instant('EVERY') + ' ';
     const days = this.getDaysInMonth(start.getDate(), start.getFullYear()) - start.getDate();
     const countInv = -(((days - (days % 7)) / 7) + 1);
     if (countInv === -1) {
       this.weekInvYear = this.weekInvYear + this.translate.instant('LAST') + ' ';
     } else if (countInv === -2) {
       this.weekInvYear = this.weekInvYear + this.translate.instant('SECOND LAST') + ' ';
     } else if (countInv === -3) {
       this.weekInvYear = this.weekInvYear + this.translate.instant('THIRD LAST') + ' ';
     } else if (countInv === -4) {
       this.weekInvYear = this.weekInvYear + this.translate.instant('FOURTH LAST') + ' ';
     } else if (countInv === -5) {
       this.weekInvYear = this.weekInvYear + this.translate.instant('FIFTH LAST') + ' ';
     }
     this.weekInvYear = this.weekInvYear + weekday[start.getDay()] + ' ' +
      this.translate.instant('OF') + ' ';
     this.weekInvYear = this.weekInvYear + month[start.getMonth()];

     // repeat by weekday of year
     this.weekYear = this.translate.instant('EVERY') + ' ';
     const count = (start.getDate() - (start.getDate() % 7)) / 7 + 1;
     if (count === 1) {
       this.weekYear = this.weekYear + this.translate.instant('FIRST') + ' ';
     } else if (count === 2) {
       this.weekYear = this.weekYear + this.translate.instant('SECOND') + ' ';
     } else if (count === 3) {
       this.weekYear = this.weekYear + this.translate.instant('THIRD') + ' ';
     } else if (count === 4) {
       this.weekYear = this.weekYear + this.translate.instant('FOURTH') + ' ';
     } else if (count === 5) {
       this.weekYear = this.weekYear + this.translate.instant('FIFTH') + ' ';
     }
     this.weekYear = this.weekYear + weekday[start.getDay()] + ' ' +
      this.translate.instant('OF') + ' ';
     this.weekYear = this.weekYear + month[start.getMonth()];

     // repeat by day workday
     currentDate.setDate(1);
     currentDate.setMonth(start.getMonth());
     currentDate.setFullYear(start.getFullYear());
     isWorkDay = start.getDay() !== 0 && start.getDay() !== 6;
     workdays = 1;
     while (currentDate.valueOf() < start.valueOf()) {
       if (isWorkDay && currentDate.getDay() !== 0 && currentDate.getDay() !== 6) {
         workdays++;
       } else if (!isWorkDay && (currentDate.getDay() === 0 || currentDate.getDay() === 6)) {
         workdays++;
       }
       currentDate.setDate(currentDate.getDate() + 1);
     }
     this.workYear = this.translate.instant('EVERY') + ' ' + workdays + '. ';
     if (isWorkDay) {
       this.workYear = this.workYear + this.translate.instant('WORKDAY') + ' ';
     } else {
       this.workYear = this.workYear + this.translate.instant('WEEKENDDAY') + ' ';
     }
     this.workYear = this.workYear + this.translate.instant('OF') + ' ' + month[start.getMonth()];

     // repeat by day workday INVERTED
     currentDate.setDate(this.getDaysInMonth(start.getMonth() + 1, start.getFullYear()));
     currentDate.setMonth(start.getMonth());
     currentDate.setFullYear(start.getFullYear());
     isWorkDay = start.getDay() !== 0 && start.getDay() !== 6;
     workdays = 1;
     while (currentDate.valueOf() > start.valueOf()) {
       if (isWorkDay && currentDate.getDay() !== 0 && currentDate.getDay() !== 6) {
         workdays++;
       } else if (!isWorkDay && (currentDate.getDay() === 0 || currentDate.getDay() === 6)) {
         workdays++;
       }
       currentDate.setDate(currentDate.getDate() - 1);
     }
     this.workInvYear = this.translate.instant('EVERY') + ' ';
     if (workdays !== 1) {
       this.workInvYear = this.workInvYear + '' + workdays + '. ';
     }
     if (isWorkDay) {
       this.workInvYear = this.workInvYear + this.translate.instant('LAST') + ' ' + this.translate.instant('WORKDAY') + ' ';
     } else {
       this.workInvYear = this.workInvYear + this.translate.instant('LAST') + ' ' + this.translate.instant('WEEKENDDAY') + ' ';
     }
     this.workInvYear = this.workInvYear + this.translate.instant('OF') + ' ' + month[start.getMonth()];
   }
}
