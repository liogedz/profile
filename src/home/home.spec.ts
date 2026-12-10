import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router, UrlTree } from '@angular/router';
import { vi } from 'vitest';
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

  const findButton = (text: string) =>
    Array.from(el.querySelectorAll('button')).find((b) => b.textContent?.trim() === text)!;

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

  it.each([
    ['Explore', '/about'],
    ['Resume', '/cv'],
  ])('%s button should navigate to %s', (text, url) => {
    const spy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);

    findButton(text).click();

    expect(spy).toHaveBeenCalledOnce();
    expect(router.serializeUrl(spy.mock.calls[0][0] as UrlTree)).toBe(url);
  });
});
