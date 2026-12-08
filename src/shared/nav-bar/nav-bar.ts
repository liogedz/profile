import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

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
  get isContactPage():boolean{
    return this.router.url === '/contact';
  }
}
