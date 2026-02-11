import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { DashboardService } from '../../../../services/dashboard.service';
import { AttendanceData } from '../../../../models/dashboard.model';

@Component({
    selector: 'app-attendance-chart',
    standalone: true,
    imports: [CommonModule, ChartModule],
    templateUrl: './attendance-chart.component.html'
})
export class AttendanceChartComponent implements OnInit {
    data: any;
    options: any;

    constructor(private dashboardService: DashboardService) { }

    ngOnInit() {
        this.dashboardService.getAttendanceData().subscribe((attendance: AttendanceData) => {
            const documentStyle = getComputedStyle(document.documentElement);
            const textColor = documentStyle.getPropertyValue('--text-color');
            const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
            const surfaceBorder = documentStyle.getPropertyValue('--surface-border');

            this.data = {
                labels: attendance.labels,
                datasets: [
                    {
                        label: 'Practicals',
                        data: attendance.practicals, // Purple data
                        fill: false,
                        borderColor: '#C026D3', // Fuchsia-600 (Purple/Pinkish)
                        tension: 0.4,
                        pointBackgroundColor: '#C026D3',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 0, // Hide points by default for cleaner look, hover only? or small?
                        pointHoverRadius: 6, 
                        borderWidth: 3
                    },
                    {
                        label: 'Classes',
                        data: attendance.classes, // Blue data
                        fill: false,
                        borderColor: '#3B82F6', // Blue-500
                        tension: 0.4,
                        pointBackgroundColor: '#3B82F6',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 0,
                        pointHoverRadius: 6,
                        borderWidth: 3
                    }
                ]
            };

            this.options = {
                maintainAspectRatio: false,
                aspectRatio: 1.5,
                plugins: {
                    legend: {
                        labels: {
                            color: textColorSecondary,
                            usePointStyle: true,
                            boxWidth: 6,
                            padding: 15,
                            font: {
                                size: 10,
                                weight: 500
                            }
                        },
                        position: 'bottom',
                        align: 'center'
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: '#3B82F6', // Blue background for tooltip (matches image bubble)
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: 'transparent',
                        borderWidth: 0,
                        padding: 10,
                        displayColors: false, // Hide color squares in tooltip
                        callbacks: {
                            title: (context: any) => {
                                return context[0].label + ' Days'; // Custom title "Jul Days" or similar? Image says "26 Days". 
                                // Ideally just value + Days. 
                            },
                            label: (context: any) => {
                                return ''; // Hide body for now to look like the simple bubble "26 Days"
                                // Wait, image shows "26 Days" in a blue bubble pointing to the node. 
                                // A standard tooltip with blue bg and just the value is close.
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: textColorSecondary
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
                        max: 30, // Fix scaling to stop automatic increase
                        ticks: {
                            stepSize: 10,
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
                },
                interaction: {
                    mode: 'nearest',
                    axis: 'x',
                    intersect: false
                }
            };
        });
    }
}
