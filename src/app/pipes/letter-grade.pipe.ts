// src/app/pipes/letter-grade.pipe.ts

import { Pipe, PipeTransform } from '@angular/core';
import { GradeCalculatorService } from '../services/grade-calculator.service';

@Pipe({
  name: 'letterGrade',
  standalone: true
})
export class LetterGradePipe implements PipeTransform {

  constructor(private gradeCalculator: GradeCalculatorService) {}

  transform(score: number): string {
    return this.gradeCalculator.getLetterGrade(score);
  }
}