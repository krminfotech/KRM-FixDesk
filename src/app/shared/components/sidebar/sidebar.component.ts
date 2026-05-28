import { Component, output, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside
      class="fixed left-0 top-0 z-40 h-full w-72 p-3 transition-transform duration-300 ease-out md:translate-x-0"
      [class.-translate-x-full]="!expanded()"
      [class.translate-x-0]="expanded()"
    >
      <div class="surface-glass rounded-2xl h-full overflow-hidden">
        <div class="flex h-16 items-center justify-between px-4 border-b border-slate-200/70 dark:border-slate-700/70">
          <a routerLink="/dashboard" class="font-bold text-lg text-blue-600 dark:text-blue-400">KRM FixDesk</a>
          <button
            type="button"
            class="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
            (click)="close.emit()"
            aria-label="Close menu"
          >
            <span class="text-xl">&times;</span>
          </button>
        </div>
        <nav class="p-3 space-y-1 overflow-y-auto h-[calc(100%-4rem)]">
          <a routerLink="/dashboard" routerLinkActive="bg-blue-600 text-white shadow-sm" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700" (click)="close.emit()"><span class="w-6 text-center">D</span> Dashboard</a>
          <a routerLink="/customers" routerLinkActive="bg-blue-600 text-white shadow-sm" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700" (click)="close.emit()"><span class="w-6 text-center">C</span> Customers</a>
          <a routerLink="/devices" routerLinkActive="bg-blue-600 text-white shadow-sm" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700" (click)="close.emit()"><span class="w-6 text-center">DV</span> Devices</a>
          <a routerLink="/services" routerLinkActive="bg-blue-600 text-white shadow-sm" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700" (click)="close.emit()"><span class="w-6 text-center">S</span> Services</a>
          <a routerLink="/technicians" routerLinkActive="bg-blue-600 text-white shadow-sm" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700" (click)="close.emit()"><span class="w-6 text-center">T</span> Technicians</a>
          <a routerLink="/spare-parts" routerLinkActive="bg-blue-600 text-white shadow-sm" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700" (click)="close.emit()"><span class="w-6 text-center">SP</span> Spare Parts</a>
          <a routerLink="/billing" routerLinkActive="bg-blue-600 text-white shadow-sm" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700" (click)="close.emit()"><span class="w-6 text-center">B</span> Billing</a>
          <a routerLink="/reminders" routerLinkActive="bg-blue-600 text-white shadow-sm" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700" (click)="close.emit()"><span class="w-6 text-center">R</span> Reminders</a>
          <a routerLink="/reports" routerLinkActive="bg-blue-600 text-white shadow-sm" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700" (click)="close.emit()"><span class="w-6 text-center">RP</span> Reports</a>
        </nav>
      </div>
    </aside>
    @if (expanded()) {
      <div class="fixed inset-0 z-30 bg-black/40 md:hidden" (click)="close.emit()"></div>
    }
  `,
})
export class SidebarComponent {
  expanded = input<boolean>(true);
  close = output<void>();
}
