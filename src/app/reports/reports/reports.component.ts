import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent],
  template: `
    <div class="space-y-5">
      <app-page-header title="Reports" breadcrumb="Dashboard / Reports">
        <button header-actions class="btn-secondary">Export CSV</button>
      </app-page-header>
      <div class="surface-card p-6">
        <h2 class="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">Enterprise Reports Center</h2>
        <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
          <li>• Service report with date range filters</li>
          <li>• Technician productivity report</li>
          <li>• Revenue analytics and collection report</li>
          <li>• Spare parts usage & stock movement</li>
        </ul>
        <p class="mt-4 text-xs text-gray-500 dark:text-gray-500">Export, advanced filters and scheduled reports can be added next.</p>
      </div>
    </div>
  `,
})
export class ReportsComponent {
  pageTitle = 'Reports';
}
