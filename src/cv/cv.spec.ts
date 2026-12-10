import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, it, expect, beforeEach } from 'vitest';
import { Cv } from './cv';

describe('CvComponent', () => {
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cv],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(Cv);
    fixture.componentInstance.canEmbed.set(true);
    fixture.detectChanges();
    element = fixture.nativeElement;
  });

  it('shows the nav bar', () => {
    expect(element.querySelector('app-nav-bar')).not.toBeNull();
  });

  it('displays the CV PDF in an iframe', () => {
    const iframe = element.querySelector('iframe');

    expect(iframe?.getAttribute('src')).toBe('/gallery/new_CV.pdf');
    expect(iframe?.getAttribute('title')).toBe('My CV');
  });
  // it('links to the PDF file', () => {
  //   const link = element.querySelector('a[href="/gallery/new_CV.pdf"]');
  //
  //   expect(link).not.toBeNull();
  // });
});
