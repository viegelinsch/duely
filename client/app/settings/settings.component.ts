/**
 * This file defines the settings logic.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HolidayCatalogService } from '../DatesAndCollisions/HolidayCatalogService';
import { timeZoneNames } from '../shared/time-zone-names';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { StorageService, DEFAULT_REDIRECT_AFTER_404, MAX_REDIRECT_AFTER_404 } from '../storage/storage.service';
import type { PinnedSetting } from '../storage/pinned-settings';
import { ThemeService } from '../theme/theme.service';
import { CustomValidators } from '../validation/custom-validators';

/**
 * Handles the loading and saving of the settings.
 * Additional it refreshes the selectboxes if needed.
 */
@Component({
  selector: 'rac-settings',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatSlideToggleModule,
    TranslatePipe
  ],
  templateUrl: './settings.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent implements OnInit {


  public settingsForm: FormGroup = new FormGroup({});
  // locations exclusions:
  public countries: string[][] = [];
  public states: string[][] = [];
  public regions: string[][] = [];
  public statesVisible = false;
  public regionsVisible = false;
  /** names of time zones */
  public timeZoneNames: string[];

  /** contructs the settings and sets defaults  */
  constructor(private fb: FormBuilder, private router: Router, private storage: StorageService,
              protected translate: TranslateService, private theme: ThemeService,
              private holidays: HolidayCatalogService) {
    this.timeZoneNames = timeZoneNames(this.storage.settings.timeZone);
  }

  /** creates fthe form */
  ngOnInit() {
    this.countries = this.getCountries();
    this.states = [];
    this.regions = [];
    this.statesVisible = false;
    this.regionsVisible = false;
    this.createForm();
    this.showStates();
    this.showRegions();
  }

  /**
   * This Method fills all fields in the settings form with standart values or loaded values.
   */
  createForm(): void {
      this.settingsForm = this.fb.group({
        location: this.fb.group({
          location_countries: this.storage.settings.country,
          location_states:  this.storage.settings.state,
          location_regions: this.storage.settings.region
        }),
        timezone: this.storage.settings.timeZone,
        language: this.storage.settings.language,
        color: this.storage.settings.color,
        debug: this.storage.settings.debug,
        calendarName: [this.storage.settings.calendarName, CustomValidators.trimmedRequired()],
        calendarProdId: [this.storage.settings.calendarProdId, CustomValidators.trimmedRequired()],
        // KL23: the URL is optional; a blank value omits the property on export.
        calendarUrl: this.storage.settings.calendarUrl,
        // mat-slide-toggle is boolean; the persisted setting is 'light' | 'dark'.
        // Convert at the storage boundary so the reactive control stays boolean.
        themeMode: this.storage.settings.themeMode === 'dark',
        // T14: whole seconds before the not-found view returns home; 0 keeps it.
        redirectAfter404: Number(this.storage.settings.redirectAfter404),
      });
  }

  /**
   * Shows a pinned field as text instead of its control (T16).
   * @param key A settings key
   * @return True when the deployment pinned this field
   */
  public isPinned(key: PinnedSetting): boolean {
    return this.storage.isPinned(key);
  }

  /**
   * @param key A pinned settings key
   * @return The value the deployment pinned
   */
  public pinnedValue(key: PinnedSetting): string {
    return this.storage.pinnedValue(key);
  }

  /** gets the language stringe
    * @return gives out the language
    */
  public getFullLanguage(lang: string): string {
    if (lang === 'de') {
      return 'Deutsch';
    }
    return 'English';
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
  public showStates(): void {
    const location = this.settingsForm.controls['location'] as FormGroup;
    const country = location.controls['location_countries'].value as string;
    if (country === undefined || country === '') {
      return;
    }
    const states = this.getStates(country);
    this.states = states ?? [];
    if (states !== undefined) {
      this.statesVisible = true;
      this.regionsVisible = false;
    } else {
      this.statesVisible = false;
      this.regionsVisible = false;
      location.controls['location_states'].setValue('');
    }
  }

  /**
   * sets the value for a selectbox filled with all regions and grants visibility
   * @param the position of the exclusionsform (see html)
   */
  public showRegions(): void {
    const location = this.settingsForm.controls['location'] as FormGroup;
    const country = location.controls['location_countries'].value as string;
    const state = location.controls['location_states'].value as string;
    if (country === undefined || state === undefined
      || country === '' || state === '') {
      return;
    }
    const regions = this.getRegions(country, state);
    this.regions = regions ?? [];
    if (regions !== undefined) {
      this.statesVisible = true;
      this.regionsVisible = true;
    } else {
      this.statesVisible = true;
      this.regionsVisible = false;
      location.controls['location_regions'].setValue('');
    }
  }

  /**
   * this method is used for saving and returning back to the basepage
   */
  public save(): void {
    // KL23: a blank Name/Product ID would reach ical-generator, which then
    // substitutes its own `//sebbo.net//ical-generator//EN` PRODID into the
    // user's export. The form blocks that before anything is persisted.
    if (this.settingsForm.invalid) {
      this.settingsForm.markAllAsTouched();
      return;
    }
    const location = this.settingsForm.controls['location'] as FormGroup;
    const settings = {
      color: this.settingsForm.controls['color'].value as string,
      language: this.settingsForm.controls['language'].value as string,
      timeZone: this.settingsForm.controls['timezone'].value as string,
      country: location.controls['location_countries'].value as string,
      state: location.controls['location_states'].value as string,
      region: location.controls['location_regions'].value as string,
      debug: this.settingsForm.controls['debug'].value as string,
      calendarName: (this.settingsForm.controls['calendarName'].value as string).trim(),
      calendarProdId: (this.settingsForm.controls['calendarProdId'].value as string).trim(),
      calendarUrl: (this.settingsForm.controls['calendarUrl'].value as string).trim(),
      themeMode: this.settingsForm.controls['themeMode'].value ? 'dark' : 'light',
      redirectAfter404: this.redirectAfter404(),
    };
    this.storage.saveSettings(settings);
    this.translate.use(settings.language);
    this.theme.apply();
    this.goHome();
  }

  /**
   * Reads the redirect delay from the form.
   * @return Whole seconds from 0 to MAX_REDIRECT_AFTER_404, as stored text
   */
  private redirectAfter404(): string {
    const raw = this.settingsForm.controls['redirectAfter404'].value as unknown;
    if (raw === null || raw === '') {
      return DEFAULT_REDIRECT_AFTER_404;
    }
    const seconds = Math.trunc(Number(raw));
    if (!Number.isFinite(seconds) || seconds < 0) {
      return DEFAULT_REDIRECT_AFTER_404;
    }
    return String(Math.min(MAX_REDIRECT_AFTER_404, seconds));
  }

  /**
   * this method is used and returning back to the basepage without saving
   */
  public cancel(): void {
    // Cancel discards unsaved edits; it must NOT persist anything. The previous
    // `saveSettings({})` fallback wiped the whole blob (theme, iCal metadata,
    // location) because saveSettings replaces it wholesale.
    this.goHome();
  }

  /**
   * this method sets the router-navigation to the basepage
   */
  public goHome(): void {
    void this.router.navigate(['/']);
  }

}
