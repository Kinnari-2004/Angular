// src/app/pipes/gpa-calculator.pipe.ts

import { Pipe, PipeTransform } from '@angular/core';
import { Grade } from '../models/student.model';
import { GradeCalculatorService } from '../services/grade-calculator.service';

@Pipe({
  name: 'gpaCalculator',
  standalone: true
})
export class GpaCalculatorPipe implements PipeTransform {

  constructor(private gradeCalculator: GradeCalculatorService) {}

  transform(grades: Grade[]): number {
    return this.gradeCalculator.calculateGPA(grades);
  }
}
