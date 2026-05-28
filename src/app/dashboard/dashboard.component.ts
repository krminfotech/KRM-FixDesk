import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from './dashboard.service';
import { DashboardStats } from '../shared/models/api-response.model';
import { LoadingComponent } from '../shared/components/loading/loading.component';
import { PageHeaderComponent } from '../components/page-header/page-header.component';
import { StatsCardComponent } from '../components/stats-card/stats-card.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, LoadingComponent, PageHeaderComponent, StatsCardComponent],
  template: `
    <app-loading [visible]="loading()" [message]="'Loading dashboard...'" />
    @if (!loading() && stats()) {
      <div class="space-y-6">
        <app-page-header title="Dashboard" breadcrumb="Home / Dashboard">
          <button header-actions class="btn-outline">This Month</button>
          <button header-actions class="btn-primary">New Service</button>
        </app-page-header>

        <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          <app-stats-card label="Total Customers" icon="👥" [value]="'' + stats()!.total_customers" [gradient]="true"></app-stats-card>
          <app-stats-card label="Today's Services" icon="🛠" [value]="'' + stats()!.today_services" [gradient]="true"></app-stats-card>
          <app-stats-card label="Pending Jobs" icon="⏳" [value]="'' + stats()!.pending_services" [gradient]="true"></app-stats-card>
          <app-stats-card label="Completed" icon="✓" [value]="'' + stats()!.completed_services" [gradient]="true"></app-stats-card>
          <app-stats-card label="Revenue" icon="₹" [value]="'₹' + (stats()!.monthly_revenue | number:'1.0-0')" [gradient]="true"></app-stats-card>
          <app-stats-card label="Reminders" icon="🔔" [value]="'' + stats()!.upcoming_reminders" [gradient]="true"></app-stats-card>
        </div>

        <div class="grid lg:grid-cols-2 gap-6">
          <div class="surface-card-lg p-5">
            <h3 class="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">Monthly Service Count</h3>
            <div class="h-56 flex items-end gap-2">
              @for (m of stats()!.monthly_service_count; track m.month) {
                <div class="flex-1 flex flex-col items-center gap-2 h-full">
                  <div class="w-full flex-1 min-h-0 flex flex-col justify-end">
                    <div
                      class="w-full rounded-t-md bg-gradient-to-t from-indigo-600 to-violet-500 min-h-[4px]"
                      [style.height]="(maxCount() ? (m.count / maxCount()) * 100 : 0) + '%'"
                    ></div>
                  </div>
                  <span class="text-[11px] text-slate-500 dark:text-slate-400">{{ m.month | slice:-2 }}</span>
                </div>
              }
            </div>
          </div>

          <div class="surface-card-lg p-5">
            <h3 class="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">Revenue Trend (6 Months)</h3>
            <div class="h-56 flex items-end gap-2">
              @for (m of stats()!.monthly_revenue_chart; track m.month) {
                <div class="flex-1 flex flex-col items-center gap-2 h-full">
                  <div class="w-full flex-1 min-h-0 flex flex-col justify-end">
                    <div
                      class="w-full rounded-t-md bg-gradient-to-t from-emerald-600 to-teal-500 min-h-[4px]"
                      [style.height]="(maxRevenue() ? (m.revenue / maxRevenue()) * 100 : 0) + '%'"
                    ></div>
                  </div>
                  <span class="text-[11px] text-slate-500 dark:text-slate-400">{{ m.month | slice:-2 }}</span>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class DashboardComponent implements OnInit {
  pageTitle = 'Dashboard';
  loading = signal(true);
  stats = signal<DashboardStats | null>(null);

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.dashboardService.getStats().subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.status && res.data) {
          this.stats.set(res.data);
        }
      },
      error: () => this.loading.set(false),
    });
  }

  maxCount(): number {
    const s = this.stats();
    if (!s?.monthly_service_count?.length) return 1;
    return Math.max(...s.monthly_service_count.map((m) => m.count), 1);
  }

  maxRevenue(): number {
    const s = this.stats();
    if (!s?.monthly_revenue_chart?.length) return 1;
    return Math.max(...s.monthly_revenue_chart.map((m) => m.revenue), 1);
  }
}
