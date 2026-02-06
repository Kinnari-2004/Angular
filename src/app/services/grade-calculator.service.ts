import { Injectable } from '@angular/core';
import { Student, Grade } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class GradeCalculatorService {

  /**
   * Calculate average grade from array of grades
   */
  calculateAverage(grades: Grade[]): number {
    if (!grades?.length) {
      return 0;
    }

    const sum = grades.reduce((acc, grade) => acc + grade.score, 0);
    return sum / grades.length;
  }

  /**
   * Convert numeric grade to letter grade
   */
  getLetterGrade(score: number): 'A' | 'B' | 'C' | 'D' | 'F' {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  }

  /**
   * Calculate GPA using simple formula
   * GPA = Average / 9.5
   */
  calculateGPA(grades: Grade[]): number {
    const average = this.calculateAverage(grades);
    return Number(average / 9.5);
  }

  /**
   * Calculate class statistics
   */
  calculateClassStats(students: Student[]): {
    totalStudents: number;
    classAverage: number;
    highestPerformer: Student | null;
    lowestPerformer: Student | null;
    studentsAtRisk: Student[];
  } {

    if (!students?.length) {
      return {
        totalStudents: 0,
        classAverage: 0,
        highestPerformer: null,
        lowestPerformer: null,
        studentsAtRisk: []
      };
    }

    const studentsWithAverage = students.map(student => ({
      student,
      average: this.calculateAverage(student.grades)
    }));

    const classAverage =
      studentsWithAverage.reduce((sum, s) => sum + s.average, 0) / students.length;

    const sorted = [...studentsWithAverage].sort((a, b) => b.average - a.average);

    return {
      totalStudents: students.length,
      classAverage,
      highestPerformer: sorted[0].student,
      lowestPerformer: sorted[sorted.length - 1].student,
      studentsAtRisk: students.filter(s => this.calculateAverage(s.grades) < 70)
    };
  }

  /**
   * Get performance category based on average
   */
  getPerformanceCategory(average: number): 'Excellent' | 'Good' | 'Average' | 'Poor' {
    if (average >= 90) return 'Excellent';
    if (average >= 80) return 'Good';
    if (average >= 70) return 'Average';
    return 'Poor';
  }

  /**
   * Calculate subject-wise class average
   */
  calculateSubjectAverage(students: Student[], subject: string): number {
    const grades = students
      .flatMap(s => s.grades)
      .filter(g => g.subject.toLowerCase() === subject.toLowerCase());

    if (!grades.length) return 0;

    const sum = grades.reduce((acc, g) => acc + g.score, 0);
    return sum / grades.length;
  }

  /**
   * Get all unique subjects from all students
   */
  getAllSubjects(students: Student[]): string[] {
    return Array.from(
      new Set(students.flatMap(s => s.grades.map(g => g.subject)))
    );
  }
}
