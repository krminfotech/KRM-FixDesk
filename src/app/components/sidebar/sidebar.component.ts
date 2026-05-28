import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside
      class="fixed left-0 top-0 z-40 h-full w-64 bg-slate-100 dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 transition-transform duration-300 ease-out md:translate-x-0"
      [class.-translate-x-full]="!expanded()"
      [class.translate-x-0]="expanded()"
    >
      <div class="flex flex-col h-full">
        <div class="p-4 border-b border-slate-200 dark:border-slate-700">
          <a routerLink="/dashboard" class="flex items-center gap-2">
            <span class="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-sm">K</span>
            <span class="font-bold text-slate-800 dark:text-slate-100">KRM FixDesk</span>
          </a>
        </div>
        <div class="px-4 py-3 border-b border-slate-200 dark:border-slate-700">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 text-sm font-bold grid place-items-center">
              {{ (auth.user()?.name || 'U').slice(0, 1).toUpperCase() }}
            </div>
            <div>
              <p class="text-sm font-semibold text-slate-800 dark:text-slate-100">Welcome, {{ auth.user()?.name || 'User' }}</p>
              <p class="text-xs text-slate-500 dark:text-slate-400">{{ (auth.user()?.role || 'user') | titlecase }}</p>
            </div>
          </div>
        </div>
        <nav class="flex-1 p-3 space-y-0.5 overflow-y-auto">
          <a routerLink="/dashboard" routerLinkActive="bg-indigo-600 text-white shadow-md" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700/80" (click)="close.emit()">
            <span class="w-6 text-center text-base">◉</span> Dashboard
          </a>
          <a routerLink="/customers" routerLinkActive="bg-indigo-600 text-white shadow-md" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700/80" (click)="close.emit()">
            <span class="w-6 text-center text-base">◎</span> Customers
          </a>
          <a routerLink="/services" routerLinkActive="bg-indigo-600 text-white shadow-md" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700/80" (click)="close.emit()">
            <span class="w-6 text-center text-base">⚙</span> Services
          </a>
          <a routerLink="/devices" routerLinkActive="bg-indigo-600 text-white shadow-md" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700/80" (click)="close.emit()">
            <span class="w-6 text-center text-base">▣</span> Devices
          </a>
          <a routerLink="/technicians" routerLinkActive="bg-indigo-600 text-white shadow-md" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700/80" (click)="close.emit()">
            <span class="w-6 text-center text-base">☰</span> Technicians
          </a>
          <a routerLink="/spare-parts" routerLinkActive="bg-indigo-600 text-white shadow-md" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700/80" (click)="close.emit()">
            <span class="w-6 text-center text-base">▤</span> Spare Parts
          </a>
          <a routerLink="/billing" routerLinkActive="bg-indigo-600 text-white shadow-md" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700/80" (click)="close.emit()">
            <span class="w-6 text-center text-base">₣</span> Invoices
          </a>
          <a routerLink="/reminders" routerLinkActive="bg-indigo-600 text-white shadow-md" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700/80" (click)="close.emit()">
            <span class="w-6 text-center text-base">◐</span> Reminders
          </a>
          <a routerLink="/reports" routerLinkActive="bg-indigo-600 text-white shadow-md" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700/80" (click)="close.emit()">
            <span class="w-6 text-center text-base">▥</span> Reports
          </a>
        </nav>
        <div class="p-3 border-t border-slate-200 dark:border-slate-700 md:hidden">
          <button type="button" class="w-full p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300" (click)="close.emit()">Close menu</button>
        </div>
      </div>
    </aside>
    @if (expanded()) {
      <div class="fixed inset-0 z-30 bg-black/30 md:hidden" (click)="close.emit()"></div>
    }
  `,
})
export class SidebarComponent {
  expanded = input<boolean>(true);
  close = output<void>();

  constructor(public auth: AuthService) {}
}
