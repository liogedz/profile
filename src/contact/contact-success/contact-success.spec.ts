import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ContactSuccess } from './contact-success';

describe('ContactSuccess', () => {
  let fixture: ComponentFixture<ContactSuccess>;
  let emitted: ReturnType<typeof vi.fn<() => void>>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [ContactSuccess],
      providers: [provideRouter([])],
    });

    fixture = TestBed.createComponent(ContactSuccess);
    emitted = vi.fn<() => void>();
    fixture.componentInstance.sendAnother.subscribe(emitted);
    await fixture.whenStable();
  });

  function button(label: string): HTMLButtonElement {
    const buttons: HTMLButtonElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('button'),
    );
    const found = buttons.find((b) => b.textContent?.trim() === label);
    if (!found) throw new Error(`Button "${label}" not found`);
    return found;
  }

  it('shows the success message', () => {
    expect(fixture.nativeElement.textContent).toContain('your message was sent');
  });

  it('emits sendAnother when "Send another message" is clicked', () => {
    button('Send another message').click();

    expect(emitted).toHaveBeenCalledOnce();
  });

  it('navigates to the starting page without emitting sendAnother', () => {
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);

    button('To starting page').click();

    expect(navigate).toHaveBeenCalledOnce();
    expect(router.serializeUrl(navigate.mock.calls[0][0] as never)).toBe('/');
    expect(emitted).not.toHaveBeenCalled();
  });
});
