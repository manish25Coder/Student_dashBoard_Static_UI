import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { DashboardService } from '../../../../services/dashboard.service';
import { ExamPerformance } from '../../../../models/dashboard.model';

@Component({
    selector: 'app-exam-performance-chart',
    standalone: true,
    imports: [CommonModule, ChartModule],
    templateUrl: './exam-performance-chart.component.html',
    styleUrl: './exam-performance-chart.component.scss'
})
export class ExamPerformanceChartComponent implements OnInit {
    data: any;
    options: any;
    examList: ExamPerformance[] = [];
    badgeList: ExamPerformance[] = [];

    constructor(private dashboardService: DashboardService) { }

    ngOnInit() {
        this.dashboardService.getExamPerformance().subscribe((exams: ExamPerformance[]) => {
            this.examList = exams;
            // Reorder for 3-column detail grid: [1, 3, 5, 2, 4, 6]
            this.badgeList = [exams[0], exams[2], exams[4], exams[1], exams[3], exams[5]];
            const documentStyle = getComputedStyle(document.documentElement);
            const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
            const surfaceBorder = documentStyle.getPropertyValue('--surface-border');

            this.data = {
                labels: exams.map(e => e.examName),
                datasets: [
                    {
                        label: 'Max. Marks',
                        backgroundColor: '#22C55E', // Green-500
                        data: exams.map(e => e.maxMarks),
                        barThickness: 15,
                        borderRadius: { topLeft: 6, topRight: 6, bottomLeft: 0, bottomRight: 0 },
                        barPercentage: 0.6,
                        categoryPercentage: 0.8
                    },
                    {
                        label: 'Marks Obt.',
                        backgroundColor: '#EAB308', // Yellow-500
                        data: exams.map(e => e.marksObtained),
                        barThickness: 15,
                        borderRadius: { topLeft: 6, topRight: 6, bottomLeft: 0, bottomRight: 0 },
                        barPercentage: 0.6,
                        categoryPercentage: 0.8
                    }
                ]
            };

            this.options = {
                maintainAspectRatio: false,
                aspectRatio: 0.8,
                plugins: {
                    legend: {
                        position: 'top',
                        align: 'start',
                        labels: {
                            usePointStyle: true,
                            pointStyle: 'rectRounded',
                            color: textColorSecondary,
                            boxWidth: 15,
                            padding: 20
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                        titleColor: '#333',
                        bodyColor: '#333',
                        borderColor: surfaceBorder,
                        borderWidth: 1
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: textColorSecondary,
                            font: {
                                size: 11
                            }
                        },
                        grid: {
                            display: false,
                        },
                        border: {
                            display: false
                        }
                    },
                    y: {
                        display: false,
                        grid: {
                            display: false
                        },
                        border: {
                            display: false
                        }
                    }
                }
            };
        });
    }

    isBest(exam: ExamPerformance): boolean {
        // Simple logic based on comparison percentage -> if > 60 it's "Best" (Green), else "Worst" (Yellow/Orange)
        // Adjust threshold as needed or use data property
        return exam.comparison >= 60;
    }
}
