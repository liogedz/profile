import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { AccordionGroupHarness } from '@angular/aria/accordion/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';

import { About } from './about';

describe('About', () => {
  let component: About;
  let fixture: ComponentFixture<About>;
  let element: HTMLElement;
  let loader: HarnessLoader;

  const getAccordions = async () =>
    (await loader.getHarness(AccordionGroupHarness)).getAccordions();

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [About],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(About);
    component = fixture.componentInstance;
    element = fixture.nativeElement;
    await fixture.whenStable();
    loader = TestbedHarnessEnvironment.loader(fixture);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the navigation bar', () => {
    expect(element.querySelector('app-nav-bar')).not.toBeNull();
  });

  it('should render the introduction and profile headings', () => {
    expect(element.textContent).toContain('My dear visitor,');
    expect(element.textContent).toContain('Personal profile');
    expect(element.textContent).toContain('Junior Java Full-Stack Developer');
  });

  it('should render one accordion per section', async () => {
    const accordions = await getAccordions();
    const titles = await Promise.all(accordions.map((accordion) => accordion.getTitle()));

    expect(titles).toEqual(component['sections'].map((section) => section.title));
  });

  it('should show the section content after expanding it', async () => {
    const index = component['sections'].findIndex((section) => !section.expanded);
    expect(index).toBeGreaterThanOrEqual(0);

    const section = component['sections'][index];
    const accordion = (await getAccordions())[index];
    expect(await accordion.isExpanded()).toBe(false);

    await accordion.expand();

    expect(await accordion.isExpanded()).toBe(true);
    for (const block of section.content) {
      expect(element.textContent).toContain(block.heading);
    }
  });

  it('should keep several panels expanded at once', async () => {
    const [first, second] = await getAccordions();

    await first.expand();
    await second.expand();

    expect(await first.isExpanded()).toBe(true);
    expect(await second.isExpanded()).toBe(true);
  });
});
