import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormField, FormRoot } from '@angular/forms/signals';
import { By } from '@angular/platform-browser';
import { of, Subject, throwError } from 'rxjs';
import { Contact } from './contact';
import { Web3FormsService } from './web3-forms-service';

describe('Contact', () => {
  let fixture: ComponentFixture<Contact>;
  let component: Contact;
  const send = vi.fn();

  const valid = { email: 'jane@example.com', subject: 'Hello', message: 'A message' };

  beforeEach(async () => {
    send.mockReset().mockReturnValue(of({ success: true }));

    TestBed.configureTestingModule({
      imports: [Contact],
      providers: [{ provide: Web3FormsService, useValue: { send } }],
    });
    // Drop the real child components so hCaptcha never loads its script.
    // Their elements stay in the DOM, so their outputs can still be triggered.
    TestBed.overrideComponent(Contact, {
      set: { imports: [FormField, FormRoot], schemas: [NO_ERRORS_SCHEMA] },
    });

    fixture = TestBed.createComponent(Contact);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  const query = (selector: string) => fixture.debugElement.query(By.css(selector));
  const button = (): HTMLButtonElement => query('button[type="submit"]').nativeElement;

  async function emit(selector: string, event: string, value?: unknown) {
    query(selector).triggerEventHandler(event, value);
    await fixture.whenStable();
  }

  async function type(selector: string, value: string) {
    const input: HTMLInputElement = query(selector).nativeElement;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
  }

  async function fillForm() {
    await type('#email', valid.email);
    await type('#subject', valid.subject);
    await type('#message', valid.message);
  }

  async function submit() {
    query('form').nativeElement.dispatchEvent(new Event('submit', { cancelable: true }));
    await fixture.whenStable();
  }

  async function fillVerifyAndSubmit() {
    await fillForm();
    await emit('ng-hcaptcha', 'verify', 'token-123');
    await submit();
  }

  describe('validation', () => {
    it('starts disabled with no errors shown', () => {
      expect(button().disabled).toBe(true);
      expect(fixture.nativeElement.querySelectorAll('li').length).toBe(0);
    });

    it('shows required messages after the fields are touched', async () => {
      await type('#email', '');
      await type('#subject', '');
      await type('#message', '');

      const text = fixture.nativeElement.textContent;
      expect(text).toContain('Email is required');
      expect(text).toContain('Please provide a subject');
      expect(text).toContain('Type your message here');
    });

    it('rejects a malformed email', async () => {
      await type('#email', 'not-an-email');

      expect(fixture.nativeElement.textContent).toContain('Valid email is required');
    });

    it('does not send an invalid form', async () => {
      await submit();

      expect(send).not.toHaveBeenCalled();
    });
  });

  describe('captcha', () => {
    it('keeps the button disabled until verified', async () => {
      await fillForm();
      expect(button().disabled).toBe(true);

      await emit('ng-hcaptcha', 'verify', 'token-123');
      expect(button().disabled).toBe(false);
    });

    it.each(['expired', 'error'])('clears the token on %s', async (event) => {
      await fillForm();
      await emit('ng-hcaptcha', 'verify', 'token-123');

      await emit('ng-hcaptcha', event);

      expect(component.captchaToken()).toBe('');
      expect(button().disabled).toBe(true);
    });
  });

  describe('submission', () => {
    it('sends the form value and token', async () => {
      await fillVerifyAndSubmit();

      expect(send).toHaveBeenCalledExactlyOnceWith(valid, 'token-123');
    });

    it('shows the sending state while the request is pending', async () => {
      const response = new Subject<unknown>();
      send.mockReturnValue(response);
      await fillForm();
      await emit('ng-hcaptcha', 'verify', 'token-123');

      query('form').nativeElement.dispatchEvent(new Event('submit', { cancelable: true }));
      fixture.detectChanges();

      expect(component.status()).toBe('sending');
      expect(button().disabled).toBe(true);
      expect(button().textContent).toContain('Sending...');

      response.next({ success: true });
      await fixture.whenStable();

      expect(component.status()).toBe('success');
    });

    it('shows the success view', async () => {
      await fillVerifyAndSubmit();

      expect(query('app-contact-success')).not.toBeNull();
      expect(query('form')).toBeNull();
    });

    it('shows the error view when sending fails', async () => {
      send.mockReturnValue(throwError(() => new Error('network')));

      await fillVerifyAndSubmit();

      expect(query('app-contact-error')).not.toBeNull();
      expect(component.errorMessage()).toBe('Failed to send message');
    });
  });

  describe('sending another', () => {
    it.each([
      ['app-contact-success', 'sendAnother', of({ success: true })],
      ['app-contact-error', 'anotherTry', throwError(() => new Error('network'))],
    ])('returns to the form from %s, keeping only the email', async (selector, event, result) => {
      send.mockReturnValue(result);
      await fillVerifyAndSubmit();

      await emit(selector, event);

      expect(query('form')).not.toBeNull();
      expect(component.contactModel()).toEqual({ email: valid.email, subject: '', message: '' });
      expect(component.captchaToken()).toBe('');
      expect(fixture.nativeElement.querySelectorAll('li').length).toBe(0);
    });
  });
});
