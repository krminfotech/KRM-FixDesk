import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../shared/services/api.service';
import { ToastService } from '../../shared/services/toast.service';
import { LoadingComponent } from '../../shared/components/loading/loading.component';
import { Device } from '../../shared/models/api-response.model';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { PremiumTableComponent } from '../../components/premium-table/premium-table.component';

@Component({
  selector: 'app-devices-list',
  standalone: true,
  imports: [CommonModule, LoadingComponent, PageHeaderComponent, PremiumTableComponent],
  template: `
    <app-loading [visible]="loading()" />
    <div class="space-y-5">
      <app-page-header title="Orders / Devices" breadcrumb="Dashboard / Orders"></app-page-header>
      <div class="md:hidden space-y-3">
        @for (d of devices(); track d.id) {
          <div class="surface-card p-4">
            <p class="font-medium text-gray-900 dark:text-gray-100">{{ d.device_name }}</p>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ d.brand }} {{ d.model }}</p>
            <p class="text-xs text-gray-400 dark:text-gray-500">Customer: {{ d.customer_name }}</p>
          </div>
        }
      </div>
      <div class="hidden md:block">
        <app-premium-table title="Installed Products" subtitle="All customer devices" [footerText]="'Total ' + devices().length + ' devices'">
        <table class="premium-table">
          <thead>
            <tr>
              <th class="text-left p-3">Device</th>
              <th class="text-left p-3">Brand / Model</th>
              <th class="text-left p-3">Customer</th>
              <th class="text-left p-3">Serial</th>
            </tr>
          </thead>
          <tbody>
            @for (d of devices(); track d.id) {
              <tr>
                <td class="p-3">{{ d.device_name }}</td>
                <td class="p-3">{{ d.brand }} {{ d.model }}</td>
                <td class="p-3">{{ d.customer_name }}</td>
                <td class="p-3">{{ d.serial_number || '-' }}</td>
              </tr>
            }
          </tbody>
        </table>
        </app-premium-table>
      </div>
    </div>
  `,
})
export class DevicesListComponent implements OnInit {
  pageTitle = 'Devices';
  loading = signal(false);
  devices = signal<Device[]>([]);

  constructor(private api: ApiService, private toast: ToastService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.api.get<Device[]>('/devices/list.php').subscribe({
      next: (res) => {
        this.loading.set(false);
        this.devices.set(res.data ?? []);
      },
      error: () => {
        this.loading.set(false);
        this.toast.error('Failed to load devices');
      },
    });
  }
}
