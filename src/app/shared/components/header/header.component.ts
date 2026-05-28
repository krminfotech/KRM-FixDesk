import { Component, output, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="sticky top-0 z-20 h-16 px-4 md:px-6 flex items-center justify-between gap-4 surface-glass border-b">
      <button
        type="button"
        class="p-2 rounded-xl hover:bg-gray-100/70 dark:hover:bg-slate-700/70 md:hidden"
        (click)="menuToggle.emit()"
        aria-label="Menu"
      >
        <span class="text-xl">☰</span>
      </button>
      <div class="min-w-0 flex-1">
        <h1 class="text-base md:text-lg font-semibold text-slate-900 dark:text-slate-100 truncate">{{ title() }}</h1>
        <p class="text-xs text-slate-500 dark:text-slate-400 truncate">Smart Service & Repair Management</p>
      </div>
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
          (click)="themeService.toggle()"
          [attr.aria-label]="themeService.isDark() ? 'Switch to light' : 'Switch to dark'"
        >
          @if (themeService.isDark()) { <span>☀️</span> } @else { <span>🌙</span> }
        </button>
        <div class="hidden sm:flex items-center gap-3 pl-3 border-l border-slate-200 dark:border-slate-700">
          <div class="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-semibold grid place-items-center">
            {{ (auth.user()?.name || 'U').slice(0,1).toUpperCase() }}
          </div>
          <span class="text-sm text-slate-600 dark:text-slate-300">{{ auth.user()?.name }}</span>
          <button type="button" class="text-sm text-blue-600 dark:text-blue-400 hover:underline" (click)="auth.logout()">Logout</button>
        </div>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  title = input<string>('Dashboard');
  menuToggle = output<void>();

  constructor(
    public themeService: ThemeService,
    public auth: AuthService
  ) {}
}
