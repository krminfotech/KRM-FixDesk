import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent, NavbarComponent],
  template: `
    <div class="min-h-screen bg-slate-50 dark:bg-slate-900">
      <app-sidebar [expanded]="sidebarOpen()" (close)="sidebarOpen.set(false)" />
      <div class="md:pl-64 min-h-screen flex flex-col">
        <app-navbar [title]="pageTitle()" (menuToggle)="sidebarOpen.set(!sidebarOpen())" />
        <main class="flex-1 p-4 md:p-6 pb-24 md:pb-6 overflow-auto">
          <router-outlet (activate)="onActivate($event)"></router-outlet>
        </main>
      </div>
      <button class="fixed bottom-5 right-5 z-20 w-14 h-14 rounded-full shadow-lg bg-indigo-600 hover:bg-indigo-700 text-white text-2xl font-light grid place-items-center hover:scale-105 active:scale-95 transition dark:bg-indigo-500 dark:hover:bg-indigo-600">
        +
      </button>
    </div>
  `,
})
export class DashboardLayoutComponent {
  sidebarOpen = signal(false);
  pageTitle = signal('Dashboard');

  onActivate(component: { pageTitle?: string }): void {
    this.pageTitle.set(component?.pageTitle ?? 'Dashboard');
  }
}
