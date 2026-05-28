import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService, ToastType } from '../../services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm z-[9999] space-y-2 safe-bottom">
      @for (t of toastService.items(); track t.id) {
        <div
          role="alert"
          class="rounded-xl shadow-lg px-4 py-3 flex items-center justify-between gap-3"
          [class]="bgClass(t.type)"
        >
          <span class="text-sm font-medium">{{ t.message }}</span>
          <button
            type="button"
            class="shrink-0 p-1 rounded-lg hover:opacity-80"
            (click)="toastService.dismiss(t.id)"
            aria-label="Dismiss"
          >
            <span class="text-lg leading-none">&times;</span>
          </button>
        </div>
      }
    </div>
  `,
})
export class ToastComponent {
  constructor(public toastService: ToastService) {}

  bgClass(type: ToastType): string {
    const map: Record<ToastType, string> = {
      success: 'bg-emerald-600 text-white dark:bg-emerald-700',
      error: 'bg-red-600 text-white dark:bg-red-700',
      info: 'bg-blue-600 text-white dark:bg-blue-700',
      warning: 'bg-amber-600 text-white dark:bg-amber-700',
    };
    return map[type] ?? map.info;
  }
}
