// src/app/components/student-card/student-card.component.ts

import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Student, Grade } from '../../models/student.model';
import { GradeCalculatorService } from '../../services/grade-calculator.service';
import { StudentService } from '../../services/student.service';
import { GradeColorDirective } from '../../directives/grade-color.directive';
import { LetterGradePipe } from '../../pipes/letter-grade.pipe';
import { GpaCalculatorPipe } from '../../pipes/gpa-calculator.pipe';

@Component({
  selector: 'app-student-card',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    GradeColorDirective,
    LetterGradePipe,
    GpaCalculatorPipe
  ],
  templateUrl: './student-card.component.html',
  styleUrls: ['./student-card.component.css']
})
export class StudentCardComponent implements OnChanges, AfterViewInit {
  @Input() student!: Student;
  @Output() deleteStudent = new EventEmitter<string>();
  @Output() deleteGrade = new EventEmitter<{ studentId: string, gradeId: string }>();

  average: number = 0;
  letterGrade: string = 'N/A';
  gpa: number = 0;
  showGrades: boolean = false;
  isEditing: boolean = false;
  editedName: string = '';
  editedEmail: string = '';

  constructor(
    private gradeCalculator: GradeCalculatorService,
    private studentService: StudentService
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['student']) {
      this.calculateMetrics();
    }
  }

  ngAfterViewInit(): void {
    // Any view-based calculations can be done here
    console.log('Student card view initialized for:', this.student.name);
  }

  calculateMetrics(): void {
    if (this.student && this.student.grades) {
      this.average = this.gradeCalculator.calculateAverage(this.student.grades);
      this.letterGrade = this.gradeCalculator.getLetterGrade(this.average);
      this.gpa = this.gradeCalculator.calculateGPA(this.student.grades);
    }
  }

  toggleGrades(): void {
    this.showGrades = !this.showGrades;
  }

  onDelete(): void {
    this.deleteStudent.emit(this.student.id);
  }

  onDeleteGrade(gradeId: string): void {
    this.deleteGrade.emit({ studentId: this.student.id, gradeId });
  }

  startEdit(): void {
    this.isEditing = true;
    this.editedName = this.student.name;
    this.editedEmail = this.student.email;
  }

  saveEdit(): void {
    if (this.editedName.trim() && this.editedEmail.trim()) {
      this.studentService.updateStudent(this.student.id, {
        name: this.editedName,
        email: this.editedEmail
      });
      this.isEditing = false;
    }
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.editedName = '';
    this.editedEmail = '';
  }

  getPerformanceClass(): string {
    if (this.average >= 90) return 'excellent';
    if (this.average >= 80) return 'good';
    if (this.average >= 70) return 'average';
    return 'poor';
  }

  getGradeIcon(score: number): string {
    if (score >= 90) return '🌟';
    if (score >= 80) return '⭐';
    if (score >= 70) return '✨';
    if (score >= 60) return '💫';
    return '⚠️';
  }

  trackByGradeId(index: number, grade: Grade): string {
    return grade.id;
  }
}
