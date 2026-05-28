import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../../shared/components/header/header.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent, HeaderComponent],
  template: `
    <div class="min-h-screen relative overflow-hidden">
      <div class="absolute -top-28 -left-24 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl pointer-events-none"></div>
      <div class="absolute top-10 -right-28 w-96 h-96 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none"></div>
      <app-sidebar [expanded]="sidebarOpen()" (close)="sidebarOpen.set(false)" />
      <div class="md:pl-72 min-h-screen flex flex-col relative z-10">
        <app-header [title]="pageTitle()" (menuToggle)="sidebarOpen.set(!sidebarOpen())" />
        <main class="flex-1 p-4 md:p-6 pb-24 md:pb-6">
          <router-outlet (activate)="onActivate($event)"></router-outlet>
        </main>
      </div>
    </div>
  `,
})
export class MainLayoutComponent {
  sidebarOpen = signal(false);
  pageTitle = signal('Dashboard');

  onActivate(component: { pageTitle?: string }): void {
    this.pageTitle.set(component?.pageTitle ?? 'Dashboard');
  }
}
