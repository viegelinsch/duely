/**
 * This file loads the required components and services
 * as well as the Angular dependencies and environment configuration
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { AppointmentsService } from './appointments.service';
import { Appointment } from './appointment';
import { FormBuilder } from '@angular/forms';
import { Collision } from '../DatesAndCollisions/CollisionDetector';
import { ExportIssue, ExportNotice } from './export-plan';
import { HolidayCatalogueUnavailable } from '../DatesAndCollisions/holiday-catalogue';
import { formatZoneDate } from '../shared/wall-clock';

import { StorageService } from '../storage/storage.service';

import { TranslateService, TranslatePipe } from '@ngx-translate/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { JsonPipe } from '@angular/common';
import { AppointmentFormComponent } from './appointment-form/appointment-form.component';
/** A class used to manage multiple appointments */
@Component({
  selector: 'rac-creator',
  standalone: true,
  imports: [
    MatButtonModule,
    MatIconModule,
    TranslatePipe,
    JsonPipe,
    AppointmentFormComponent
  ],
  templateUrl: './creator.component.html',
  styleUrls: ['./creator.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [AppointmentsService]
})
export class CreatorComponent implements OnInit {
  appointments: Appointment[] = [];
  visible: boolean[] = [true];
  public valid: boolean[][] = [];
  public collisions: Collision[] = [];
  /** Blocking findings of the last export attempt (KL08 D3/D13/D14/D16). */
  public exportIssues: ExportIssue[] = [];
  /** Inclusive-day and normalization notes of the last export attempt. */
  public exportNotices: ExportNotice[] = [];

  /** constructs a CreatorComponent */
  constructor(private fb: FormBuilder, private appointmentsService: AppointmentsService, private translate: TranslateService,
    public storage: StorageService, private cdr: ChangeDetectorRef) {
  }
  /** gets all saved appointments */
  getAppointments(): Promise<void> {
    return this.appointmentsService.getAppointments().then(appointments => {
      this.appointments = appointments;
      if (this.appointments.length < 1) {
        this.addAppointment();
      }
      this.cdr.markForCheck();
    });
  }

  ngOnInit(): void {
    void this.getAppointments();
  }
  /** generates and saves a iCal file */
  generateAndSaveICAL() {
    // check for validity of inputs
    for (const appointment of this.appointmentsService.events) {
      for (const valid of appointment.valid!) {
        if (!valid) {
          alert(this.translate.instant('INVALID INPUTS'));
          return;
        }
      }
    }
    // KL10: the export plan is decided before anything is serialized or saved.
    // A blocked plan leaves the download untouched; it never writes a prefix.
    const plan = this.appointmentsService.prepareExport();
    this.exportIssues = [...plan.issues];
    this.exportNotices = [...plan.notices];
    if (!plan.ok) {
      this.cdr.markForCheck();
      return;
    }
    let text: string;
    try {
      text = this.appointmentsService.getICalString();
    } catch (error) {
      // KL16: the catalogue chunk is loaded before this route activates, so this
      // is a failed load, not a missing one. Refuse the download rather than
      // write a calendar that silently drops the user's holiday exclusions.
      if (error instanceof HolidayCatalogueUnavailable) {
        this.exportIssues = [{code: 'CATALOGUE_UNAVAILABLE', appointment: 0}];
        this.cdr.markForCheck();
        return;
      }
      throw error;
    }
    this.storage.saveText(text);
    this.collisions = this.appointmentsService.getCollisions();
    this.cdr.markForCheck();
  }
  /** Localized text for one blocking export finding. */
  exportIssue(issue: ExportIssue): string {
    return this.translate.instant('EXPORT ISSUE ' + issue.code, {detail: issue.detail ?? ''}) as string;
  }
  /**
   * Calendar day of one collision, read in the context it was recorded in: the
   * event zone for a named event, the wall clock for a floating one and the DATE
   * label for an all-day one (KL09).
   */
  collisionDate(collision: Collision): string {
    return formatZoneDate(collision.date, collision.timezone);
  }
  /** Localized text for one export notice. */
  exportNotice(notice: ExportNotice): string {
    return this.translate.instant('EXPORT NOTICE ' + notice.code, {detail: notice.detail ?? ''}) as string;
  }
  /** adds an appointment form */
  addAppointment(): void {
    this.appointmentsService.addAppointment(null);
    this.visible[this.visible.length] = true;
  }


  /**
   * removes an appointment form
   * @param pos the position in the appointments array
   */
  removeAppointment(appointment: Appointment, pos: number) {
    this.appointmentsService.removeAppointment(appointment);
    this.visible.splice(pos , 1);
  }
}
