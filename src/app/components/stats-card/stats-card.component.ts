import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stats-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (gradient) {
      <div class="stat-card-gradient">
        <div class="flex items-start justify-between">
          <div>
            <p class="text-white/90 text-xs font-medium uppercase tracking-wide">{{ label }}</p>
            <p class="text-2xl md:text-3xl font-bold text-white mt-1">{{ value }}</p>
            @if (trend !== undefined && trend !== null) {
              <p class="text-xs mt-2" [class.text-emerald-200]="trendUp" [class.text-rose-200]="!trendUp">
                {{ trend }} {{ trendUp ? '↑' : '↓' }}
              </p>
            }
          </div>
          <div class="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center text-white text-lg font-bold">
            {{ icon }}
          </div>
        </div>
      </div>
    } @else {
      <div class="surface-card p-4 relative overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
        <div class="absolute inset-x-0 top-0 h-1 rounded-t-xl bg-gradient-to-r" [class]="accentClass"></div>
        <div class="flex items-start justify-between">
          <div>
            <p class="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{{ label }}</p>
            <p class="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">{{ value }}</p>
          </div>
          <div class="w-10 h-10 rounded-xl grid place-items-center bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-sm font-semibold">
            {{ icon }}
          </div>
        </div>
      </div>
    }
  `,
})
export class StatsCardComponent {
  @Input() label = '';
  @Input() value = '';
  @Input() icon = '•';
  @Input() accentClass = 'from-indigo-600 to-violet-500';
  @Input() gradient = true;
  @Input() trend: string | null = null;
  @Input() trendUp = true;
}
