// src/app/pipes/filter-by-performance.pipe.ts

import { Pipe, PipeTransform } from '@angular/core';
import { Student } from '../models/student.model';
import { GradeCalculatorService } from '../services/grade-calculator.service';

@Pipe({
  name: 'filterByPerformance',
  standalone: true
})
export class FilterByPerformancePipe implements PipeTransform {

  constructor(private gradeCalculator: GradeCalculatorService) {}

  transform(students: Student[], performanceLevel: string): Student[] {
    if (!students || !performanceLevel || performanceLevel === 'All') {
      return students;
    }

    return students.filter(student => {
      const average = this.gradeCalculator.calculateAverage(student.grades);
      const category = this.gradeCalculator.getPerformanceCategory(average);
      return category === performanceLevel;
    });
  }
}
