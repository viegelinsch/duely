import { Component } from '@angular/core';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { StorageService } from '../../storage/storage.service';
import { Ui5DatePickerComponent, ui5DateTimeText, ui5DateTimeValue, ui5PickerDay, ui5PickerText } from './ui5-date-picker.component';
import { type Ui5PickerElement, Ui5DatePickerRuntime } from './ui5-date-picker-runtime.service';
import { provideTestUi5Runtime } from './ui5-date-picker.testing';

@Component({
  imports: [ReactiveFormsModule, Ui5DatePickerComponent],
  template: `<rac-ui5-date-picker label="Start date" [dateOnly]="true" [formControl]="date" (dateChange)="last = $event.value" />`
})
class Host {
  date = new FormControl<Date | null>(new Date(2032, 2, 27));
  last: Date | null = null;
}

describe('UI5 date-picker Angular boundary', () => {
  let fixture: ComponentFixture<Host>;
  let picker: Ui5PickerElement;

  beforeEach(async () => {
    document.documentElement.setAttribute('data-theme', 'light');
    await TestBed.configureTestingModule({
      imports: [Host],
      providers: [provideTranslateService(), StorageService, provideTestUi5Runtime()]
    }).compileComponents();
    fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();
    picker = (fixture.nativeElement as HTMLElement).querySelector<Ui5PickerElement>('ui5-date-picker')!;
    expect(picker).not.toBeNull();
  });

  afterEach(() => { document.documentElement.removeAttribute('data-theme'); });

  function change(value: string, valid = true): void {
    value = value.replace(/^(\d{4})-(\d{2})-(\d{2})$/, '$2/$3/$1');
    picker.value = value;
    picker.dispatchEvent(new CustomEvent('change', { detail: { value, valid } }));
    fixture.detectChanges();
  }

  /** Records every write to the element's `value`, the way UI5 sees them. */
  function recordValueWrites(): string[] {
    const writes: string[] = [];
    let text = picker.value;
    Object.defineProperty(picker, 'value', {
      configurable: true,
      get: (): string => text,
      set: (next: string): void => { writes.push(next); text = next; }
    });
    return writes;
  }

  /** Makes the field look focused to the wrapper, without a real focus event. */
  function focusField(): () => void {
    const own = Object.getOwnPropertyDescriptor(document, 'activeElement');
    Object.defineProperty(document, 'activeElement', {
      configurable: true,
      get: (): Element | null => picker
    });
    return (): void => {
      if (own) Object.defineProperty(document, 'activeElement', own);
      else delete (document as unknown as Record<string, unknown>).activeElement;
    };
  }

  it('hydrates a host-local all-day date without UTC shifts', () => {
    expect(picker.value).toBe('03/27/2032');
    expect(picker.valueFormat).toBe('MM/dd/yyyy');
    expect(picker.displayFormat).toBe('MM/dd/yyyy');
    expect(picker.accessibleName).toBe('Start date');
    fixture.componentInstance.date.setValue(new Date(2032, 9, 31));
    expect(picker.value).toBe('10/31/2032');
  });

  it('commits a valid day through the form accessor and the parent event', () => {
    change('2032-03-28');
    expect(fixture.componentInstance.date.value).toEqual(new Date(2032, 2, 28));
    expect(fixture.componentInstance.last).toEqual(new Date(2032, 2, 28));
    expect(fixture.componentInstance.date.valid).toBe(true);
  });

  it('keeps the last valid date and invalidates the form on impossible input', () => {
    change('2032-02-31', false);
    expect(fixture.componentInstance.date.hasError('ui5DateParse')).toBe(true);
    expect(fixture.componentInstance.date.value).toEqual(new Date(2032, 2, 27));
    expect(picker.valueState).toBe('Negative');
    change('2032-02-29');
    expect(fixture.componentInstance.date.valid).toBe(true);
    expect(picker.valueState).toBe('None');
  });

  it('rejects a normalized-overflow day even if the external event claims valid', () => {
    change('2031-02-29');
    expect(fixture.componentInstance.date.hasError('ui5DateParse')).toBe(true);
  });

  it('leaves UI5 live typing intact until the Basic sample change boundary', () => {
    picker.dispatchEvent(new CustomEvent('input', { detail: { value: picker.value, valid: false } }));
    expect(picker.valueState).toBe('None');
    expect(fixture.componentInstance.date.value).toEqual(new Date(2032, 2, 27));
    change('garbage', false);
    expect(fixture.componentInstance.date.invalid).toBe(true);
  });

  it('retains the existing optional-empty date-control behavior', () => {
    change('');
    expect(fixture.componentInstance.date.value).toBeNull();
    expect(fixture.componentInstance.date.valid).toBe(true);
  });

  it('propagates disabled and touched state and ignores disabled changes', () => {
    fixture.componentInstance.date.disable();
    expect(picker.disabled).toBe(true);
    change('2032-04-05');
    expect(fixture.componentInstance.date.value).toEqual(new Date(2032, 2, 27));
    fixture.componentInstance.date.enable();
    picker.dispatchEvent(new Event('focusout'));
    expect(fixture.componentInstance.date.touched).toBe(true);
  });

  it('updates the display locale live without changing the calendar value', async () => {
    await firstValueFrom(TestBed.inject(TranslateService).use('de'));
    await fixture.whenStable();
    expect(picker.displayFormat).toBe('dd.MM.yyyy');
    expect(picker.value).toBe('27.03.2032');
    expect(fixture.componentInstance.date.value).toEqual(new Date(2032, 2, 27));
  });

  it('drops an invalid draft and its alert when the language changes', async () => {
    change('2032-02-31', false);
    expect(fixture.componentInstance.date.hasError('ui5DateParse')).toBe(true);
    expect(picker.valueState).toBe('Negative');
    await firstValueFrom(TestBed.inject(TranslateService).use('de'));
    await fixture.whenStable();
    fixture.detectChanges();
    // KL26: the discarded text must not leave a valid field looking broken.
    expect(fixture.componentInstance.date.valid).toBe(true);
    expect(fixture.componentInstance.date.value).toEqual(new Date(2032, 2, 27));
    expect(picker.valueState).toBe('None');
    expect(picker.value).toBe('27.03.2032');
    expect((fixture.nativeElement as HTMLElement).querySelector('[role="alert"]')).toBeNull();
  });

  it('keeps the same model day across EN to DE to EN', async () => {
    const translate = TestBed.inject(TranslateService);
    await firstValueFrom(translate.use('de'));
    await fixture.whenStable();
    await firstValueFrom(translate.use('en'));
    await fixture.whenStable();
    expect(picker.displayFormat).toBe('MM/dd/yyyy');
    expect(picker.value).toBe('03/27/2032');
    expect(fixture.componentInstance.date.value).toEqual(new Date(2032, 2, 27));
  });

  it('does not treat a theme change as a language change', async () => {
    change('2032-02-31', false);
    document.documentElement.setAttribute('data-theme', 'dark');
    await new Promise<void>(resolve => queueMicrotask(resolve));
    await fixture.whenStable();
    // Only the language switch may drop a draft; a theme toggle must not.
    expect(fixture.componentInstance.date.hasError('ui5DateParse')).toBe(true);
  });

  it('synchronizes document-theme changes with UI5 configuration', async () => {
    const configure = vi.spyOn(TestBed.inject(Ui5DatePickerRuntime), 'configure');
    document.documentElement.setAttribute('data-theme', 'dark');
    await new Promise<void>(resolve => queueMicrotask(resolve));
    expect(configure).toHaveBeenCalledWith('en', true);
  });

  // KL51: UI5 applies a programmatic `value` on a later render, and that write
  // collapses the caret selection, so text composed against the old selection
  // lands at the wrong offset (KL49). The wrapper writes once and settles the
  // render in the same task; it never rewrites the field the user is in.
  it('writes a changed model value once and settles the render in that task', () => {
    const settle = vi.spyOn(TestBed.inject(Ui5DatePickerRuntime), 'settle');
    const writes = recordValueWrites();
    fixture.componentInstance.date.setValue(new Date(2032, 9, 31));
    expect(writes).toEqual(['10/31/2032']);
    expect(settle).toHaveBeenCalledTimes(1);
  });

  it('skips a model write that repeats the text the field already holds', () => {
    const settle = vi.spyOn(TestBed.inject(Ui5DatePickerRuntime), 'settle');
    const writes = recordValueWrites();
    fixture.componentInstance.date.setValue(new Date(2032, 2, 27));
    expect(writes).toEqual([]);
    expect(settle).not.toHaveBeenCalled();
  });

  it('holds a rewrite back while the field holds focus and applies it on blur', () => {
    const settle = vi.spyOn(TestBed.inject(Ui5DatePickerRuntime), 'settle');
    const writes = recordValueWrites();
    const restore = focusField();
    try {
      fixture.componentInstance.date.setValue(new Date(2032, 9, 31));
      expect(writes).toEqual([]);
      expect(settle).not.toHaveBeenCalled();
    } finally { restore(); }
    picker.dispatchEvent(new Event('focusout'));
    expect(writes).toEqual(['10/31/2032']);
    expect(settle).toHaveBeenCalledTimes(1);
  });

  it('keeps an invalid draft when a held-back rewrite is dropped at blur', () => {
    const writes = recordValueWrites();
    const restore = focusField();
    try {
      fixture.componentInstance.date.setValue(new Date(2032, 9, 31));
      change('2032-02-31', false);
      expect(writes.at(-1)).toBe('02/31/2032');
      expect(picker.valueState).toBe('Negative');
    } finally { restore(); }
    picker.dispatchEvent(new Event('focusout'));
    // The draft the user typed stays; only the next model write replaces it.
    expect(picker.value).toBe('02/31/2032');
    expect(fixture.componentInstance.date.hasError('ui5DateParse')).toBe(true);
  });

  it('disconnects listeners and observers when the field is destroyed', async () => {
    const configure = vi.spyOn(TestBed.inject(Ui5DatePickerRuntime), 'configure');
    const control = fixture.componentInstance.date;
    fixture.destroy();
    picker.dispatchEvent(new CustomEvent('change', { detail: { value: '2032-04-05', valid: true } }));
    document.documentElement.setAttribute('data-theme', 'dark');
    await new Promise<void>(resolve => queueMicrotask(resolve));
    expect(configure).not.toHaveBeenCalled();
    expect(control.value).toEqual(new Date(2032, 2, 27));
  });
});

