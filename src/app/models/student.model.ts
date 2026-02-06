// src/app/models/student.model.ts

export interface Grade {
  id: string;
  subject: string;
  score: number;
  date: Date;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  enrollmentDate: Date;
  grades: Grade[];
}
