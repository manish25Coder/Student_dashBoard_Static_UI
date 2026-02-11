import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../services/dashboard.service';
import { PerformanceSummary } from '../../models/dashboard.model';
import { StatCardComponent } from './widgets/stat-card/stat-card.component';
import { AttendanceChartComponent } from './widgets/attendance-chart/attendance-chart.component';
import { PassingAverageChartComponent } from './widgets/passing-average-chart/passing-average-chart.component';
import { ExamPerformanceChartComponent } from './widgets/exam-performance-chart/exam-performance-chart.component';
import { ExamResultsTableComponent } from './widgets/exam-results-table/exam-results-table.component';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [
        CommonModule,
        StatCardComponent,
        AttendanceChartComponent,
        PassingAverageChartComponent,
        ExamPerformanceChartComponent,
        ExamResultsTableComponent
    ],
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
    summaryCards: PerformanceSummary[] = [];

    constructor(private dashboardService: DashboardService) { }

    ngOnInit(): void {
        this.dashboardService.getPerformanceSummary().subscribe(data => {
            this.summaryCards = data;
        });
    }
}
