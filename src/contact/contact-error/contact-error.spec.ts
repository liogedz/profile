import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ContactError } from './contact-error';

describe('ContactError', () => {
  let fixture: ComponentFixture<ContactError>;
  let emitted: ReturnType<typeof vi.fn<() => void>>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [ContactError],
      providers: [provideRouter([])],
    });

    fixture = TestBed.createComponent(ContactError);
    emitted = vi.fn<() => void>();
    fixture.componentInstance.anotherTry.subscribe(emitted);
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

  it('shows the error message', () => {
    expect(fixture.nativeElement.textContent).toContain('Something went wrong');
  });

  it('emits anotherTry when "Try again" is clicked', () => {
    button('Try again').click();

    expect(emitted).toHaveBeenCalledOnce();
  });

  it('navigates to the starting page without emitting anotherTry', () => {
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);

    button('To starting page').click();

    expect(navigate).toHaveBeenCalledOnce();
    expect(router.serializeUrl(navigate.mock.calls[0][0] as never)).toBe('/');
    expect(emitted).not.toHaveBeenCalled();
  });
});
