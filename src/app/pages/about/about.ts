import { Component } from '@angular/core';
import { NavBar } from '../../shared/nav-bar/nav-bar';

@Component({
  imports: [NavBar],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {}
