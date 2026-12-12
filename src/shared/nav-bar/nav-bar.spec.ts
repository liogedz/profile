import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { certificates } from '../certificates';
import { NavBar } from './nav-bar';

@Component({ template: '' })
class Dummy {}

describe('NavBar', () => {
  let fixture: ComponentFixture<NavBar>;
  let el: HTMLElement;
  const cert = certificates[0];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavBar],
      providers: [provideRouter([{ path: '**', component: Dummy }])],
    }).compileComponents();

    fixture = TestBed.createComponent(NavBar);
    el = fixture.nativeElement;
    await fixture.whenStable();
  });

  const button = () => el.querySelector('button')!;
  const menu = () => el.querySelector('#main-menu')!;
  const click = async (target: HTMLElement) => {
    target.click();
    await fixture.whenStable();
  };

  const expectOpen = (open: boolean) => {
    expect(button().getAttribute('aria-expanded')).toBe(String(open));
    expect(button().getAttribute('aria-label')).toBe(open ? 'Close menu' : 'Open menu');
    expect(menu().classList.contains('hidden')).toBe(!open);
  };

  const goTo = async (url: string) => {
    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();
  };

  const links = () => Array.from(el.querySelectorAll('ul a'), (a) => a.textContent?.trim());

  it.each([
    ['/', ['Home', 'Certificates', 'Contact']],
    ['/certs', ['Home', 'Contact']],
    ['/cv', ['Home', 'Certificates', 'Open CV', 'Download CV', 'Contact']],
    ['/contact', ['Home', 'Certificates']],
    [`/certs/view/${cert.id}`, ['Home', 'Certificates', 'Open Certificate','Download certificate', 'Contact']],
  ])('should show the right links on %s', async (url, expected) => {
    await goTo(url);
    expect(links()).toEqual(expected);
  });

  it('should show the download link only while viewing a certificate', async () => {
    await goTo('/certs');
    expect(el.querySelector('a[download]')).toBeNull();

    await goTo(`/certs/view/${cert.id}`);
    expect(el.querySelector('a[download]')?.getAttribute('href')).toBe(cert.pdf);

    await goTo('/certs');
    expect(el.querySelector('a[download]')).toBeNull();
  });

  it('should toggle the menu with the button', async () => {
    expectOpen(false);

    await click(button());
    expectOpen(true);

    await click(button());
    expectOpen(false);
  });

  it.each(['ul a', 'nav > a'])('should close the menu on "%s" click', async (selector) => {
    await click(button());
    await click(el.querySelector<HTMLElement>(selector)!);

    expectOpen(false);
  });

  it('should close the menu on Escape', async () => {
    await click(button());

    button().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();

    expectOpen(false);
  });
});
