import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../shared/services/api.service';
import { DashboardStats } from '../shared/models/api-response.model';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  constructor(private api: ApiService) {}

  getStats(): Observable<{ status: boolean; message: string; data?: DashboardStats }> {
    return this.api.get<DashboardStats>('/dashboard/stats.php');
  }
}