@Component({
  imports: [ReactiveFormsModule, Ui5DatePickerComponent],
  template: `<rac-ui5-date-picker label="Start date and time" [formControl]="start" />`
})
class DateTimeHost {
  start = new FormControl<Date | null>(new Date('2032-03-28T02:30:00Z'));
}

describe('Basic UI5 DateTimePicker boundary', () => {
  it('mounts the combined control, commits a wall clock and preserves invalid input', async () => {
    await TestBed.configureTestingModule({
      imports: [DateTimeHost],
      providers: [provideTranslateService(), StorageService, provideTestUi5Runtime()]
    }).compileComponents();
    const fixture = TestBed.createComponent(DateTimeHost);
    fixture.detectChanges();
    await fixture.whenStable();
    const picker = (fixture.nativeElement as HTMLElement).querySelector<Ui5PickerElement>('ui5-datetime-picker')!;
    expect(picker).not.toBeNull();
    expect(picker.value).toBe('03/28/2032, 02:30:00 AM');
    picker.dispatchEvent(new CustomEvent('change', { detail: { value: '04/05/2032, 11:30:15 PM', valid: true } }));
    expect(fixture.componentInstance.start.value).toEqual(new Date('2032-04-05T23:30:15Z'));
    picker.dispatchEvent(new CustomEvent('change', { detail: { value: '02/31/2032, 09:00:00 AM', valid: false } }));
    expect(fixture.componentInstance.start.invalid).toBe(true);
    expect(fixture.componentInstance.start.value).toEqual(new Date('2032-04-05T23:30:15Z'));
    await firstValueFrom(TestBed.inject(TranslateService).use('de'));
    await fixture.whenStable();
    expect(picker.value).toBe('05.04.2032, 23:30:15');
  });

  it.each(['2032-03-28T02:30:00Z', '2032-11-07T01:30:00Z', '0099-04-05T00:00:00Z', '2032-04-05T12:00:59Z'])(
    'round-trips wall-clock %s in both languages without host DST normalization', iso => {
      for (const language of ['en', 'de']) {
        const value = new Date(iso);
        expect(ui5DateTimeValue(ui5DateTimeText(value, language), language)).toEqual(value);
      }
    });
  it.each(['31.02.2032, 09:00:00', '05.04.2032, 24:00:00', '05.04.2032, 09:60:00', '05.04.2032, 09:00:60'])(
    'rejects invalid combined value %s', value => { expect(ui5DateTimeValue(value, 'de')).toBeNull(); });
});

describe('UI5 calendar-day conversion', () => {
  it.each(['2032-03-28', '2032-10-31', '2032-02-29', '0099-04-05'])('round-trips %s in host-local fields', value => {
    expect(ui5PickerText(ui5PickerDay(value))).toBe(value);
  });
  it.each(['2031-02-29', '2032-04-31', '2032-00-01', '2032-13-01', 'garbage', ''])('rejects %s', value => {
    expect(ui5PickerDay(value)).toBeNull();
  });
});
