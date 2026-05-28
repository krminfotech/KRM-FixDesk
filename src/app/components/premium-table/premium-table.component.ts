import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-premium-table',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="surface-card overflow-hidden">
      <div class="px-4 py-3 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3">
        <div>
          <h3 class="text-sm font-semibold text-slate-900 dark:text-slate-100">{{ title }}</h3>
          @if (subtitle) {
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{{ subtitle }}</p>
          }
        </div>
        <ng-content select="[table-actions]"></ng-content>
      </div>
      <div class="overflow-auto">
        <ng-content></ng-content>
      </div>
      <div class="px-4 py-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>{{ footerText }}</span>
        <div class="flex items-center gap-1">
          <button class="px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800">Prev</button>
          <button class="px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800">Next</button>
        </div>
      </div>
    </div>
  `,
})
export class PremiumTableComponent {
  @Input() title = 'Data';
  @Input() subtitle = '';
  @Input() footerText = 'Showing latest records';
}
