import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { certificates } from '../certificates';

@Component({
  imports: [],
  selector: 'app-nav-bar',
  styleUrl: './nav-bar.css',
  templateUrl: './nav-bar.html',
})
export class NavBar {
  router: Router = inject(Router);
  get isCvPage(): boolean {
    return this.router.url === '/cv';
  }
  get isContactPage(): boolean {
    return this.router.url === '/contact';
  }
  get isCertsPage(): boolean {
    return this.router.url === '/certs';
  }
  certificate = computed(() => {
    const id = this.router.parseUrl(this.router.url).root.children['primary']?.segments;

    const certId = id?.at(-1)?.path;

    return certificates.find((cert) => cert.id === certId);
  });
}
