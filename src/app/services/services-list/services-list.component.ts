import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../shared/services/api.service';
import { ToastService } from '../../shared/services/toast.service';
import { LoadingComponent } from '../../shared/components/loading/loading.component';
import { ServiceRequest } from '../../shared/models/api-response.model';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { PremiumTableComponent } from '../../components/premium-table/premium-table.component';

@Component({
  selector: 'app-services-list',
  standalone: true,
  imports: [CommonModule, LoadingComponent, PageHeaderComponent, PremiumTableComponent],
  template: `
    <app-loading [visible]="loading()" />
    <div class="space-y-5">
      <app-page-header title="Services" breadcrumb="Dashboard / Services">
        <button header-actions class="btn-primary">+ New Job</button>
      </app-page-header>

      <div class="md:hidden space-y-3">
        @for (s of services(); track s.id) {
          <div class="surface-card p-4">
            <p class="font-medium text-gray-900 dark:text-gray-100">{{ s.customer_name }}</p>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ s.service_type || 'Service' }} · {{ s.status }}</p>
            <span class="inline-block mt-2 px-2.5 py-1 rounded-full text-xs" [class]="statusClass(s.status)">{{ s.status }}</span>
          </div>
        }
      </div>

      <div class="hidden md:block">
        <app-premium-table title="Service Pipeline" subtitle="Track assignment and progress" [footerText]="'Total ' + services().length + ' services'">
          <table class="premium-table">
            <thead>
            <tr>
              <th class="text-left p-3">Customer</th>
              <th class="text-left p-3">Type</th>
              <th class="text-left p-3">Date</th>
              <th class="text-left p-3">Technician</th>
              <th class="text-left p-3">Status</th>
            </tr>
            </thead>
          <tbody>
            @for (s of services(); track s.id) {
              <tr>
                <td class="p-3">{{ s.customer_name }}</td>
                <td class="p-3">{{ s.service_type || '-' }}</td>
                <td class="p-3">{{ s.service_date }}</td>
                <td class="p-3">{{ s.technician_name || '-' }}</td>
                <td class="p-3"><span class="px-2.5 py-1 rounded-full text-xs" [class]="statusClass(s.status)">{{ s.status }}</span></td>
              </tr>
            }
          </tbody>
          </table>
        </app-premium-table>
      </div>
    </div>
  `,
})
export class ServicesListComponent implements OnInit {
  pageTitle = 'Services';
  loading = signal(false);
  services = signal<ServiceRequest[]>([]);

  constructor(private api: ApiService, private toast: ToastService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.api.get<ServiceRequest[]>('/services/list.php').subscribe({
      next: (res) => {
        this.loading.set(false);
        this.services.set(res.data ?? []);
      },
      error: () => {
        this.loading.set(false);
        this.toast.error('Failed to load services');
      },
    });
  }

  statusClass(s: string): string {
    const m: Record<string, string> = {
      pending: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
      assigned: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
      in_progress: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
      completed: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300',
      cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
    };
    return m[s] ?? 'bg-gray-100 dark:bg-gray-700';
  }
}
