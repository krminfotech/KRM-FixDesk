import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: number;
  message: string;
  type: ToastType;
  duration?: number;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private toasts = signal<Toast[]>([]);
  private nextId = 0;
  private defaultDuration = 3000;

  readonly items = this.toasts.asReadonly();

  show(message: string, type: ToastType = 'info', duration?: number): void {
    const id = ++this.nextId;
    const d = duration ?? this.defaultDuration;
    this.toasts.update((list) => [...list, { id, message, type, duration: d }]);
    if (d > 0) {
      setTimeout(() => this.dismiss(id), d);
    }
  }

  success(message: string, duration?: number): void {
    this.show(message, 'success', duration);
  }

  error(message: string, duration?: number): void {
    this.show(message, 'error', duration ?? 5000);
  }

  info(message: string, duration?: number): void {
    this.show(message, 'info', duration);
  }

  warning(message: string, duration?: number): void {
    this.show(message, 'warning', duration);
  }

  dismiss(id: number): void {
    this.toasts.update((list) => list.filter((t) => t.id !== id));
  }
}
