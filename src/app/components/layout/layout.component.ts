import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { TopbarComponent } from '../topbar/topbar.component';

@Component({
    selector: 'app-layout',
    standalone: true,
    imports: [CommonModule, RouterModule, SidebarComponent, TopbarComponent],
    template: `
    <div class="layout-wrapper min-h-screen flex flex-column text-gray-800">
        <app-topbar></app-topbar>
        <div class="flex flex-1 relative">
            <app-sidebar></app-sidebar>
            <div class="layout-main-container flex-1">
                <div class="layout-content p-2 h-full">
                    <router-outlet></router-outlet>
                </div>
            </div>
        </div>
    </div>
  `,
    styles: [`
    .layout-wrapper {
        background-color: #f7f9fc;
        min-height: 100vh;
        width: 100%;
        overflow-x: hidden;
    }
    app-sidebar {
        display: none !important;
    }
    .layout-main-container {
        width: 100%;
        overflow-x: hidden;
        flex: 1;
    }
    .layout-content {
        width: 100%;
        overflow-x: hidden;
        height: 100%;
    }
    @media (min-width: 1440px) {
        app-sidebar {
            display: block !important;
            width: 220px;
            flex-shrink: 0;
            z-index: 999;
        }
        .layout-wrapper {
            min-height: 100vh;
        }
        .layout-main-container {
            min-height: calc(100vh - 54px);
        }
    }
  `]
})
export class LayoutComponent { }
