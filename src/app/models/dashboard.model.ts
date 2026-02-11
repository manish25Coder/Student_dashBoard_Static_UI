export interface PerformanceSummary {
    title: string;
    subtitle: string;
    value: string | number;
    icon: string;
    colorClass: string; // e.g., 'bg-orange-100 text-orange-500'
}

export interface AttendanceData {
    labels: string[];
    practicals: number[];
    classes: number[];
}

export interface SubjectMarks {
    subject: string;
    maxMarks: number;
    marksObtained: number;
}

export interface ExamPerformance {
    examName: string;
    maxMarks: number;
    marksObtained: number;
    comparison: number; // percentage comparison or similar
}

export interface ExamResult {
    id: number;
    examName: string;
    totalMarks: string; // "450/600"
    percentage: string; // "70%"
    status: 'Pass' | 'Fail';
}
