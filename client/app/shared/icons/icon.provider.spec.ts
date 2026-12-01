import { ApplicationInitStatus, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatIcon, MatIconRegistry } from '@angular/material/icon';
import { firstValueFrom } from 'rxjs';
import { DUELY_ICONS } from './duely-icons';
import { DUELY_ICON_NAMESPACE, provideDuelyIcons } from './icon.provider';

@Component({
  selector: 'rac-icon-provider-test',
  imports: [MatIcon],
  template: `@for (name of names; track name) {
    <mat-icon [svgIcon]="namespace + ':' + name" aria-hidden="true"></mat-icon>
  }`
})
class IconProviderTestComponent {
  readonly namespace = DUELY_ICON_NAMESPACE;
  readonly names = Object.keys(DUELY_ICONS);
}

describe('Duely real bundled icon provider', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [IconProviderTestComponent],
      providers: [provideDuelyIcons()]
    });
  });

  it('registers every catalog path through the actual app initializer and namespace', verifyRegistration);
  it('renders every bundled path inside a Material SVG icon without HTTP providers', verifyRendering);
  it('does not register the icons in the default or an unrelated namespace', verifyNamespace);

  async function verifyRegistration(): Promise<void> {
    const initialization = TestBed.inject(ApplicationInitStatus);
    await initialization.donePromise;
    expect(initialization.done).toBe(true);
    const registry = TestBed.inject(MatIconRegistry);
    for (const [name, path] of Object.entries(DUELY_ICONS)) {
      const svg = await firstValueFrom(registry.getNamedSvgIcon(name, DUELY_ICON_NAMESPACE));
      expect(svg.namespaceURI).toBe('http://www.w3.org/2000/svg');
      expect(svg.getAttribute('viewBox')).toBe('0 0 24 24');
      expect(svg.querySelectorAll('path')).toHaveLength(1);
      expect(svg.querySelector('path')?.getAttribute('d')).toBe(path);
    }
  }

  async function verifyRendering(): Promise<void> {
    await TestBed.inject(ApplicationInitStatus).donePromise;
    const fixture = TestBed.createComponent(IconProviderTestComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const icons = (fixture.nativeElement as HTMLElement).querySelectorAll('mat-icon');
    expect(icons).toHaveLength(Object.keys(DUELY_ICONS).length);
    for (const [index, [name, path]] of Object.entries(DUELY_ICONS).entries()) {
      const svg = icons[index].querySelector('svg');
      expect(icons[index].getAttribute('data-mat-icon-namespace')).toBe(DUELY_ICON_NAMESPACE);
      expect(icons[index].getAttribute('data-mat-icon-name')).toBe(name);
      expect(svg?.getAttribute('viewBox')).toBe('0 0 24 24');
      expect(svg?.querySelector('path')?.getAttribute('d')).toBe(path);
    }
  }

  async function verifyNamespace(): Promise<void> {
    const registry = TestBed.inject(MatIconRegistry);
    await expect(firstValueFrom(registry.getNamedSvgIcon('settings'))).rejects.toThrow();
    await expect(firstValueFrom(registry.getNamedSvgIcon('settings', 'unregistered'))).rejects.toThrow();
  }
});

describe('Duely icon provider missing-registration control', () => {
  it('fails the real registry lookup when the initializer is absent', verifyMissing);

  async function verifyMissing(): Promise<void> {
    TestBed.configureTestingModule({imports: [MatIcon]});
    const registry = TestBed.inject(MatIconRegistry);
    await expect(firstValueFrom(registry.getNamedSvgIcon('settings', DUELY_ICON_NAMESPACE))).rejects.toThrow();
  }
});
