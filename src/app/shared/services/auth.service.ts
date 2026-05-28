import { Injectable, signal, computed, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User, LoginResponse } from '../models/api-response.model';

const TOKEN_KEY = 'krm_token';
const USER_KEY = 'krm_user';
const THEME_KEY = 'krm_theme';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private platformId = inject(PLATFORM_ID);
  private http = inject(HttpClient);
  private router = inject(Router);
  private userSignal = signal<User | null>(null);
  user = computed(() => this.userSignal());

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.userSignal.set(this.loadUser());
      this.applyTheme(this.getStoredTheme());
    }
  }

  private loadUser(): User | null {
    try {
      if (typeof localStorage === 'undefined') return null;
      const u = localStorage.getItem(USER_KEY);
      return u ? JSON.parse(u) : null;
    } catch {
      return null;
    }
  }

  getToken(): string | null {
    if (typeof localStorage === 'undefined') return null;
    return localStorage.getItem(TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken() && !!this.userSignal();
  }

  login(email: string, password: string): Observable<{ status: boolean; message: string; data?: LoginResponse }> {
    return this.http
      .post<{ status: boolean; message: string; data?: LoginResponse }>(environment.apiUrl + '/auth/login.php', {
        email,
        password,
      })
      .pipe(
        tap((res) => {
          if (res.status && res.data) {
            if (typeof localStorage !== 'undefined') {
              localStorage.setItem(TOKEN_KEY, res.data!.token);
              localStorage.setItem(USER_KEY, JSON.stringify(res.data!.user));
            }
            this.userSignal.set(res.data!.user);
          }
        })
      );
  }

  logout(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    }
    this.userSignal.set(null);
    this.router.navigate(['/login']);
  }

  getStoredTheme(): 'light' | 'dark' {
    if (typeof localStorage === 'undefined') return 'light';
    const t = localStorage.getItem(THEME_KEY);
    return (t === 'dark' || t === 'light') ? t : 'light';
  }

  setTheme(theme: 'light' | 'dark'): void {
    if (typeof localStorage !== 'undefined') localStorage.setItem(THEME_KEY, theme);
    this.applyTheme(theme);
  }

  toggleTheme(): void {
    if (typeof document === 'undefined') return;
    const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    this.setTheme(next);
  }

  private applyTheme(theme: 'light' | 'dark'): void {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
  }
}
