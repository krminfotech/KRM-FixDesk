import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../shared/services/api.service';
import { ToastService } from '../../shared/services/toast.service';
import { LoadingComponent } from '../../shared/components/loading/loading.component';
import { Technician } from '../../shared/models/api-response.model';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { PremiumTableComponent } from '../../components/premium-table/premium-table.component';

@Component({
  selector: 'app-technicians-list',
  standalone: true,
  imports: [CommonModule, LoadingComponent, PageHeaderComponent, PremiumTableComponent],
  template: `
    <app-loading [visible]="loading()" />
    <div class="space-y-5">
      <app-page-header title="Technicians" breadcrumb="Dashboard / Team"></app-page-header>
      <div class="md:hidden space-y-3">
        @for (t of technicians(); track t.id) {
          <div class="surface-card p-4">
            <p class="font-medium text-gray-900 dark:text-gray-100">{{ t.name }}</p>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ t.mobile }}</p>
            <span class="text-xs px-2 py-1 rounded-full" [class.bg-emerald-100]="t.status==='active'" [class.text-emerald-700]="t.status==='active'" [class.bg-gray-100]="t.status!=='active'" [class.text-gray-600]="t.status!=='active'">{{ t.status }}</span>
          </div>
        }
      </div>
      <div class="hidden md:block">
        <app-premium-table title="Technician Directory" subtitle="Service workforce management" [footerText]="'Total ' + technicians().length + ' technicians'">
        <table class="premium-table">
          <thead>
            <tr>
              <th class="text-left p-3">Name</th>
              <th class="text-left p-3">Mobile</th>
              <th class="text-left p-3">Address</th>
              <th class="text-left p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            @for (t of technicians(); track t.id) {
              <tr>
                <td class="p-3">{{ t.name }}</td>
                <td class="p-3">{{ t.mobile }}</td>
                <td class="p-3 max-w-[200px] truncate">{{ t.address || '-' }}</td>
                <td class="p-3"><span class="text-xs px-2 py-1 rounded-full" [class.bg-emerald-100]="t.status==='active'" [class.text-emerald-700]="t.status==='active'" [class.bg-gray-100]="t.status!=='active'" [class.text-gray-600]="t.status!=='active'">{{ t.status }}</span></td>
              </tr>
            }
          </tbody>
        </table>
        </app-premium-table>
      </div>
    </div>
  `,
})
export class TechniciansListComponent implements OnInit {
  pageTitle = 'Technicians';
  loading = signal(false);
  technicians = signal<Technician[]>([]);

  constructor(private api: ApiService, private toast: ToastService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.api.get<Technician[]>('/technicians/list.php').subscribe({
      next: (res) => {
        this.loading.set(false);
        this.technicians.set(res.data ?? []);
      },
      error: () => {
        this.loading.set(false);
        this.toast.error('Failed to load technicians');
      },
    });
  }
}
