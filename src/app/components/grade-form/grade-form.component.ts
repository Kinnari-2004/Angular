import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import { GradeCalculatorService } from '../../services/grade-calculator.service';
import { GradeColorDirective } from '../../directives/grade-color.directive';
import { LetterGradePipe } from '../../pipes/letter-grade.pipe';

@Component({
  selector: 'app-grade-form',
  standalone: true,
  imports: [CommonModule, FormsModule, GradeColorDirective, LetterGradePipe],
  templateUrl: './grade-form.component.html',
  styleUrls: ['./grade-form.component.css']
})
export class GradeFormComponent implements OnInit {

  students: Student[] = [];
  selectedStudentId = '';
  subject = '';
  gradeScore: number | null = null;
  gradeDate = new Date().toISOString().split('T')[0];

  successMessage = '';
  errorMessage = '';

  isEditMode = false;
  editingGradeId = '';

  // add near top
  availableSubjects: string[] = [
    'Mathematics',
    'Science',
    'English',
    'History',
    'Geography',
    'Art',
    'Physical Education',
    'Computer Science'
  ];

  usedSubjects: string[] = [];

  constructor(
    private studentService: StudentService,
    public gradeCalc: GradeCalculatorService
  ) { }

  ngOnInit(): void {
    this.studentService.students$.subscribe(s => this.students = s);
  }

  onSubmit(): void {
    if (!this.isFormValid()) {
      this.errorMessage = 'Please fill all fields correctly';
      return;
    }
    this.addGrade();
  }

  addGrade(): void {
    this.studentService.addGrade(this.selectedStudentId, {
      subject: this.subject,
      score: this.gradeScore!,
      date: new Date(this.gradeDate)
    });

    this.successMessage = 'Grade added successfully';
    this.resetForm();
  }

  resetForm(): void {
    this.subject = '';
    this.gradeScore = null;
    this.isEditMode = false;
  }

  isFormValid(): boolean {
    return !!(
      this.selectedStudentId &&
      this.subject &&
      this.gradeScore !== null &&
      this.gradeScore >= 0 &&
      this.gradeScore <= 100
    );
  }
  onStudentChange(): void {
    const student = this.students.find(s => s.id === this.selectedStudentId);

    if (!student) {
      this.usedSubjects = [];
      return;
    }

    // subjects already graded for this student
    this.usedSubjects = student.grades.map(g => g.subject.toLowerCase());

    // reset subject if already used
    if (this.subject && this.usedSubjects.includes(this.subject.toLowerCase())) {
      this.subject = '';
    }
  }


  onSubjectChange(): void {
    if (!this.selectedStudentId || !this.subject) return;

    const student = this.students.find(s => s.id === this.selectedStudentId);
    if (!student) return;

    const existingGrade = student.grades.find(
      g => g.subject.toLowerCase() === this.subject.toLowerCase()
    );

    if (existingGrade) {
      this.isEditMode = true;
      this.editingGradeId = existingGrade.id;
      this.gradeScore = existingGrade.score;
      this.gradeDate = new Date(existingGrade.date).toISOString().split('T')[0];
    } else {
      this.isEditMode = false;
      this.editingGradeId = '';
    }
  }

  selectSubject(subject: string): void {
  if (this.isSubjectDisabled(subject)) return;
  this.subject = subject;
}

isSubjectDisabled(subject: string): boolean {
  return this.usedSubjects.includes(subject.toLowerCase());
}


}
