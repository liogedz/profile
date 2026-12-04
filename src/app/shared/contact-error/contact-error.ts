import { Component, output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-contact-error',
  styleUrl: './contact-error.css',
  templateUrl: './contact-error.html',
})
export class ContactError {
  anotherTry = output();
  onAnotherTry() {
    this.anotherTry.emit();
  }
}
