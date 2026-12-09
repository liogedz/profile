import { Component } from '@angular/core';
import { NavBar } from '../shared/nav-bar/nav-bar';
import {
  AccordionGroup,
  AccordionTrigger,
  AccordionPanel,
  AccordionContent,
} from '@angular/aria/accordion';
import {sections} from '../shared/sections';
import { Carousel } from '../shared/carousel/carousel';

@Component({
  imports: [NavBar, AccordionGroup, AccordionTrigger, AccordionPanel, AccordionContent, Carousel],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
  protected readonly sections = sections;
}
