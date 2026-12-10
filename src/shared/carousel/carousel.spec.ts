import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { describe, it, expect, beforeEach } from 'vitest';
import { Carousel } from './carousel';

@Component({
  imports: [Carousel],
  template: `
    <app-carousel>
      <div #slide>One</div>
      <div #slide>Two</div>
      <div #slide>Three</div>
    </app-carousel>
  `,
})
class Host {}

describe('Carousel', () => {
  let fixture: ComponentFixture<Host>;
  let carousel: Carousel;
  let element: HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    carousel = fixture.debugElement.query(By.directive(Carousel)).componentInstance;
    element = fixture.nativeElement;

    // the test DOM does no layout, so set the width by hand
    carousel.slideWidth.set(300);
    fixture.detectChanges();
  });

  const buttons = () => element.querySelectorAll('button');
  const dots = () => element.querySelectorAll<HTMLElement>('.cursor-pointer');
  const track = () => element.querySelector<HTMLElement>('.overflow-hidden > div')!;

  function drag(from: number, to: number) {
    const area = element.querySelector('.overflow-hidden')!;
    area.dispatchEvent(new MouseEvent('mousedown', { clientX: from }));
    area.dispatchEvent(new MouseEvent('mousemove', { clientX: to, cancelable: true }));
    area.dispatchEvent(new MouseEvent('mouseup'));
    fixture.detectChanges();
  }

  it('renders one dot per slide', () => {
    expect(dots().length).toBe(3);
  });

  it('moves with the arrow buttons', () => {
    buttons()[1].click();
    fixture.detectChanges();

    expect(carousel.currentIndex()).toBe(1);
    expect(track().style.transform).toBe('translateX(-300px)');

    buttons()[0].click();
    expect(carousel.currentIndex()).toBe(0);
  });

  it('stops at both ends', () => {
    buttons()[0].click();
    expect(carousel.currentIndex()).toBe(0);

    carousel.goTo(2);
    buttons()[1].click();
    expect(carousel.currentIndex()).toBe(2);
  });

  it('jumps to a slide when its dot is clicked', () => {
    dots()[2].click();

    expect(carousel.currentIndex()).toBe(2);
  });

  it('changes slide after a long drag', () => {
    drag(200, 100);

    expect(carousel.currentIndex()).toBe(1);
  });

  it('stays after a short drag', () => {
    drag(200, 180);

    expect(carousel.currentIndex()).toBe(0);
  });
});
