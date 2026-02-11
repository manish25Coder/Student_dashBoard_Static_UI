import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AttendanceData, ExamPerformance, ExamResult, PerformanceSummary, SubjectMarks } from '../models/dashboard.model';

@Injectable({
    providedIn: 'root'
})
export class DashboardService {

    constructor() { }

    getPerformanceSummary(): Observable<PerformanceSummary[]> {
        return of([
            { title: '300 days', subtitle: 'Total Attendance', value: 300, icon: 'pi pi-file', colorClass: 'orange' },
            { title: 'Exam 1', subtitle: 'Top Scoring Exam', value: 'Exam 1', icon: 'pi pi-tag', colorClass: 'green' },
            { title: 'Science', subtitle: 'Total Subject', value: 'Science', icon: 'pi pi-book', colorClass: 'pink' },
            { title: '70%', subtitle: 'Passing Average', value: '70%', icon: 'pi pi-users', colorClass: 'blue' }
        ]);
    }

    getAttendanceData(): Observable<AttendanceData> {
        return of({
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            practicals: [15, 18, 20, 22, 25, 27, 26, 25, 22, 20, 18, 15], // Purple line mock
            classes: [10, 12, 15, 18, 20, 25, 28, 26, 24, 20, 15, 12]      // Blue line mock
        });
    }

    getSubjectMarks(): Observable<SubjectMarks[]> {
        return of([
            { subject: 'Physics', maxMarks: 100, marksObtained: 75 },
            { subject: 'Math', maxMarks: 100, marksObtained: 80 },
            { subject: 'Biology', maxMarks: 100, marksObtained: 60 },
            { subject: 'Chemistry', maxMarks: 100, marksObtained: 85 },
            { subject: 'French', maxMarks: 100, marksObtained: 70 },
            { subject: 'English', maxMarks: 100, marksObtained: 65 },
            { subject: 'PT', maxMarks: 100, marksObtained: 90 }
        ]);
    }

    getExamPerformance(): Observable<ExamPerformance[]> {
        return of([
            { examName: 'Exam 1', maxMarks: 100, marksObtained: 70.82, comparison: 70.82 },
            { examName: 'Exam 2', maxMarks: 100, marksObtained: 50.51, comparison: 50.51 },
            { examName: 'Exam 3', maxMarks: 100, marksObtained: 70.82, comparison: 70.82 },
            { examName: 'Exam 4', maxMarks: 100, marksObtained: 50.51, comparison: 50.51 },
            { examName: 'Exam 5', maxMarks: 100, marksObtained: 70.82, comparison: 70.82 },
            { examName: 'Exam 6', maxMarks: 100, marksObtained: 70.82, comparison: 70.82 }
        ]);
    }

    getExamResults(): Observable<ExamResult[]> {
        return of([
            { id: 1, examName: 'Exam 1', totalMarks: '450/600', percentage: '70%', status: 'Pass' },
            { id: 2, examName: 'Exam 2', totalMarks: '450/600', percentage: '70%', status: 'Pass' },
            { id: 3, examName: 'Exam 3', totalMarks: '500/600', percentage: '80%', status: 'Pass' },
            { id: 4, examName: 'Exam 4', totalMarks: '400/600', percentage: '60%', status: 'Pass' },
            { id: 5, examName: 'Exam 5', totalMarks: '550/600', percentage: '90%', status: 'Pass' }
        ]);
    }
}
