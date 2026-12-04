/**
 * This file loads the required components and services
 * as well as the Angular dependencies and environment configuration
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import {
  Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, ElementRef, Injector, QueryList,
  ViewChildren, afterNextRender
} from '@angular/core';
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
  /** True while the last Save attempt was refused for invalid input (KL32). */
  public validationBlocked = false;
  /** Chevron triggers of the rendered cards, in card order (KL29). */
  @ViewChildren('appointmentToggle', {read: ElementRef})
  private appointmentToggles!: QueryList<ElementRef<HTMLButtonElement>>;

  /** constructs a CreatorComponent */
  constructor(private fb: FormBuilder, private appointmentsService: AppointmentsService, private translate: TranslateService,
    public storage: StorageService, private cdr: ChangeDetectorRef, private injector: Injector,
    private host: ElementRef<HTMLElement>) {
  }
  /** gets all saved appointments */
  getAppointments(): Promise<void> {
    return this.appointmentsService.getAppointments().then(appointments => {
      this.appointments = appointments;
      if (this.appointments.length < 1) {
        this.addAppointment();
      }
      this.alignVisibility();
      this.cdr.markForCheck();
    });
  }

  ngOnInit(): void {
    void this.getAppointments();
  }
  /** generates and saves a iCal file */
  async generateAndSaveICAL(): Promise<void> {
    // check for validity of inputs
    for (const appointment of this.appointmentsService.events) {
      for (const valid of appointment.valid!) {
        if (!valid) {
          // KL32: invalid input is reported inline in the same card shape as a
          // blocked export, instead of a native blocking alert. The stale
          // export findings are dropped so two blockers never compete, and
          // focus moves to the control that needs fixing (afterNextRender,
          // because the card has to exist before it can be the fallback).
          this.validationBlocked = true;
          this.exportIssues = [];
          this.exportNotices = [];
          this.cdr.markForCheck();
          this.focusFirstInvalid();
          return;
        }
      }
    }
    this.validationBlocked = false;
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
    // KL33: the desktop build writes through the main process, so a refused
    // write comes back as a rejection instead of being lost. Cancelling the
    // save dialogue resolves - that is a decision - so only a real failure is
    // reported, in the same card as a blocked export.
    try {
      await this.storage.saveText(text, undefined, this.translate.instant('SAVE CALENDAR DATA') as string);
    } catch {
      this.exportIssues = [{code: 'SAVE_FAILED', appointment: 0}];
      this.cdr.markForCheck();
      return;
    }
    this.collisions = this.appointmentsService.getCollisions();
    this.cdr.markForCheck();
  }
  /**
   * KL32: focuses the first invalid control once the blocked card is rendered.
   * Native controls are preferred; a UI5 picker keeps its input in its own
   * shadow root, so when only a picker is invalid the card itself takes focus.
   */
  private focusFirstInvalid(): void {
    afterNextRender(() => {
      const host = this.host.nativeElement;
      const control = Array.from(host.querySelectorAll<HTMLElement>('input, textarea, select'))
        .find(element => element.closest('.ng-invalid') !== null);
      (control ?? host.querySelector<HTMLElement>('[data-identifier="validation-blocked"]'))?.focus();
    }, {injector: this.injector});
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
    this.alignVisibility();
  }


  /**
   * removes an appointment form
   * @param pos the position in the appointments array
   */
  removeAppointment(appointment: Appointment, pos: number) {
    this.appointmentsService.removeAppointment(appointment);
    this.visible.splice(pos, 1);
    // KL29: the clicked button leaves the DOM with its card, so the browser
    // would move focus to the body and a keyboard user would lose the list.
    // Focus the card that took the freed position, or the one before it when
    // the last card was removed. Survivors keep their own expansion and their
    // own model; nothing else is touched.
    this.focusCard(Math.min(pos, this.visible.length - 1));
  }

  /** Focuses the chevron of one rendered card after the next render (KL29). */
  private focusCard(index: number): void {
    if (index < 0) {
      return;
    }
    afterNextRender(() => {
      this.appointmentToggles.toArray()[index]?.nativeElement.focus();
    }, {injector: this.injector});
  }

  /**
   * Keeps one visibility entry per rendered card.
   *
   * KL29: the two arrays are index-aligned, and an entry that never existed
   * would render a card collapsed while its neighbours are open, so the list
   * shows fewer forms than appointments.
   */
  private alignVisibility(): void {
    while (this.visible.length < this.appointments.length) {
      this.visible.push(true);
    }
  }
}
