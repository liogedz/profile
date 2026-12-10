import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { certificates } from '../shared/certificates';
import { Certs } from './certs';

describe('Certs', () => {
  let fixture: ComponentFixture<Certs>;
  let el: HTMLElement;

  const featured = certificates.find((c) => c.featured)!;
  const others = certificates.filter((c) => !c.featured);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Certs],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Certs);
    el = fixture.nativeElement;
    await fixture.whenStable();
  });

  const certLinks = () =>
    Array.from(el.querySelectorAll<HTMLAnchorElement>('a[href^="/certs/view/"]'));

  it('should link to every certificate, featured first', () => {
    expect(certLinks().map((a) => a.getAttribute('href'))).toEqual(
      [featured, ...others].map((c) => `/certs/view/${c.id}`),
    );
    expect(certLinks()).toHaveLength(certificates.length);
  });

  it('should show the title, issuer and image on the featured card', () => {
    const card = certLinks()[0];

    expect(card.querySelector('h2')?.textContent?.trim()).toBe(featured.title);
    expect(card.textContent).toContain(featured.issuer);
    expect(card.querySelector('img')?.getAttribute('src')).toBe(featured.image);
    expect(card.querySelector('img')?.getAttribute('alt')).toBe(featured.title);
  });
});
