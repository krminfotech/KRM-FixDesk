import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../shared/services/theme.service';
import { AuthService } from '../../shared/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="sticky top-0 z-20 h-14 md:h-16 px-4 md:px-6 flex items-center justify-between gap-4 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shadow-sm">
      <div class="flex items-center gap-3 min-w-0 flex-1">
        <button type="button" class="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 md:hidden" (click)="menuToggle.emit()">
          <span class="text-lg">☰</span>
        </button>
        <div class="hidden sm:block flex-1 max-w-xs">
          <div class="relative">
            <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">⌕</span>
            <input type="text" placeholder="Search..." class="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm placeholder-slate-400 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition" />
          </div>
        </div>
      </div>
      <h1 class="text-base font-semibold text-slate-800 dark:text-slate-100 truncate sm:hidden ml-1">{{ title() }}</h1>
      <div class="flex items-center gap-2">
        <button class="btn-primary text-sm py-2 px-4 hidden sm:inline-flex">+ Create new</button>
        <button class="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 grid place-items-center relative">
          <span class="text-slate-600 dark:text-slate-300">🔔</span>
          <span class="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 text-[10px] text-white font-bold grid place-items-center">3</span>
        </button>
        <button
          type="button"
          class="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 grid place-items-center text-slate-600 dark:text-slate-300"
          (click)="themeService.toggle()"
        >
          @if (themeService.isDark()) { <span>☀️</span> } @else { <span>🌙</span> }
        </button>
        <div class="hidden sm:flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-600">
          <div class="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 text-sm font-bold grid place-items-center">
            {{ (auth.user()?.name || 'U').slice(0, 1).toUpperCase() }}
          </div>
          <div class="hidden md:block">
            <p class="text-sm font-medium text-slate-800 dark:text-slate-100 leading-tight">{{ auth.user()?.name || 'User' }}</p>
            <p class="text-xs text-slate-500 dark:text-slate-400">{{ (auth.user()?.role || 'user') | titlecase }}</p>
          </div>
        </div>
        <button type="button" class="text-sm text-indigo-600 dark:text-indigo-400 hover:underline font-medium ml-1" (click)="auth.logout()">Logout</button>
      </div>
    </header>
  `,
})
export class NavbarComponent {
  title = input<string>('Dashboard');
  menuToggle = output<void>();

  constructor(public themeService: ThemeService, public auth: AuthService) {}
}
