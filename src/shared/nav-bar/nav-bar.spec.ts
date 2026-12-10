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

  const goTo = async (url: string) => {
    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();
  };

  const links = () => Array.from(el.querySelectorAll('a'), (a) => a.textContent?.trim());

  it.each([
    ['/', ['Home', 'Certificates', 'Contact']],
    ['/certs', ['Home', 'Contact']],
    ['/cv', ['Home', 'Certificates', 'Download CV', 'Contact']],
    ['/contact', ['Home', 'Certificates']],
    [`/certs/view/${cert.id}`, ['Home', 'Certificates', 'Download certificate', 'Contact']],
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
});
