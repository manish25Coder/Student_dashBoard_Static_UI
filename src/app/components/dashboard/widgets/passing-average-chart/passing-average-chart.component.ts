import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { DashboardService } from '../../../../services/dashboard.service';
import { SubjectMarks } from '../../../../models/dashboard.model';

@Component({
    selector: 'app-passing-average-chart',
    standalone: true,
    imports: [CommonModule, ChartModule],
    templateUrl: './passing-average-chart.component.html'
})
export class PassingAverageChartComponent implements OnInit {
    data: any;
    options: any;

    constructor(private dashboardService: DashboardService) { }

    ngOnInit() {
        this.dashboardService.getSubjectMarks().subscribe((marks: SubjectMarks[]) => {
            const documentStyle = getComputedStyle(document.documentElement);
            // const textColor = documentStyle.getPropertyValue('--text-color');
            const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
            const surfaceBorder = documentStyle.getPropertyValue('--surface-border');

            this.options = {
                maintainAspectRatio: false,
                aspectRatio: 1.2,
                plugins: {
                    legend: {
                        position: 'bottom',
                        align: 'center',
                        labels: {
                            usePointStyle: true,
                            pointStyle: 'circle',
                            boxWidth: 8,
                            padding: 12,
                            color: textColorSecondary,
                            font: {
                                size: 10
                            }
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
                            minRotation: 45,
                            maxRotation: 45,
                            font: {
                                weight: 500,
                                size: 10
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
                        min: 0,
                        max: 100,
                        ticks: {
                            stepSize: 25,
                            color: textColorSecondary
                        },
                        grid: {
                            color: surfaceBorder,
                            borderDash: [5, 5]
                        },
                        border: {
                            display: false
                        }
                    }
                }
            };

            this.data = {
                labels: marks.map(m => m.subject),
                datasets: [
                    {
                        label: 'Max. Marks',
                        backgroundColor: '#0EA5E9', // Sky-500
                        data: marks.map(m => m.maxMarks),
                        barThickness: 18,
                        borderRadius: 4,
                        barPercentage: 0.8,
                        categoryPercentage: 0.8
                    },
                    {
                        label: 'Marks Obt.',
                        backgroundColor: '#22C55E', // Green-500
                        data: marks.map(m => m.marksObtained),
                        barThickness: 18,
                        borderRadius: 4,
                        barPercentage: 0.8,
                        categoryPercentage: 0.8
                    }
                ]
            };
        });
    }
}
