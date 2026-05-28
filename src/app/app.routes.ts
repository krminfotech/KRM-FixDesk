import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';
import { loginGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./auth/login/login.component').then((m) => m.LoginComponent), canActivate: [loginGuard] },
  {
    path: '',
    loadComponent: () => import('./layouts/dashboard-layout/dashboard-layout.component').then((m) => m.DashboardLayoutComponent),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./dashboard/dashboard.component').then((m) => m.DashboardComponent) },
      { path: 'customers', loadComponent: () => import('./customers/customers-list/customers-list.component').then((m) => m.CustomersListComponent) },
      { path: 'devices', loadComponent: () => import('./devices/devices-list/devices-list.component').then((m) => m.DevicesListComponent) },
      { path: 'services', loadComponent: () => import('./services/services-list/services-list.component').then((m) => m.ServicesListComponent) },
      { path: 'technicians', loadComponent: () => import('./technicians/technicians-list/technicians-list.component').then((m) => m.TechniciansListComponent) },
      { path: 'spare-parts', loadComponent: () => import('./spare-parts/spare-parts-list/spare-parts-list.component').then((m) => m.SparePartsListComponent) },
      { path: 'billing', loadComponent: () => import('./billing/billing-list/billing-list.component').then((m) => m.BillingListComponent) },
      { path: 'reminders', loadComponent: () => import('./reminders/reminders-list/reminders-list.component').then((m) => m.RemindersListComponent) },
      { path: 'reports', loadComponent: () => import('./reports/reports/reports.component').then((m) => m.ReportsComponent) },
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
