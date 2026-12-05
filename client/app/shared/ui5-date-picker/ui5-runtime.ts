import { registerI18nLoader } from '@ui5/webcomponents-base/dist/asset-registries/i18n.js';
import { fetchCldr, registerLocaleDataLoader, type CLDRData } from '@ui5/webcomponents-base/dist/asset-registries/LocaleData.js';
import { registerThemePropertiesLoader } from '@ui5/webcomponents-base/dist/asset-registries/Themes.js';
import { setDefaultFontLoading } from '@ui5/webcomponents-base/dist/config/Fonts.js';
import { setLanguage } from '@ui5/webcomponents-base/dist/config/Language.js';
import { setTheme } from '@ui5/webcomponents-base/dist/config/Theme.js';
import { setTimezone } from '@ui5/webcomponents-base/dist/config/Timezone.js';
import { boot } from '@ui5/webcomponents-base/dist/Boot.js';
import { renderImmediately } from '@ui5/webcomponents-base/dist/Render.js';
import type { Ui5PickerElement } from './ui5-date-picker-runtime.service';

// Only Duely's two languages and Horizon themes, bundled locally. Importing
// UI5's catch-all Assets.js would emit every supported language and theme.
// Serve CLDR through UI5's fetch-loader contract. Its published CLDRData type
// omits numbers actually present in the JSON (e.g. weekData-minDays). Keep the
// original asset intact. The assertion below is confined to this trusted,
// version-pinned third-party JSON boundary; no application date is cast.
for (const language of ['en', 'de']) {
  registerLocaleDataLoader(language, async () => {
    const url = new URL(`assets/ui5/cldr/${language}.json`, document.baseURI);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`UI5 locale ${language}: HTTP ${response.status}`);
    const data: unknown = await response.json();
    if (data === null || typeof data !== 'object' || !('ca-gregorian' in data)) {
      throw new Error(`UI5 locale ${language}: missing Gregorian calendar data`);
    }
    return data as CLDRData;
  });
}
registerI18nLoader('@ui5/webcomponents', 'en', async () =>
  (await import('@ui5/webcomponents/dist/generated/assets/i18n/messagebundle_en.json')).default);
registerI18nLoader('@ui5/webcomponents', 'de', async () =>
  (await import('@ui5/webcomponents/dist/generated/assets/i18n/messagebundle_de.json')).default);
registerI18nLoader('@ui5/webcomponents-base', 'de', async () =>
  (await import('@ui5/webcomponents-base/dist/generated/assets/i18n/messagebundle_de.json')).default);
registerThemePropertiesLoader('@ui5/webcomponents-theming', 'sap_horizon', async () =>
  (await import('@ui5/webcomponents-theming/dist/generated/assets/themes/sap_horizon/parameters-bundle.css.json')).default);
registerThemePropertiesLoader('@ui5/webcomponents-theming', 'sap_horizon_dark', async () =>
  (await import('@ui5/webcomponents-theming/dist/generated/assets/themes/sap_horizon_dark/parameters-bundle.css.json')).default);
registerThemePropertiesLoader('@ui5/webcomponents', 'sap_horizon', async () =>
  (await import('@ui5/webcomponents/dist/generated/assets/themes/sap_horizon/parameters-bundle.css.json')).default, 'host');
registerThemePropertiesLoader('@ui5/webcomponents', 'sap_horizon_dark', async () =>
  (await import('@ui5/webcomponents/dist/generated/assets/themes/sap_horizon_dark/parameters-bundle.css.json')).default, 'host');
setDefaultFontLoading(false);
// UI5 parses/normalizes before emitting change. UTC keeps these wall-clock
// digits host-invariant, including DST gaps; export owns event-zone resolution.
setTimezone('UTC');

export { default as DatePicker } from '@ui5/webcomponents/dist/DatePicker.js';
export { default as DateTimePicker } from '@ui5/webcomponents/dist/DateTimePicker.js';

/**
 * KL51: UI5 applies a programmatic `value` in its own render pass — a frame
 * after the assignment — and that write to the inner <input> collapses the caret
 * selection, so text composed against the old selection lands at the wrong
 * offset (KL49 measured the doubled value and the refused export). Rendering
 * here, in the assignment's own task, leaves nothing pending for a later focus
 * or keystroke to collide with. `renderImmediately` is UI5's own per-component
 * callback for its render queue; the walk below replays the queue's pass for the
 * element's shadow subtree, because a child's render is queued separately and a
 * single call on the host would leave the inner input a frame behind.
 */
export function settle(picker: Ui5PickerElement): void {
  const element = picker as unknown as Parameters<typeof renderImmediately>[0];
  renderImmediately(element);
  const collect = (root: Element | ShadowRoot, out: Element[] = []): Element[] => {
    const scope = (root as Element).shadowRoot || root;
    for (const child of scope.querySelectorAll('*')) {
      if (typeof (child as unknown as { _render?: unknown })._render === 'function') out.push(child);
      if (child.shadowRoot) collect(child.shadowRoot, out);
    }
    return out;
  };
  for (const child of collect(picker)) {
    renderImmediately(child as unknown as Parameters<typeof renderImmediately>[0]);
  }
}

export async function configure(language: string, dark: boolean): Promise<void> {
  // Boot applies its initial theme asynchronously. Wait so that initial light
  // styles cannot overwrite a dark selection requested while boot is pending.
  await boot();
  // DateFormat's fallback parsers can reference English even in a German UI.
  // Load both local calendars before any picker is constructed or re-rendered.
  await Promise.all([fetchCldr('en', '', ''), fetchCldr('de', '', '')]);
  await setLanguage(language === 'de' ? 'de' : 'en');
  await setTheme(dark ? 'sap_horizon_dark' : 'sap_horizon');
}
