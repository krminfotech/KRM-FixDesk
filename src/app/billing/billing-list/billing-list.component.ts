import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../shared/services/api.service';
import { ToastService } from '../../shared/services/toast.service';
import { LoadingComponent } from '../../shared/components/loading/loading.component';
import { ServiceBill } from '../../shared/models/api-response.model';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { PremiumTableComponent } from '../../components/premium-table/premium-table.component';

@Component({
  selector: 'app-billing-list',
  standalone: true,
  imports: [CommonModule, LoadingComponent, PageHeaderComponent, PremiumTableComponent],
  template: `
    <app-loading [visible]="loading()" />
    <div class="space-y-5">
      <app-page-header title="Invoices" breadcrumb="Dashboard / Billing"></app-page-header>
      <div class="md:hidden space-y-3">
        @for (b of bills(); track b.id) {
          <div class="surface-card p-4">
            <p class="font-medium text-gray-900 dark:text-gray-100">{{ b.bill_number }}</p>
            <p class="text-sm text-gray-500 dark:text-gray-400">₹{{ b.total_amount }} · {{ b.status }}</p>
          </div>
        }
      </div>
      <div class="hidden md:block">
        <app-premium-table title="Invoices" subtitle="Payment and billing records" [footerText]="'Total ' + bills().length + ' invoices'">
        <table class="premium-table">
          <thead>
            <tr>
              <th class="text-left p-3">Bill #</th>
              <th class="text-left p-3">Service Charge</th>
              <th class="text-left p-3">Total</th>
              <th class="text-left p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            @for (b of bills(); track b.id) {
              <tr>
                <td class="p-3">{{ b.bill_number }}</td>
                <td class="p-3">₹{{ b.service_charge }}</td>
                <td class="p-3">₹{{ b.total_amount }}</td>
                <td class="p-3">
                  <span class="px-2.5 py-1 rounded-full text-xs"
                    [class.bg-amber-100]="b.status==='unpaid'"
                    [class.text-amber-700]="b.status==='unpaid'"
                    [class.bg-emerald-100]="b.status==='paid'"
                    [class.text-emerald-700]="b.status==='paid'"
                    [class.bg-red-100]="b.status==='cancelled'"
                    [class.text-red-700]="b.status==='cancelled'">
                    {{ b.status }}
                  </span>
                </td>
              </tr>
            }
          </tbody>
        </table>
        </app-premium-table>
      </div>
    </div>
  `,
})
export class BillingListComponent implements OnInit {
  pageTitle = 'Billing';
  loading = signal(false);
  bills = signal<ServiceBill[]>([]);

  constructor(private api: ApiService, private toast: ToastService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.api.get<ServiceBill[]>('/billing/list.php').subscribe({
      next: (res) => {
        this.loading.set(false);
        this.bills.set(res.data ?? []);
      },
      error: () => {
        this.loading.set(false);
        this.toast.error('Failed to load bills');
      },
    });
  }
}
