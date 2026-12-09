import { Component, computed, signal } from '@angular/core';
import { NavBar } from '../shared/nav-bar/nav-bar';
import { certificates } from '../shared/certificates';
import { RouterLink } from '@angular/router';

@Component({
  imports: [NavBar, RouterLink],
  selector: 'app-certs',
  styleUrl: './certs.css',
  templateUrl: './certs.html',
})
export class Certs {
  protected readonly certificates = signal(certificates);

  protected readonly mainCertificate = computed(() =>
    this.certificates().find((cert) => cert.featured),
  );

  protected readonly otherCertificates = computed(() =>
    this.certificates().filter((cert) => !cert.featured),
  );
}
