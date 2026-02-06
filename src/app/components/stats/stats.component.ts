import { Component, OnInit } from "@angular/core";
import { Student } from "../../models/student.model";
import { GradeCalculatorService } from "../../services/grade-calculator.service";
import { StudentService } from "../../services/student.service";
import { CommonModule } from "@angular/common";
import { LetterGradePipe } from "../../pipes/letter-grade.pipe";
import { GradeColorDirective } from "../../directives/grade-color.directive";

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [
    CommonModule,
    LetterGradePipe,
    GradeColorDirective
  ],
  templateUrl: './stats.component.html',
  styleUrls: ['./stats.component.css']
})
export class StatsComponent implements OnInit {

  totalStudents = 0;
  classAverage = 0;
  highestPerformer: Student | null = null;
  lowestPerformer: Student | null = null;
  studentsAtRisk: Student[] = [];

  /** ✅ FIX 1: Strongly typed grade distribution */
  gradeDistribution: Record<'A' | 'B' | 'C' | 'D' | 'F', number> = {
    A: 0,
    B: 0,
    C: 0,
    D: 0,
    F: 0
  };

  /** ✅ FIX 2: Typed keys for *ngFor */
  gradeKeys: Array<'A' | 'B' | 'C' | 'D' | 'F'> = ['A', 'B', 'C', 'D', 'F'];

  subjectAverages: { subject: string; average: number }[] = [];

  constructor(
    private studentService: StudentService,
    public gradeCalculator: GradeCalculatorService
  ) {}

  ngOnInit(): void {
    this.calculateStatistics();

    this.studentService.students$.subscribe(() => {
      this.calculateStatistics();
    });
  }

  calculateStatistics(): void {
    const students = this.studentService.getStudents();
    const stats = this.gradeCalculator.calculateClassStats(students);

    this.totalStudents = stats.totalStudents;
    this.classAverage = stats.classAverage;
    this.highestPerformer = stats.highestPerformer;
    this.lowestPerformer = stats.lowestPerformer;
    this.studentsAtRisk = stats.studentsAtRisk;

    this.calculateGradeDistribution(students);
    this.calculateSubjectAverages(students);
  }

  calculateGradeDistribution(students: Student[]): void {
    this.gradeDistribution = { A: 0, B: 0, C: 0, D: 0, F: 0 };

    students.forEach(student => {
      const avg = this.gradeCalculator.calculateAverage(student.grades);
      const letter = this.gradeCalculator.getLetterGrade(avg);
      this.gradeDistribution[letter]++;
    });
  }

  calculateSubjectAverages(students: Student[]): void {
    const subjects = this.gradeCalculator.getAllSubjects(students);

    this.subjectAverages = subjects
      .map(subject => ({
        subject,
        average: this.gradeCalculator.calculateSubjectAverage(students, subject)
      }))
      .sort((a, b) => b.average - a.average);
  }

  getStudentAverage(student: Student): number {
    return this.gradeCalculator.calculateAverage(student.grades);
  }

  getHighestPerformerAverage(): number {
    if (!this.highestPerformer) return 0;
    return this.gradeCalculator.calculateAverage(this.highestPerformer.grades);
  }

  getLowestPerformerAverage(): number {
    if (!this.lowestPerformer) return 0;
    return this.gradeCalculator.calculateAverage(this.lowestPerformer.grades);
  }

  /** ✅ FIX 3: Used by HTML progress bars */
  getGradeDistributionPercentage(grade: 'A' | 'B' | 'C' | 'D' | 'F'): number {
    if (this.totalStudents === 0) return 0;
    return (this.gradeDistribution[grade] / this.totalStudents) * 100;
  }
}
