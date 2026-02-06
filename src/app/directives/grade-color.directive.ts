// src/app/directives/grade-color.directive.ts

import { Directive, Input, OnInit, OnChanges, SimpleChanges, Renderer2, ElementRef } from '@angular/core';

@Directive({
  selector: '[appGradeColor]',
  standalone: true
})
export class GradeColorDirective implements OnInit, OnChanges {
  @Input() appGradeColor: number = 0;

  constructor(
    private elementRef: ElementRef,
    private renderer: Renderer2
  ) { }

  ngOnInit(): void {
    this.applyColor();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['appGradeColor']) {
      this.applyColor();
    }
  }

  private applyColor(): void {
    let color: string;
    let backgroundColor: string;
    const grade = this.appGradeColor;

    if (grade >= 90) {
      // Excellent - Green
      color = '#155724';
      backgroundColor = '#d4edda';
    } else if (grade >= 80) {
      // Good - Blue
      color = '#004085';
      backgroundColor = '#cce5ff';
    } else if (grade >= 70) {
      // Average - Yellow
      color = '#856404';
      backgroundColor = '#fff3cd';
    } else if (grade >= 60) {
      // Below Average - Orange
      color = '#8b4513';
      backgroundColor = '#ffe0b2';
    } else {
      // Poor - Red
      color = '#721c24';
      backgroundColor = '#f8d7da';
    }

    this.renderer.setStyle(this.elementRef.nativeElement, 'color', color);
    this.renderer.setStyle(this.elementRef.nativeElement, 'font-weight', 'bold');

  }
}
