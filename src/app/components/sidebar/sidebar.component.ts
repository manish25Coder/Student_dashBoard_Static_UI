import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-sidebar',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './sidebar.component.html',
    styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
    menuItems = [
        { label: "Student's Dashboard", icon: 'pi pi-id-card', route: '/student' },
        { label: 'Fees Management', icon: 'pi pi-wallet', route: '/fees' },
        { label: "Exam's Report", icon: 'pi pi-file-edit', route: '/dashboard' }
    ];

    // bottomItems = [
    //     { label: 'Settings', icon: 'pi pi-cog', route: '/settings' },
    //     { label: 'Logout', icon: 'pi pi-sign-out', route: '/logout' }
    // ];
}
