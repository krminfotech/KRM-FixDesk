import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mb-5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p class="text-xs font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">{{ breadcrumb }}</p>
          <h1 class="text-xl md:text-2xl font-semibold text-slate-900 dark:text-slate-100">{{ title }}</h1>
        </div>
        <div class="flex items-center gap-2">
          <ng-content select="[header-actions]"></ng-content>
        </div>
      </div>
    </div>
  `,
})
export class PageHeaderComponent {
  @Input() title = '';
  @Input() breadcrumb = 'Dashboard';
}
