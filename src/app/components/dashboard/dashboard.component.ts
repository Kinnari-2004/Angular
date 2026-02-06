// src/app/components/dashboard/dashboard.component.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student.service';
import { StudentCardComponent } from '../student-card/student-card.component';
import { AddStudentComponent } from '../add-student/add-student.component';
import { StatsComponent } from '../stats/stats.component';
import { GradeFormComponent } from '../grade-form/grade-form.component';
import { StudentListComponent } from '../student-list/student-list.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    StudentListComponent,
    StudentCardComponent,
    AddStudentComponent,
    GradeFormComponent,
    StatsComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  activeSection: string = 'students';

  constructor(public studentService: StudentService) {}

  setActiveSection(section: string): void {
    this.activeSection = section;
  }

  trackByStudentId(index: number, student: any) {
    return student.id;
  }

  deleteStudent(studentId: string) {
    this.studentService.deleteStudent(studentId);
  }
}
