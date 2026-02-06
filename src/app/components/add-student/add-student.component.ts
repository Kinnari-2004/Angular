// src/app/components/add-student/add-student.component.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.css']
})
export class AddStudentComponent {
  studentName: string = '';
  studentEmail: string = '';
  enrollmentDate: string = new Date().toISOString().split('T')[0];

  successMessage: string = '';
  errorMessage: string = '';

  constructor(private studentService: StudentService) { }

  onSubmit(): void {
    this.successMessage = '';
    this.errorMessage = '';

    // Validation
    if (!this.studentName.trim()) {
      this.errorMessage = 'Please enter a student name';
      return;
    }

    if (!this.studentEmail.trim()) {
      this.errorMessage = 'Please enter a student email';
      return;
    }

    if (!this.isValidEmail(this.studentEmail)) {
      this.errorMessage = 'Please enter a valid email address';
      return;
    }

    if (!this.enrollmentDate) {
      this.errorMessage = 'Please select an enrollment date';
      return;
    }

    // Add student
    const student = this.studentService.addStudent({
      name: this.studentName.trim(),
      email: this.studentEmail.trim(),
      enrollmentDate: new Date(this.enrollmentDate)
    });

    if (student) {
      this.successMessage = `Successfully added ${this.studentName}!`;
      this.resetForm();
    }
  }

  resetForm(): void {
    this.studentName = '';
    this.studentEmail = '';
    this.enrollmentDate = new Date().toISOString().split('T')[0];
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  isFormValid(): boolean {
    return this.studentName.trim() !== '' &&
      this.studentEmail.trim() !== '' &&
      this.isValidEmail(this.studentEmail) &&
      this.enrollmentDate !== '';
  }
}
