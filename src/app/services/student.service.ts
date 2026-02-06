// src/app/services/student.service.ts

import { Injectable } from '@angular/core';
import { Student, Grade } from '../models/student.model';
import { GradeCalculatorService } from './grade-calculator.service';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  public students: Student[] = [];
  private studentsSubject = new BehaviorSubject<Student[]>([]);
  public students$ = this.studentsSubject.asObservable();

  constructor(private gradeCalculator: GradeCalculatorService) {
    this.initializeWithMockData();
  }

  /**
   * Initialize with some mock data for demonstration
   */
  private initializeWithMockData(): void {
    const students: Student[] = [
      {
        id: this.generateId(),
        name: 'Kinnari Vaghela',
        email: 'kinnari.vaghela@pce.ac.in',
        enrollmentDate: new Date('2024-09-01'),
        grades: [
          { id: this.generateId(), subject: 'Mathematics', score: 92, date: new Date('2024-10-15') },
          { id: this.generateId(), subject: 'English', score: 99, date: new Date('2024-10-16') },
          { id: this.generateId(), subject: 'Science', score: 95, date: new Date('2024-10-17') }
        ]
      },
      {
        id: this.generateId(),
        name: 'Ishita Sharma',
        email: 'ishita.sharma@pce.ac.in',
        enrollmentDate: new Date('2024-09-01'),
        grades: [
          { id: this.generateId(), subject: 'Mathematics', score: 78, date: new Date('2024-10-15') },
          { id: this.generateId(), subject: 'English', score: 82, date: new Date('2024-10-16') },
          { id: this.generateId(), subject: 'Science', score: 75, date: new Date('2024-10-17') }
        ]
      },
      {
        id: this.generateId(),
        name: 'Vivaan Kapoor',
        email: 'vivaan.kapoor@pce.ac.in',
        enrollmentDate: new Date('2024-09-05'),
        grades: [
          { id: this.generateId(), subject: 'Mathematics', score: 65, date: new Date('2024-10-15') },
          { id: this.generateId(), subject: 'English', score: 70, date: new Date('2024-10-16') },
          { id: this.generateId(), subject: 'Science', score: 68, date: new Date('2024-10-17') }
        ]
      },
      {
        id: this.generateId(),
        name: 'Ananya Rao',
        email: 'ananya.rao@pce.ac.in',
        enrollmentDate: new Date('2024-09-02'),
        grades: [
          { id: this.generateId(), subject: 'Mathematics', score: 85, date: new Date('2024-10-15') },
          { id: this.generateId(), subject: 'English', score: 90, date: new Date('2024-10-16') },
          { id: this.generateId(), subject: 'Science', score: 88, date: new Date('2024-10-17') }
        ]
      },
      {
        id: this.generateId(),
        name: 'Reyansh Malhotra',
        email: 'reyansh.malhotra@pce.ac.in',
        enrollmentDate: new Date('2024-09-03'),
        grades: [
          { id: this.generateId(), subject: 'Mathematics', score: 72, date: new Date('2024-10-15') },
          { id: this.generateId(), subject: 'English', score: 76, date: new Date('2024-10-16') },
          { id: this.generateId(), subject: 'Science', score: 70, date: new Date('2024-10-17') }
        ]
      },
      {
        id: this.generateId(),
        name: 'Kiara Nair',
        email: 'kiara.nair@pce.ac.in',
        enrollmentDate: new Date('2024-09-04'),
        grades: [
          { id: this.generateId(), subject: 'Mathematics', score: 95, date: new Date('2024-10-15') },
          { id: this.generateId(), subject: 'English', score: 93, date: new Date('2024-10-16') },
          { id: this.generateId(), subject: 'Science', score: 97, date: new Date('2024-10-17') }
        ]
      },
      {
        id: this.generateId(),
        name: 'Ayaan Deshmukh',
        email: 'ayaan.deshmukh@pce.ac.in',
        enrollmentDate: new Date('2024-09-06'),
        grades: [
          { id: this.generateId(), subject: 'Mathematics', score: 60, date: new Date('2024-10-15') },
          { id: this.generateId(), subject: 'English', score: 65, date: new Date('2024-10-16') },
          { id: this.generateId(), subject: 'Science', score: 62, date: new Date('2024-10-17') }
        ]
      },
      {
        id: this.generateId(),
        name: 'Saanvi Joshi',
        email: 'saanvi.joshi@pce.ac.in',
        enrollmentDate: new Date('2024-09-07'),
        grades: [
          { id: this.generateId(), subject: 'Mathematics', score: 88, date: new Date('2024-10-15') },
          { id: this.generateId(), subject: 'English', score: 84, date: new Date('2024-10-16') },
          { id: this.generateId(), subject: 'Science', score: 90, date: new Date('2024-10-17') }
        ]
      },
      {
        id: this.generateId(),
        name: 'Arjun Verma',
        email: 'arjun.verma@pce.ac.in',
        enrollmentDate: new Date('2024-09-08'),
        grades: [
          { id: this.generateId(), subject: 'Mathematics', score: 77, date: new Date('2024-10-15') },
          { id: this.generateId(), subject: 'English', score: 80, date: new Date('2024-10-16') },
          { id: this.generateId(), subject: 'Science', score: 75, date: new Date('2024-10-17') }
        ]
      },
      {
        id: this.generateId(),
        name: 'Myra Kapoor',
        email: 'myra.kapoor@pce.ac.in',
        enrollmentDate: new Date('2024-09-09'),
        grades: [
          { id: this.generateId(), subject: 'Mathematics', score: 91, date: new Date('2024-10-15') },
          { id: this.generateId(), subject: 'English', score: 89, date: new Date('2024-10-16') },
          { id: this.generateId(), subject: 'Science', score: 94, date: new Date('2024-10-17') }
        ]
      }
    ];

    this.students = students;
    this.studentsSubject.next(this.students);
  }

  /**
   * Generate unique ID
   */
  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  /**
   * Get all students
   */
  getStudents(): Student[] {
    return [...this.students];
  }

  /**
   * Get student by ID
   */
  getStudentById(id: string): Student | undefined {
    return this.students.find(s => s.id === id);
  }

  /**
   * Add new student
   */
  addStudent(student: Omit<Student, 'id' | 'grades'>): Student {
    const newStudent: Student = {
      ...student,
      id: this.generateId(),
      grades: []
    };
    this.students.push(newStudent);
    this.studentsSubject.next(this.students);
    return newStudent;
  }

  /**
   * Update student information
   */
  updateStudent(id: string, updates: Partial<Student>): boolean {
    const index = this.students.findIndex(s => s.id === id);
    if (index !== -1) {
      this.students[index] = { ...this.students[index], ...updates };
      this.studentsSubject.next(this.students);
      return true;
    }
    return false;
  }

  /**
   * Delete student
   */
  deleteStudent(id: string): boolean {
    const index = this.students.findIndex(s => s.id === id);
    if (index !== -1) {
      this.students.splice(index, 1);
      this.studentsSubject.next(this.students);
      return true;
    }
    return false;
  }

  /**
   * Add grade to student
   */
  addGrade(studentId: string, grade: Omit<Grade, 'id'>): boolean {
    const student = this.students.find(s => s.id === studentId);
    if (student) {
      const newGrade: Grade = {
        ...grade,
        id: this.generateId()
      };
      student.grades.push(newGrade);
      this.studentsSubject.next(this.students);
      return true;
    }
    return false;
  }

  /**
   * Delete grade from student
   */
  deleteGrade(studentId: string, gradeId: string): boolean {
    const student = this.students.find(s => s.id === studentId);
    if (student) {
      const index = student.grades.findIndex(g => g.id === gradeId);
      if (index !== -1) {
        student.grades.splice(index, 1);
        this.studentsSubject.next(this.students);
        return true;
      }
    }
    return false;
  }

  /**
   * Calculate average for a student
   */
  calculateAverage(studentId: string): number {
    const student = this.students.find(s => s.id === studentId);
    if (student) {
      return this.gradeCalculator.calculateAverage(student.grades);
    }
    return 0;
  }

  /**
   * Get letter grade for a student
   */
  getLetterGrade(studentId: string): string {
    const average = this.calculateAverage(studentId);
    return this.gradeCalculator.getLetterGrade(average);
  }

  /**
   * Search students by name or email
   */
  searchStudents(query: string): Student[] {
    if (!query.trim()) {
      return this.students;
    }
    const lowerQuery = query.toLowerCase();
    return this.students.filter(student =>
      student.name.toLowerCase().includes(lowerQuery) ||
      student.email.toLowerCase().includes(lowerQuery)
    );
  }

  /**
   * Add css using class for grade badge
   */
  getGradeClass(avg: number): string {
    if (avg >= 90) return 'grade-A';
    if (avg >= 80) return 'grade-B';
    if (avg >= 70) return 'grade-C';
    return 'grade-D';
  }

}
