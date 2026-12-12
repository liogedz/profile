import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Home } from './home';

describe('Home', () => {
  let fixture: ComponentFixture<Home>;
  let router: Router;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])], // needed for routerLink
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    router = TestBed.inject(Router);
    el = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the heading', () => {
    expect(el.querySelector('h1')?.textContent).toContain("I'm Full Stack Developer");
  });

  it('should render the profile photo', () => {
    const img = el.querySelector('img[alt="face"]');
    expect(img?.getAttribute('src')).toBe('/gallery/my_face.jpg');
  });

  it.each(['/about', '/cv'])('should link to %s', (url) => {
    expect(el.querySelector(`a[href="${url}"]`)).not.toBeNull();
  });
});
