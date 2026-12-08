import { Component } from '@angular/core';
import { NavBar } from '../shared/nav-bar/nav-bar';
import {
  AccordionGroup,
  AccordionTrigger,
  AccordionPanel,
  AccordionContent,
} from '@angular/aria/accordion';
import {sections} from '../shared/sections';

@Component({
  imports: [NavBar, AccordionGroup, AccordionTrigger, AccordionPanel, AccordionContent],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
  protected readonly sections = sections;
}
