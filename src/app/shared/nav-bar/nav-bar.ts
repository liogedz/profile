import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-nav-bar',
  styleUrl: './nav-bar.css',
  templateUrl: './nav-bar.html',
})
export class NavBar {
  constructor(private router: Router) {}

  get isCvPage(): boolean {
    return this.router.url==='/cv';
  }
}
