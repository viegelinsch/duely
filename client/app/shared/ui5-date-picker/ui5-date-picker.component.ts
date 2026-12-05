import {
  AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef,
  ErrorHandler, EventEmitter, forwardRef, Inject, Input, NgZone, OnChanges, OnDestroy, Output, ViewChild
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import {
  ControlValueAccessor, NG_VALIDATORS, NG_VALUE_ACCESSOR, ValidationErrors, Validator
} from '@angular/forms';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import type DatePicker from '@ui5/webcomponents/dist/DatePicker.js';
import { StorageService } from '../../storage/storage.service';
import { Ui5DatePickerRuntime, type Ui5PickerElement } from './ui5-date-picker-runtime.service';

/** Parse calendar parts, never new Date('yyyy-MM-dd') (which is UTC). */
export function ui5PickerDay(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]), month = Number(match[2]) - 1, day = Number(match[3]);
  const result = new Date(2000, 0, 1);
  result.setFullYear(year, month, day);
  return result.getFullYear() === year && result.getMonth() === month && result.getDate() === day
    ? result : null;
}

export function ui5PickerText(value: Date | null): string {
  if (value === null || !Number.isFinite(value.getTime())) return '';
  return `${String(value.getFullYear()).padStart(4, '0')}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}`;
}

/** Parse the localized UI5 text into a UTC-field wall clock, never an instant. */
export function ui5DateTimeValue(text: string, language: string, dateOnly = false): Date | null {
  const pattern = dateOnly
    ? (language === 'de' ? /^(\d{2})\.(\d{2})\.(\d{4})$/ : /^(\d{2})\/(\d{2})\/(\d{4})$/)
    : (language === 'de' ? /^(\d{2})\.(\d{2})\.(\d{4}), (\d{2}):(\d{2}):(\d{2})$/
      : /^(\d{2})\/(\d{2})\/(\d{4}), (\d{2}):(\d{2}):(\d{2}) (AM|PM)$/);
  const match = pattern.exec(text);
  if (!match) return null;
  const year = Number(match[3]);
  const month = Number(match[language === 'de' ? 2 : 1]) - 1;
  const day = Number(match[language === 'de' ? 1 : 2]);
  let hour = dateOnly ? 0 : Number(match[4]);
  const minute = dateOnly ? 0 : Number(match[5]);
  const second = dateOnly ? 0 : Number(match[6]);
  if (!dateOnly && language !== 'de') {
    if (hour < 1 || hour > 12) return null;
    hour = hour % 12 + (match[7] === 'PM' ? 12 : 0);
  }
  if (hour > 23 || minute > 59 || second > 59) return null;
  const value = new Date(0);
  value.setUTCFullYear(year, month, day);
  value.setUTCHours(hour, minute, second, 0);
  if (value.getUTCFullYear() !== year || value.getUTCMonth() !== month || value.getUTCDate() !== day) return null;
  // Date-only CVAs retain the host-local Material picker-day contract.
  return dateOnly ? ui5PickerDay(`${match[3]}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`) : value;
}

export function ui5DateTimeText(value: Date | null, language: string, dateOnly = false): string {
  if (value === null || !Number.isFinite(value.getTime())) return '';
  const pad = (part: number): string => String(part).padStart(2, '0');
  const year = String(dateOnly ? value.getFullYear() : value.getUTCFullYear()).padStart(4, '0');
  const month = pad((dateOnly ? value.getMonth() : value.getUTCMonth()) + 1);
  const day = pad(dateOnly ? value.getDate() : value.getUTCDate());
  const date = language === 'de' ? `${day}.${month}.${year}` : `${month}/${day}/${year}`;
  if (dateOnly) return date;
  const hour = value.getUTCHours();
  const time = `${pad(language === 'de' ? hour : hour % 12 || 12)}:${pad(value.getUTCMinutes())}:${pad(value.getUTCSeconds())}`;
  return `${date}, ${time}${language === 'de' ? '' : hour >= 12 ? ' PM' : ' AM'}`;
}

