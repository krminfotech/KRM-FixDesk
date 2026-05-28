import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';
import { ToastService } from '../../shared/services/toast.service';
import { FormFieldComponent } from '../../components/form-field/form-field.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormFieldComponent],
  template: `
    <div class="min-h-screen grid place-items-center p-4 bg-slate-50 dark:bg-slate-900">

      <div class="w-full max-w-md relative z-10">
        <div class="text-center mb-7">
          <h1 class="text-3xl font-bold text-slate-900 dark:text-slate-100">KRM FixDesk</h1>
          <p class="text-sm text-slate-500 dark:text-slate-400 mt-2">Smart Service & Repair Management</p>
        </div>

        <form
          class="surface-card rounded-2xl p-6 md:p-7 shadow-lg"
          [formGroup]="form"
          (ngSubmit)="onSubmit()"
        >
          <div class="space-y-4">
            <app-form-field
              label="Email"
              [error]="form.get('email')?.invalid && form.get('email')?.touched ? 'Valid email required' : ''"
            >
              <input
                id="email"
                type="email"
                formControlName="email"
                class="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                placeholder="admin@krmfixdesk.com"
                autocomplete="email"
              />
            </app-form-field>

            <app-form-field
              label="Password"
              [error]="form.get('password')?.invalid && form.get('password')?.touched ? 'Password required' : ''"
            >
              <input
                id="password"
                type="password"
                formControlName="password"
                class="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                placeholder="••••••••"
                autocomplete="current-password"
              />
            </app-form-field>

            <button
              type="submit"
              class="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-md disabled:opacity-60 disabled:cursor-not-allowed transition dark:bg-indigo-500 dark:hover:bg-indigo-600"
              [disabled]="form.invalid || loading"
            >
              @if (loading) {
                <span class="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              } @else {
                Sign in to Dashboard
              }
            </button>
          </div>
        </form>

        <p class="text-center text-xs text-slate-500 dark:text-slate-400 mt-4">
          Default: admin&#64;krmfixdesk.com / password
        </p>
      </div>
    </div>
  `,
})
export class LoginComponent {
  loading = false;

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private toast: ToastService,
    private router: Router
  ) {}

  onSubmit(): void {
    if (this.form.invalid || this.loading) return;
    this.loading = true;
    this.auth
      .login(this.form.value.email!, this.form.value.password!)
      .subscribe({
        next: (res) => {
          this.loading = false;
          if (res.status) {
            this.toast.success('Welcome back!');
            this.router.navigate(['/dashboard']);
          } else {
            this.toast.error(res.message || 'Login failed');
          }
        },
        error: () => {
          this.loading = false;
          this.toast.error('Connection error. Check API URL.');
        },
      });
  }
}
