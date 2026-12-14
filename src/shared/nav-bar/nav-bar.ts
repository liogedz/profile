import { Component, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { certificates } from '../certificates';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { ROUTES } from '../routes';

@Component({
  imports: [RouterLink],
  selector: 'app-nav-bar',
  styleUrl: './nav-bar.css',
  templateUrl: './nav-bar.html',
})
export class NavBar {
  protected readonly routes=ROUTES
  private router = inject(Router);

  private url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );

  isCvPage = computed(() => this.url() === '/'+this.routes.resume);
  isContactPage = computed(() => this.url() ==='/'+this.routes.contact);
  isCertsPage = computed(() => this.url() === '/'+this.routes.certificates);
  readonly menuOpen = signal(false);

  certificate = computed(() => {
    const segments = this.router.parseUrl(this.url()).root.children['primary']?.segments;
    const certId = segments?.at(-1)?.path;
    return certificates.find((cert) => cert.id === certId);
  });
}
