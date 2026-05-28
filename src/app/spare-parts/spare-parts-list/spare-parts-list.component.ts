import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../shared/services/api.service';
import { ToastService } from '../../shared/services/toast.service';
import { LoadingComponent } from '../../shared/components/loading/loading.component';
import { SparePart } from '../../shared/models/api-response.model';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { PremiumTableComponent } from '../../components/premium-table/premium-table.component';

@Component({
  selector: 'app-spare-parts-list',
  standalone: true,
  imports: [CommonModule, LoadingComponent, PageHeaderComponent, PremiumTableComponent],
  template: `
    <app-loading [visible]="loading()" />
    <div class="space-y-5">
      <app-page-header title="Spare Parts" breadcrumb="Dashboard / Inventory"></app-page-header>
      <div class="md:hidden space-y-3">
        @for (p of parts(); track p.id) {
          <div class="surface-card p-4">
            <p class="font-medium text-gray-900 dark:text-gray-100">{{ p.part_name }}</p>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ p.brand }} · Stock: {{ p.stock_qty }}</p>
            <p class="text-indigo-600 dark:text-indigo-400 font-medium">₹{{ p.price }}</p>
          </div>
        }
      </div>
      <div class="hidden md:block">
        <app-premium-table title="Parts Catalog" subtitle="Stock and pricing overview" [footerText]="'Total ' + parts().length + ' parts'">
        <table class="premium-table">
          <thead>
            <tr>
              <th class="text-left p-3">Part Name</th>
              <th class="text-left p-3">Brand</th>
              <th class="text-left p-3">Price</th>
              <th class="text-left p-3">Stock</th>
            </tr>
          </thead>
          <tbody>
            @for (p of parts(); track p.id) {
              <tr>
                <td class="p-3">{{ p.part_name }}</td>
                <td class="p-3">{{ p.brand || '-' }}</td>
                <td class="p-3">₹{{ p.price }}</td>
                <td class="p-3">{{ p.stock_qty }}</td>
              </tr>
            }
          </tbody>
        </table>
        </app-premium-table>
      </div>
    </div>
  `,
})
export class SparePartsListComponent implements OnInit {
  pageTitle = 'Spare Parts';
  loading = signal(false);
  parts = signal<SparePart[]>([]);

  constructor(private api: ApiService, private toast: ToastService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.api.get<SparePart[]>('/spareparts/list.php').subscribe({
      next: (res) => {
        this.loading.set(false);
        this.parts.set(res.data ?? []);
      },
      error: () => {
        this.loading.set(false);
        this.toast.error('Failed to load spare parts');
      },
    });
  }
}