/** Basic UI5 DateTimePicker, with a date-only fallback for all-day events. */
@Component({
  selector: 'rac-ui5-date-picker',
  standalone: true,
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => Ui5DatePickerComponent), multi: true },
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => Ui5DatePickerComponent), multi: true }
  ],
  template: `
    <label [attr.for]="pickerId" data-identifier="picker-caption">{{ label }}</label>
    <div #mount></div>
    @if (invalid || loadFailed) {
      <span class="error" role="alert">{{ (dateOnly ? 'INVALID DATE' : 'INVALID DATE AND TIME') | translate }}</span>
    }
  `,
  styles: `
    :host { display: block; flex: 1 1 auto; min-width: 0; }
    /* The size is a variable so a caller whose row has no second caption can
       raise it without forking the control: the appointment form sets it 1.3x
       (KL43) on its From/To rows. */
    label { display: block; font-size: var(--duely-picker-label-size, 0.875rem); margin-bottom: 0.25rem; }
    .error { display: block; color: var(--mat-sys-error); font-size: 0.875rem; }
  `
})
export class Ui5DatePickerComponent implements ControlValueAccessor, Validator, AfterViewInit, OnChanges, OnDestroy {
  private static nextId = 0;
  readonly pickerId = `ui5-date-${Ui5DatePickerComponent.nextId++}`;
  @Input() label = '';
  @Input() dateOnly = false;
  @Output() dateChange = new EventEmitter<{ value: Date | null }>();
  @ViewChild('mount', { static: true }) mount!: ElementRef<HTMLDivElement>;
  invalid = false;
  loadFailed = false;
  private picker?: Ui5PickerElement;
  private value: Date | null = null;
  /** A model value the wrapper held back because the field holds focus (KL51). */
  private pendingText?: string;
  private disabled = false;
  private destroyed = false;
  private observer?: MutationObserver;
  private subscriptions = new Subscription();
  private onChange: (value: Date | null) => void = () => {};
  private onTouched: () => void = () => {};
  private validatorChanged: () => void = () => {};

  constructor(
    private runtime: Ui5DatePickerRuntime,
    private translate: TranslateService,
    private storage: StorageService,
    @Inject(DOCUMENT) private document: Document,
    private zone: NgZone,
    private changeDetector: ChangeDetectorRef,
    private errors: ErrorHandler
  ) {}

