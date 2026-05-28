import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../shared/services/api.service';
import { ToastService } from '../../shared/services/toast.service';
import { LoadingComponent } from '../../shared/components/loading/loading.component';
import { ServiceReminder } from '../../shared/models/api-response.model';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { PremiumTableComponent } from '../../components/premium-table/premium-table.component';

@Component({
  selector: 'app-reminders-list',
  standalone: true,
  imports: [CommonModule, LoadingComponent, PageHeaderComponent, PremiumTableComponent],
  template: `
    <app-loading [visible]="loading()" />
    <div class="space-y-5">
      <app-page-header title="Service Reminders" breadcrumb="Dashboard / Reminders"></app-page-header>
      <div class="md:hidden space-y-3">
        @for (r of reminders(); track r.id) {
          <div class="surface-card p-4">
            <p class="font-medium text-gray-900 dark:text-gray-100">{{ r.customer_name }}</p>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ r.reminder_date }} · {{ r.reminder_type || 'Reminder' }}</p>
            @if (r.device_name) {
              <p class="text-xs text-gray-400 dark:text-gray-500">{{ r.device_name }}</p>
            }
          </div>
        }
      </div>
      <div class="hidden md:block">
        <app-premium-table title="Upcoming Reminders" subtitle="AMC and periodic services" [footerText]="'Total ' + reminders().length + ' reminders'">
        <table class="premium-table">
          <thead>
            <tr>
              <th class="text-left p-3">Customer</th>
              <th class="text-left p-3">Date</th>
              <th class="text-left p-3">Type</th>
              <th class="text-left p-3">Device</th>
            </tr>
          </thead>
          <tbody>
            @for (r of reminders(); track r.id) {
              <tr>
                <td class="p-3">{{ r.customer_name }}</td>
                <td class="p-3">{{ r.reminder_date }}</td>
                <td class="p-3">{{ r.reminder_type || '-' }}</td>
                <td class="p-3">{{ r.device_name || '-' }}</td>
              </tr>
            }
          </tbody>
        </table>
        </app-premium-table>
      </div>
    </div>
  `,
})
export class RemindersListComponent implements OnInit {
  pageTitle = 'Reminders';
  loading = signal(false);
  reminders = signal<ServiceReminder[]>([]);

  constructor(private api: ApiService, private toast: ToastService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.api.get<ServiceReminder[]>('/reminders/list.php').subscribe({
      next: (res) => {
        this.loading.set(false);
        this.reminders.set(res.data ?? []);
      },
      error: () => {
        this.loading.set(false);
        this.toast.error('Failed to load reminders');
      },
    });
  }
}
