# Student Grade Tracker - Angular Application

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- Angular CLI (v17 or higher)

### Installation Steps

1. **Install Angular CLI** (if not already installed):
```bash
npm install -g @angular/cli
```

2. **Create new Angular project**:
```bash
ng new student-grade-tracker
# Select: Yes for routing, CSS for stylesheet format
```

3. **Navigate to project**:
```bash
cd student-grade-tracker
```

4. **Copy all files from this package** to the corresponding locations in your project:
   - Copy all files from `src/app/` to your project's `src/app/` directory
   - Replace `src/app/app.component.ts`, `app.component.html`, `app.component.css`
   - Add all other components, services, directives, and pipes

5. **Install dependencies**:
```bash
npm install
```

6. **Update app.config.ts** (or app.module.ts if using modules):
   - Import `FormsModule` for ngModel
   - Import `provideHttpClient` if needed

7. **Run the application**:
```bash
ng serve
```

8. **Open browser**:
   - Navigate to `http://localhost:4200`

## Project Structure

```
src/app/
├── components/
│   ├── student-list/
│   ├── student-card/
│   ├── add-student/
│   ├── grade-form/
│   ├── stats/
│   └── dashboard/
├── services/
│   ├── student.service.ts
│   └── grade-calculator.service.ts
├── directives/
│   └── grade-color.directive.ts
├── pipes/
│   ├── letter-grade.pipe.ts
│   ├── gpa-calculator.pipe.ts
│   └── filter-by-performance.pipe.ts
├── models/
│   └── student.model.ts
└── app.component.*
```

## Features Implemented

### Core Features
- ✅ Dashboard layout with navigation
- ✅ Add new students with validation
- ✅ Display all students with grades
- ✅ Add grades for different subjects
- ✅ Calculate averages and letter grades
- ✅ Delete students
- ✅ Class statistics dashboard
- ✅ Visual grade indicators (color-coded)
- ✅ Filter students by performance

### Technical Implementation
- ✅ All binding types (property, event, two-way, class, style)
- ✅ All directives (*ngFor, *ngIf, *ngSwitch, ngClass, ngStyle)
- ✅ Custom directive (GradeColorDirective)
- ✅ Custom pipes (LetterGrade, GpaCalculator, FilterByPerformance)
- ✅ Component communication (@Input, @Output, Services)
- ✅ Lifecycle hooks (ngOnInit, ngOnChanges, ngAfterViewInit)

### Bonus Features
- ✅ Edit student information
- ✅ Delete individual grades
- ✅ Students at risk section
- ✅ Search functionality
- ✅ Grade range validation
- ✅ Responsive design

## Usage Guide

### Dashboard Navigation
The dashboard provides four main sections:
1. **Students** - View all students and their grades
2. **Add Student** - Register new students
3. **Add Grade** - Assign grades to students
4. **Statistics** - View class performance metrics

### Adding a Student
1. Navigate to "Add Student" section
2. Fill in student name, email, and enrollment date
3. Click "Add Student"

### Adding Grades
1. Navigate to "Add Grade" section
2. Select a student from dropdown
3. Enter subject name and grade (0-100)
4. Click "Add Grade"

### Viewing Statistics
The Statistics section shows:
- Total number of students
- Class average grade
- Highest and lowest performers
- Students at risk (average < 70)

## Technical Notes

### Services
- `StudentService`: Manages student data and CRUD operations
- `GradeCalculatorService`: Handles grade calculations and statistics

### Directives
- `GradeColorDirective`: Automatically colors grades based on score ranges

### Pipes
- `LetterGradePipe`: Converts numeric grades to letter grades
- `GpaCalculatorPipe`: Calculates GPA from grade array
- `FilterByPerformancePipe`: Filters students by performance level

## Color Coding
- 🟢 Green (90-100): Excellent
- 🔵 Blue (80-89): Good
- 🟡 Yellow (70-79): Average
- 🟠 Orange (60-69): Below Average
- 🔴 Red (0-59): Poor

## Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Troubleshooting

### Module errors
If you get FormsModule errors, ensure you've added it to your imports in `app.config.ts`:
```typescript
import { provideRouter } from '@angular/router';
import { FormsModule } from '@angular/forms';
```

### Port already in use
If port 4200 is busy, run:
```bash
ng serve --port 4201
```

## License
Educational project - free to use and modify
