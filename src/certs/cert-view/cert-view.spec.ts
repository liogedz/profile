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

  afterEach(() => {
    Reflect.deleteProperty(navigator, 'pdfViewerEnabled');
  });

  // pdfViewerEnabled must be set BEFORE navigating: canEmbed is read when the component is created
  const open = async (id: string, pdfViewerEnabled?: boolean) => {
    if (pdfViewerEnabled !== undefined) {
      Object.defineProperty(navigator, 'pdfViewerEnabled', {
        value: pdfViewerEnabled,
        configurable: true,
      });
    }
    await harness.navigateByUrl(`/certs/view/${id}`);
    await harness.fixture.whenStable();
    return harness.routeNativeElement!;
  };

  describe('when the browser can embed PDFs', () => {
    it('should show the PDF of the selected certificate', async () => {
      const iframe = (await open(first.id, true)).querySelector('iframe');

      expect(iframe?.getAttribute('src')).toBe(first.pdf);
      expect(iframe?.getAttribute('title')).toBe(first.title);
    });

    it('should update when the id changes', async () => {
      await open(first.id, true);
      const el = await open(second.id);

      expect(el.querySelector('iframe')?.getAttribute('src')).toBe(second.pdf);
    });

    it('should handle an unknown id', async () => {
      const el = await open('nope', true);

      expect(el.querySelector('iframe')).toBeNull();
      expect(el.textContent).toContain('Certificate not found.');
    });

    it('should hide the fallback hint on md screens and up', async () => {
      const el = await open(first.id, true);

      expect(el.querySelector('p')?.classList).toContain('md:hidden');
    });
  });

  describe('when the browser cannot embed PDFs', () => {
    it.each([false, undefined])('should not render the iframe (pdfViewerEnabled: %s)', async (value) => {
      const el = await open(first.id, value);

      expect(el.querySelector('iframe')).toBeNull();
    });

    it('should always show the fallback hint', async () => {
      const el = await open(first.id, false);
      const hint = el.querySelector('p')!;

      expect(hint.textContent).toContain('Certificate not displaying correctly?');
      expect(hint.classList).not.toContain('md:hidden');
    });

    it('should show "not found" for an unknown id', async () => {
      const el = await open('nope', false);

      expect(el.textContent).toContain('Certificate not found.');
    });
  });
});
