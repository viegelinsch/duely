import type { Provider } from '@angular/core';
import { Ui5DatePickerRuntime, type Ui5PickerElement } from './ui5-date-picker-runtime.service';

/** Unit tests exercise the Angular/date boundary, not UI5's rendering engine.
 * Real locale parsing, Shadow DOM, popups and assets are covered in Playwright.
 */
export function provideTestUi5Runtime(): Provider {
  return {
    provide: Ui5DatePickerRuntime,
    useValue: {
      create: (_language: string, _dark: boolean, dateOnly = false): Promise<Ui5PickerElement> => Promise.resolve(Object.assign(document.createElement(dateOnly ? 'ui5-date-picker' : 'ui5-datetime-picker'), {
        value: '', valueFormat: '', displayFormat: '', disabled: false,
        valueState: 'None' as const, accessibleName: '', hideWeekNumbers: false
      })),
      configure: async (): Promise<void> => {},
      settle: (): void => {}
    }
  };
}
