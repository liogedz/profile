import { Component, output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-contact-success',
  styleUrl: './contact-success.css',
  templateUrl: './contact-success.html',
})
export class ContactSuccess {
  sendAnother = output();
  onSendAnother() {
    this.sendAnother.emit();
  }
}
