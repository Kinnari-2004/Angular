// src/app/components/student-list/student-list.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import { GradeCalculatorService } from '../../services/grade-calculator.service';
import { StudentCardComponent } from '../student-card/student-card.component';
import { FilterByPerformancePipe } from '../../pipes/filter-by-performance.pipe';
import { LetterGradePipe } from '../../pipes/letter-grade.pipe';
import { GradeColorDirective } from '../../directives/grade-color.directive';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    StudentCardComponent,
    FilterByPerformancePipe,
    LetterGradePipe,
    GradeColorDirective
  ],
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  filteredStudents: Student[] = [];
  searchQuery: string = '';
  performanceFilter: string = 'All';
  selectedStudent: Student | null = null;

  performanceLevels = ['All', 'Excellent', 'Good', 'Average', 'Poor'];

  constructor(
    private studentService: StudentService,
    private gradeCalculator: GradeCalculatorService
  ) { }

  ngOnInit(): void {
    this.loadStudents();
    // Subscribe to student changes
    this.studentService.students$.subscribe(students => {
      this.students = students;
      this.applyFilters();
    });
  }

  loadStudents(): void {
    this.students = this.studentService.getStudents();
    this.applyFilters();
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onPerformanceFilterChange(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = this.students;

    // Apply search filter
    if (this.searchQuery.trim()) {
      filtered = this.studentService.searchStudents(this.searchQuery);
    }

    // Apply performance filter using pipe
    const pipe = new FilterByPerformancePipe(this.gradeCalculator);
    filtered = pipe.transform(filtered, this.performanceFilter);

    this.filteredStudents = filtered;
  }

  viewStudent(student: Student): void {
    this.selectedStudent = student;
  }

  closeStudentView(): void {
    this.selectedStudent = null;
  }

  handleDeleteStudent(studentId: string): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(studentId);
      this.closeStudentView();
    }
  }

  handleDeleteGrade(event: { studentId: string, gradeId: string }): void {
    if (confirm('Are you sure you want to delete this grade?')) {
      this.studentService.deleteGrade(event.studentId, event.gradeId);
    }
  }

  trackByStudentId(index: number, student: Student): string {
    return student.id;
  }

  getStudentAverage(student: Student): number {
    return this.gradeCalculator.calculateAverage(student.grades);
  }

  getGradeClass(average: number) {
    return {
      'grade-A': average >= 90,
      'grade-B': average >= 80 && average < 90,
      'grade-C': average >= 70 && average < 80,
      'grade-D': average >= 60 && average < 70,
      'grade-F': average < 60
    };
  }

  getPerformanceLabel(student: Student): string {
    const avg = this.getStudentAverage(student);
    return this.gradeCalculator.getPerformanceCategory(avg);
  }

  getPerformanceClass(student: Student) {
    const category = this.getPerformanceLabel(student);
    return {
      'perf-excellent': category === 'Excellent',
      'perf-good': category === 'Good',
      'perf-average': category === 'Average',
      'perf-poor': category === 'Poor'
    };
  }
}