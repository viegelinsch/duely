/**
 * This file contains a service, which handles multiple alarms.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { Component, Input, OnChanges, OnInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators  } from '@angular/forms';
import { AlarmData } from '../../alarmData';
import { alarmTrigger } from '../../alarm-trigger';
import { Subscription } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import type { Appointment } from '../../appointment';
import { StorageService } from '../../../storage/storage.service';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

/**
 * A service handling multiple alarms.
 */
@Component({
  selector: 'rac-alarm-settings',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    TranslatePipe
  ],
  templateUrl: './alarm-settings.component.html',
  styleUrls: ['./alarm-settings.component.scss']
})
export class AlarmSettingsComponent implements OnChanges, OnInit, OnDestroy {
  @Input() appointment!: Appointment;
  alarms!: AlarmData[];
  /** used to get data from html formular */
  alarmsForm!: FormGroup;
  private subscription = new Subscription();
  /** Per-row subscriptions; replaced together with the form array they follow. */
  private alarmSubscriptions = new Subscription();

  /** constructs a AdvancedSettingsComponent */
  constructor(private fb: FormBuilder, public storage: StorageService, public translate: TranslateService) {
    this.createForm();
  }
 /** when alram values changes it validates it */
  ngOnInit(): void {
    this.subscription.add(this.alarmsForm.valueChanges.subscribe(() => this.endValidation()));
  }

 /** checks if alarm is in the object, and if not adds it */
  ngOnChanges(): void {
    if (!this.appointment.alarms) {
      this.appointment.alarms = [];
    }

    this.alarms = this.appointment.alarms;
    this.setAlarms(this.alarms);
  }

  /** creates the alarm form */
  createForm(): void {
    this.alarmsForm = this.fb.group({
      alarms: this.fb.array([])
    });
  }

  /** typed accessor for the alarms FormArray so the template can reach per-group controls */
  get alarmsArray(): FormArray<FormGroup> {
    return this.alarmsForm.controls['alarms'] as FormArray<FormGroup>;
  }

  /** destroys the subcribtion */
  ngOnDestroy() {
    this.subscription.unsubscribe();
    this.alarmSubscriptions.unsubscribe();
  }

  /** gets alarm data and validates it */
  endValidation() {
    this.appointment.valid![2] = this.alarmsForm.valid;
  }

  /** creates alarm */
  public addAlarm(): void {
    const newAlarm = <AlarmData>{
      type: 'display',
      triggerDelay: 10,
      triggerUnit: 'MINUTES',
      repeat: 1,
      intervalMinutes: 5
    };
    this.recalculateTrigger(newAlarm);
    this.recalculateInterval(newAlarm);
    this.alarms.push(newAlarm);
    this.setAlarms(this.alarms);
  }

  /** removes one alarm */
  public removeAlarm(alarm: AlarmData): void {
    const index = this.alarms.indexOf(alarm);
    if (index > -1) {
      this.alarms.splice(index, 1);
      // KL12: rebuild the array so every rendered row keeps pointing at the
      // alarm it edits. Leaving the stale group behind shifted the projection
      // of every later row by one.
      this.setAlarms(this.alarms);
    }
  }

  /** gets alarm data and creates an array */
  setAlarms(alarms: AlarmData[]): void {
    this.alarmSubscriptions.unsubscribe();
    this.alarmSubscriptions = new Subscription();
    const alarmFGs = alarms.map((alarm, index) => {
      const group: FormGroup = this.fb.group({
        type: alarm.type,
        triggerDelay: [
          alarm.triggerDelay, [
            Validators.required.bind(Validators)
          ]
        ],
        triggerUnit: alarm.triggerUnit,
        repeat: [
          alarm.repeat, [
            Validators.required.bind(Validators)
          ]
        ],
        // KL12: the stored minutes are what this row edits, so they win over a
        // value re-derived from the seconds. Seeding from `interval` alone made
        // the first edit of any field overwrite a stored `intervalMinutes`.
        intervalMinutes: alarm.intervalMinutes ?? (alarm.interval ? alarm.interval / 60 : 1),
        description: alarm.description,
      });
      this.alarmSubscriptions.add(group.controls['repeat'].valueChanges.subscribe(() => {
        if (group.controls['repeat'].value > 1) {
          group.controls['intervalMinutes'].setValidators([Validators.required.bind(Validators), Validators.min(1)]);
        } else {
          group.controls['intervalMinutes'].setValidators([]);
        }
      }));
      // KL12: the group is the source for this row; the alarm object is written
      // from it, replacing the former [(ngModel)] mirrors.
      this.alarmSubscriptions.add(group.valueChanges.subscribe(() => this.projectAlarm(index)));
      return group;
    });
    this.alarmsForm.setControl('alarms', this.fb.array(alarmFGs));
  }

  /** Writes one edited row into the alarm the export reads. */
  private projectAlarm(index: number): AlarmData | undefined {
    const alarm = this.alarms[index];
    const group = this.alarmsArray.at(index) as FormGroup | undefined;
    if (alarm === undefined || group === undefined) {
      return undefined;
    }
    const controls = group.controls;
    alarm.type = controls['type'].value as string | undefined;
    alarm.triggerDelay = controls['triggerDelay'].value as number;
    alarm.triggerUnit = controls['triggerUnit'].value as AlarmData['triggerUnit'];
    alarm.repeat = controls['repeat'].value as number;
    alarm.intervalMinutes = controls['intervalMinutes'].value as number | undefined;
    alarm.description = controls['description'].value as string | undefined;
    return alarm;
  }

  /** Projects a row before a handler derives the stored trigger from it. */
  public onTriggerChange(index: number): void {
    const alarm = this.projectAlarm(index);
    if (alarm !== undefined) {
      this.recalculateTrigger(alarm);
    }
  }

  /** Projects a row before a handler derives the stored interval from it. */
  public onIntervalChange(index: number): void {
    const alarm = this.projectAlarm(index);
    if (alarm !== undefined) {
      this.recalculateInterval(alarm);
    }
  }

  /** gets the alarm distanze and recalculates it as date */
  public recalculateTrigger(alarm: AlarmData): void {
    alarm.trigger = alarmTrigger(this.appointment.start, alarm);
  }

  /** get alarm intervall and caculates it to minutes */
  public recalculateInterval(alarm: AlarmData): void {
    if (alarm.intervalMinutes != null) {
      alarm.interval = alarm.intervalMinutes * 60;
    }
  }

}
