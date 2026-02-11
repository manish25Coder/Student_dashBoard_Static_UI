import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { DashboardService } from '../../../../services/dashboard.service';
import { ExamResult } from '../../../../models/dashboard.model';

@Component({
    selector: 'app-exam-results-table',
    standalone: true,
    imports: [CommonModule, TableModule, ButtonModule, TagModule],
    templateUrl: './exam-results-table.component.html',
    styles: [`
        :host {
            display: block;
            height: 100%;
        }

        .exam-badge {
            background-color: #eff6ff;
            color: #3b82f6;
            padding: 4px 12px;
            border-radius: 6px;
            font-weight: 500;
        }

        .percentage-badge {
            background-color: #fff7ed;
            color: #ffad74;
            padding: 4px 12px;
            border-radius: 6px;
            font-weight: 600;
        }

        .status-badge-custom {
            background-color: #f0fdf4;
            color: #00fa5c;
            padding: 4px 12px;
            border-radius: 6px;
            font-weight: 600;
        }

        .btn-circle {
            width: 32px !important;
            height: 32px !important;
            // border-radius: 50% !important;
            border-radius: 6px !important;
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            padding: 0 !important;
            border: none !important;
        }

        .btn-view {
            background-color: #0047bb !important;
            color: white !important;
        }

        .btn-download {
            background-color: #0047bb !important;
            color: white !important;
        }

        ::ng-deep .p-datatable-sm .p-datatable-tbody > tr > td {
            padding: 0.75rem 0.5rem !important;
            vertical-align: middle;
        }

        ::ng-deep .p-datatable .p-datatable-header-cell {
            background: #f8fafc;
            color: #64748b;
            font-weight: 600;
            font-size: 11px;
            text-transform: capitalize;
            border-bottom: 2px solid #f1f5f9;
        }
    `]
})
export class ExamResultsTableComponent implements OnInit {
    results: ExamResult[] = [];

    constructor(private dashboardService: DashboardService) { }

    ngOnInit() {
        this.dashboardService.getExamResults().subscribe(data => {
            this.results = data;
        });
    }

    getSeverity(status: string): 'success' | 'secondary' | 'info' | 'warning' | 'danger' | 'contrast' | undefined {
        // PrimeNG Tag severity
        switch (status) {
            case 'Pass':
                return 'success';
            case 'Fail':
                return 'danger';
            default:
                return 'info';
        }
    }
}
