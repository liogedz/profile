import { Component, signal } from '@angular/core';
import { NavBar } from '../shared/nav-bar/nav-bar';

@Component({
  imports: [NavBar],
  selector: 'app-cv',
  styleUrl: './cv.css',
  templateUrl: './cv.html',
})
export class Cv {
  canEmbed = signal(navigator.pdfViewerEnabled ?? false);
}
