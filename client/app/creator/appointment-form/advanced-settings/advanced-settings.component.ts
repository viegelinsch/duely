/**
 * This file contains the Advanced Settings.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { Component, Input, OnInit, OnChanges, ChangeDetectionStrategy } from '@angular/core';
import { StorageService } from '../../../storage/storage.service';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { timeZoneNames } from '../../../shared/time-zone-names';
import { DEFAULT_EVENT_TIMEZONE } from '../../export-plan';
import type { Appointment } from '../../appointment';

/**
 * Component to handle all settings contained in 'other' section.
 */
@Component({
  selector: 'rac-advanced-settings',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    TranslatePipe
  ],
  templateUrl: './advanced-settings.component.html',
  styleUrls: ['./advanced-settings.component.scss']
})

export class AdvancedSettingsComponent implements OnInit, OnChanges {
  @Input() appointment!: Appointment;

  public hideSettings = true;
  protected timeZoneNames: string[];
  status!: string | undefined;
  timezone!: string | undefined;
  private subscription: Subscription = new Subscription();


  advancedForm!: FormGroup;
  /** constructs a AdvancedSettingsComponent */
  constructor(public fb: FormBuilder, public storage: StorageService, private translate: TranslateService) {
    this.timeZoneNames = timeZoneNames(this.storage.settings.timeZone);
  }
  /** creates settings form */
  ngOnInit() {
    this.status = this.appointment.status;
    this.timezone = this.chosenTimezone();
    this.timeZoneNames = timeZoneNames(this.timezone === 'floating' ? undefined : this.timezone);
    this.createForm();
    this.appointment.timezone = this.timezone === 'floating' ? undefined : this.timezone;
    this.appointment.floating = this.timezone === 'floating' ? true : undefined;
    this.subscription.add(this.advancedForm.valueChanges.subscribe(() => this.endValidation()));
  }

  /** checks is timezone is changend if not its set floating, gets status change */
  ngOnChanges() {
    this.timezone = this.chosenTimezone();
    this.status = this.appointment.status;
    // A saved identifier outside the enumerated set (a legacy Moment alias) is
    // still listed, so the select shows the stored value instead of the first
    // zone in the list.
    this.timeZoneNames = timeZoneNames(this.timezone === 'floating' ? undefined : this.timezone);
    // KL12: the controls are hydrated from the model. ngOnChanges runs before
    // ngOnInit on the first pass, when the form does not exist yet.
    this.advancedForm?.patchValue({status: this.status, timezone: this.timezone});
  }

  /**
   * The event zone this form starts with.
   *
   * The appointment's own value wins; a stored preference is the fallback, and
   * a floating preference no longer yields an implicit floating event because
   * Europe/Berlin is the mandatory default (KL10 user decision, 2026-11-27).
   * Both entry points resolve it the same way, so reopening a form can never
   * swap the zone under the user.
   */
  private chosenTimezone(): string {
    if (this.appointment.floating === true || this.appointment.timezone === 'floating') {
      return 'floating';
    }
    if (this.appointment.timezone) {
      return this.appointment.timezone;
    }
    const stored = this.storage.settings.timeZone;
    return stored !== undefined && stored !== null && stored !== 'floating' && stored !== ''
      ? stored : DEFAULT_EVENT_TIMEZONE;
  }

  /** gets the data, checks if the form is valid */
  endValidation() {
    this.appointment.valid![3] = this.advancedForm.valid;
  }

  /** sets timezone and status if changed */
  updateAppointment(): void {
    // KL12: the control is the source for this edit; the fields mirror it for the
    // template and the model is written in one place.
    this.status = this.advancedForm.controls['status'].value as string | undefined;
    this.timezone = this.advancedForm.controls['timezone'].value as string | undefined;
    this.appointment.status = this.status;
    this.appointment.floating = this.timezone === 'floating';
    this.appointment.timezone = this.timezone === 'floating' ? undefined : this.timezone;
  }

  /** creates the settings form */
  private createForm(): void {
    this.advancedForm = this.fb.group({
      status: this.status,
      timezone: this.timezone
    });
  }

}
