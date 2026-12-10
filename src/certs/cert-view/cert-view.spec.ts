import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { certificates } from '../../shared/certificates';
import { CertView } from './cert-view';

describe('CertView', () => {
  const [first, second] = certificates;
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'certs/view/:id', component: CertView }])],
    });
    harness = await RouterTestingHarness.create();
  });

  const open = async (id: string) => {
    await harness.navigateByUrl(`/certs/view/${id}`);
    await harness.fixture.whenStable();
    return harness.routeNativeElement!;
  };

  it('should show the PDF of the selected certificate', async () => {
    const iframe = (await open(first.id)).querySelector('iframe');

    expect(iframe?.getAttribute('src')).toBe(first.pdf);
    expect(iframe?.getAttribute('title')).toBe(first.title);
  });

  it('should update when the id changes', async () => {
    await open(first.id);
    const el = await open(second.id);

    expect(el.querySelector('iframe')?.getAttribute('src')).toBe(second.pdf);
    expect(el.querySelector('a[download]')?.getAttribute('href')).toBe(second.pdf);
  });

  it('should handle an unknown id', async () => {
    const el = await open('nope');

    expect(el.querySelector('iframe')).toBeNull();
    expect(el.textContent).toContain('Certificate not found.');
  });
});
