import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../shared/services/api.service';
import { ToastService } from '../../shared/services/toast.service';
import { LoadingComponent } from '../../shared/components/loading/loading.component';
import { Customer } from '../../shared/models/api-response.model';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { PremiumTableComponent } from '../../components/premium-table/premium-table.component';

@Component({
  selector: 'app-customers-list',
  standalone: true,
  imports: [CommonModule, FormsModule, LoadingComponent, PageHeaderComponent, PremiumTableComponent],
  template: `
    <app-loading [visible]="loading()" />
    <div class="space-y-5">
      <app-page-header title="Customers" breadcrumb="Dashboard / Customers">
        <button header-actions class="btn-primary">+ Add Customer</button>
      </app-page-header>

      <div class="surface-card p-3 flex flex-col sm:flex-row gap-3 justify-between">
        <input
          type="search"
          class="rounded-xl border border-slate-300 dark:border-slate-600 bg-white/90 dark:bg-slate-800 px-4 py-2.5 flex-1 max-w-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Search customers..."
          [(ngModel)]="search"
          (input)="load()"
        />
        <div class="flex items-center gap-2">
          <button class="btn-outline">All</button>
          <button class="btn-secondary">Export</button>
        </div>
      </div>

      <div class="md:hidden space-y-3">
        @for (c of customers(); track c.id) {
          <div class="surface-card p-4">
            <p class="font-medium text-gray-900 dark:text-gray-100">{{ c.name }}</p>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ c.mobile }}</p>
            @if (c.whatsapp) {
              <a [href]="whatsappLink(c.whatsapp)" target="_blank" class="text-sm text-green-600 mt-1 inline-block">WhatsApp</a>
            }
          </div>
        }
      </div>

      <div class="hidden md:block">
        <app-premium-table title="Customer Directory" subtitle="Manage customer records and contacts" [footerText]="'Total ' + customers().length + ' customers'">
          <table class="premium-table">
            <thead>
              <tr>
                <th class="text-left p-3">Name</th>
                <th class="text-left p-3">Mobile</th>
                <th class="text-left p-3">Email</th>
                <th class="text-left p-3">Address</th>
                <th class="text-left p-3">Status</th>
              </tr>
            </thead>
          <tbody>
            @for (c of customers(); track c.id) {
              <tr>
                <td class="p-3">{{ c.name }}</td>
                <td class="p-3">{{ c.mobile }}</td>
                <td class="p-3">{{ c.email || '-' }}</td>
                <td class="p-3 max-w-[200px] truncate">{{ c.address || '-' }}</td>
                <td class="p-3"><span class="px-2 py-1 rounded-full text-xs bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">Active</span></td>
              </tr>
            }
          </tbody>
          </table>
        </app-premium-table>
      </div>
    </div>
  `,
})
export class CustomersListComponent implements OnInit {
  pageTitle = 'Customers';
  loading = signal(false);
  customers = signal<Customer[]>([]);
  search = '';

  constructor(private api: ApiService, private toast: ToastService) {}

  ngOnInit(): void {
    this.load();
  }

  whatsappLink(num: string): string {
    return 'https://wa.me/' + (num || '').replace(/\D/g, '');
  }

  load(): void {
    this.loading.set(true);
    this.api.get<Customer[]>('/customers/list.php', this.search ? { search: this.search } : undefined).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.customers.set(res.data ?? []);
      },
      error: () => {
        this.loading.set(false);
        this.toast.error('Failed to load customers');
      },
    });
  }
}