  ngAfterViewInit(): void {
    // KL26: a language change is the only event that may drop a draft. The same
    // picker is re-rendered from the model in the new format, so text typed in
    // the old format is never reinterpreted and its parse error cannot outlive it.
    this.subscriptions.add(this.translate.onLangChange.subscribe(() => { void this.configure(true); }));
    this.observer = new MutationObserver(() => { void this.configure(); });
    this.observer.observe(this.document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    void this.initialize();
  }

  ngOnChanges(): void { this.syncPicker(); }

  private language(): string {
    return (this.translate.getCurrentLang() || this.storage.settings.language) === 'de' ? 'de' : 'en';
  }

  private dark(): boolean {
    return this.document.documentElement.getAttribute('data-theme') === 'dark';
  }

  private async initialize(): Promise<void> {
    try {
      const picker = await this.runtime.create(this.language(), this.dark(), this.dateOnly);
      if (this.destroyed) return;
      this.picker = picker;
      picker.id = this.pickerId;
      picker.style.width = '100%';
      // Preserve the system-font policy; do not download SAP font faces.
      picker.style.setProperty('--sapFontFamily', 'inherit');
      picker.hideWeekNumbers = false;
      picker.addEventListener('change', this.commit);
      picker.addEventListener('focusout', this.touch);
      this.syncPicker();
      this.mount.nativeElement.appendChild(picker);
    } catch (error) { this.fail(error); }
  }

  private async configure(languageChanged = false): Promise<void> {
    try {
      await this.runtime.configure(this.language(), this.dark());
      if (this.destroyed) return;
      if (languageChanged) this.clearDraftError();
      this.syncPicker();
    } catch (error) { this.fail(error); }
  }

  /**
   * KL26: the model owns the value, so a language switch discards the draft and
   * clears the state that described it. `syncPicker` then re-renders the model
   * text in the new format and leaves `valueState` at `None`.
   */
  private clearDraftError(): void {
    if (!this.invalid) return;
    this.invalid = false;
    this.validatorChanged();
    this.changeDetector.markForCheck();
  }

  private syncPicker(): void {
    if (!this.picker) return;
    this.picker.accessibleName = this.label;
    const dateFormat = this.language() === 'de' ? 'dd.MM.yyyy' : 'MM/dd/yyyy';
    const timeFormat = this.language() === 'de' ? ', HH:mm:ss' : ', hh:mm:ss a';
    this.picker.displayFormat = dateFormat + (this.dateOnly ? '' : timeFormat);
    // UI5 validates typed input against valueFormat, so keep both formats equal.
    // The Angular adapter, not the visible text, owns the wall-clock model.
    this.picker.valueFormat = this.picker.displayFormat;
    this.picker.disabled = this.disabled;
    this.picker.valueState = this.invalid ? 'Negative' : 'None';
    this.applyText(ui5DateTimeText(this.value, this.language(), this.dateOnly));
  }

  /**
   * KL51: the model may only write the field it is not standing in. UI5 applies
   * a programmatic `value` in its own render pass, a frame after the assignment,
   * and that write to the inner <input> collapses the caret selection — so text
   * composed against the old selection (a browser-level insert) lands at the
   * wrong offset and the change handler then rejects it (KL49). Three rules close
   * that window from this side: a write equal to the text already shown clears a
   * held write and touches nothing (UI5 compares the string, so the assignment
   * itself would be a no-op); a write that would change the text waits for
   * `focusout` while the user is in the field, so their draft is never rewritten
   * underneath them; and away from focus the write is settled by rendering it in
   * this same task.
   */
  private applyText(text: string): void {
    if (!this.picker) return;
    if (this.picker.value === text) {
      this.pendingText = undefined;
      return;
    }
    if (this.document.activeElement === this.picker) {
      this.pendingText = text;
      return;
    }
    this.pendingText = undefined;
    this.picker.value = text;
    // An element not yet in the document is rendered by UI5 when it connects.
    if (this.picker.isConnected) this.runtime.settle(this.picker);
  }

  /** Applies a write held back while the field held focus; an invalid draft stays. */
  private flushPending(): void {
    const text = this.pendingText;
    this.pendingText = undefined;
    if (text === undefined || this.invalid) return;
    this.applyText(text);
  }

  private fail(error: unknown): void {
    if (this.destroyed) return;
    this.loadFailed = true;
    this.validatorChanged();
    this.changeDetector.markForCheck();
    this.errors.handleError(error);
  }

  // Match the Basic sample's commit boundary. UI5 input events carry the last
  // committed value; changing valueState during typing can reset its live text.
  private commit = (event: Event): void => {
    if (!(event instanceof CustomEvent) || this.disabled) return;
    const detail = event.detail as DatePicker['eventDetails']['change'];
    this.zone.run(() => {
      const day = ui5DateTimeValue(detail.value, this.language(), this.dateOnly);
      this.invalid = detail.value !== '' && (!detail.valid || day === null);
      if (this.picker) this.picker.valueState = this.invalid ? 'Negative' : 'None';
      if (!this.invalid) {
        this.value = day;
        this.onChange(day);
        this.dateChange.emit({ value: day });
      }
      this.validatorChanged();
      this.changeDetector.markForCheck();
    });
  };

  private touch = (): void => {
    this.zone.run(() => {
      this.onTouched();
      this.flushPending();
    });
  };

  writeValue(value: Date | null): void {
    this.value = value;
    this.invalid = false;
    this.syncPicker();
  }
  registerOnChange(fn: (value: Date | null) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(disabled: boolean): void { this.disabled = disabled; this.syncPicker(); }
  validate(): ValidationErrors | null {
    return this.invalid || this.loadFailed ? { ui5DateParse: true } : null;
  }
  registerOnValidatorChange(fn: () => void): void { this.validatorChanged = fn; }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.subscriptions.unsubscribe();
    this.observer?.disconnect();
    if (this.picker) {
      this.picker.removeEventListener('change', this.commit);
      this.picker.removeEventListener('focusout', this.touch);
      this.picker.remove();
    }
  }
}
