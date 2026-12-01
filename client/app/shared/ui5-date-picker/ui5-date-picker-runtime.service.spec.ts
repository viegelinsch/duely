import { TestBed } from '@angular/core/testing';
import { UI5_RUNTIME_LOADER, Ui5DatePickerRuntime } from './ui5-date-picker-runtime.service';

const configure = vi.fn<(language: string, dark: boolean) => Promise<void>>();
const constructed = vi.fn<(kind: string) => void>();

class TestPicker extends HTMLElement {
  value = '';
  valueFormat = '';
  displayFormat = '';
  valueState = 'None' as const;
  disabled = false;
  accessibleName = '';
  hideWeekNumbers = false;
}
class TestDatePicker extends TestPicker {
  constructor() { super(); constructed('date'); }
}
class TestDateTimePicker extends TestPicker {
  constructor() { super(); constructed('dateTime'); }
}
customElements.define('test-ui5-runtime-date', TestDatePicker);
customElements.define('test-ui5-runtime-datetime', TestDateTimePicker);

describe('UI5 shared runtime configuration', () => {
  beforeEach(() => {
    configure.mockReset();
    constructed.mockReset();
    TestBed.configureTestingModule({providers: [{
      provide: UI5_RUNTIME_LOADER,
      useValue: () => Promise.resolve({configure, DatePicker: TestDatePicker, DateTimePicker: TestDateTimePicker})
    }]});
  });

  it('waits for the pending locale change before a second picker can mount', async () => {
    let finish: (() => void) | undefined;
    let started: (() => void) | undefined;
    const pending = new Promise<void>(resolve => { finish = resolve; });
    const ready = new Promise<void>(resolve => { started = resolve; });
    configure.mockImplementationOnce(() => { started?.(); return pending; });
    configure.mockResolvedValue(undefined);
    const runtime = TestBed.inject(Ui5DatePickerRuntime);
    const first = runtime.create('de', false);
    await ready;
    const second = runtime.create('de', false, true);
    await new Promise<void>(resolve => queueMicrotask(resolve));
    expect(configure).toHaveBeenCalledTimes(1);
    expect(constructed).not.toHaveBeenCalled();
    finish?.();
    await Promise.all([first, second]);
    expect(configure).toHaveBeenCalledTimes(2);
    expect(constructed.mock.calls).toEqual([['dateTime'], ['date']]);
  });

  it('reports configuration failures without poisoning subsequent changes', async () => {
    configure.mockRejectedValueOnce(new Error('locale failed'));
    configure.mockResolvedValue(undefined);
    const runtime = TestBed.inject(Ui5DatePickerRuntime);
    await expect(runtime.configure('de', false)).rejects.toThrow('locale failed');
    await expect(runtime.configure('en', true)).resolves.toBeUndefined();
    expect(configure.mock.calls).toEqual([['de', false], ['en', true]]);
  });
});
