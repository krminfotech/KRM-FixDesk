import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  constructor(private auth: AuthService) {}

  toggle(): void {
    this.auth.toggleTheme();
  }

  isDark(): boolean {
    return document.documentElement.classList.contains('dark');
  }
}
