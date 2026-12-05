import { inject, Injectable, InjectionToken } from '@angular/core';
import type DatePicker from '@ui5/webcomponents/dist/DatePicker.js';
import type DateTimePicker from '@ui5/webcomponents/dist/DateTimePicker.js';

export type Ui5PickerElement = HTMLElement & Pick<DatePicker | DateTimePicker,
  'value' | 'valueFormat' | 'displayFormat' | 'valueState' | 'disabled' | 'accessibleName' | 'hideWeekNumbers'>;

interface Ui5RuntimeModule {
  configure(language: string, dark: boolean): Promise<void>;
  /** Renders a pending `value` into the picker in the calling task (KL51). */
  settle(picker: Ui5PickerElement): void;
  DatePicker: new () => Ui5PickerElement;
  DateTimePicker: new () => Ui5PickerElement;
}

/** Injectable loading boundary: Angular tests replace it without importing UI5. */
export const UI5_RUNTIME_LOADER = new InjectionToken<() => Promise<Ui5RuntimeModule>>('UI5 runtime loader', {
  providedIn: 'root', factory: () => () => import('./ui5-runtime')
});

/** The dynamic boundary keeps UI5 out of non-creator routes and unit DOMs. */
@Injectable({ providedIn: 'root' })
export class Ui5DatePickerRuntime {
  private loadRuntime = inject(UI5_RUNTIME_LOADER);
  private runtime?: Promise<Ui5RuntimeModule>;
  private loaded?: Ui5RuntimeModule;
  private configuration: Promise<void> = Promise.resolve();

  async create(language: string, dark: boolean, dateOnly = false): Promise<Ui5PickerElement> {
    const runtime = await this.load();
    await this.configure(language, dark);
    return dateOnly ? new runtime.DatePicker() : new runtime.DateTimePicker();
  }

  configure(language: string, dark: boolean): Promise<void> {
    // UI5's same-language setter returns immediately even when its preceding
    // language change is still loading. Serialize the shared global boundary so
    // a second field cannot mount against partially loaded locale data.
    const configured = this.configuration.then(async () => {
      await (await this.load()).configure(language, dark);
    });
    this.configuration = configured.catch(() => {});
    return configured;
  }

  /**
   * Applies a value the wrapper just assigned before returning, so UI5 cannot
   * apply it later under a caret the user has since moved (KL51). The module is
   * already loaded whenever a picker exists to be settled.
   */
  settle(picker: Ui5PickerElement): void {
    this.loaded?.settle(picker);
  }

  private load(): Promise<Ui5RuntimeModule> {
    return this.runtime ??= this.loadRuntime().then((module) => {
      this.loaded = module;
      return module;
    });
  }
}
