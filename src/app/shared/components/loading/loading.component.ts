import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (visible) {
      <div class="flex items-center justify-center p-8" [class.min-h-screen]="fullScreen">
        <div class="flex flex-col items-center gap-3">
          <div class="w-10 h-10 border-4 border-indigo-200 dark:border-indigo-900 border-t-indigo-600 rounded-full animate-spin"></div>
          @if (message) {
            <p class="text-sm text-gray-600 dark:text-gray-400">{{ message }}</p>
          }
        </div>
      </div>
    }
  `,
})
export class LoadingComponent {
  @Input() visible = false;
  @Input() message = '';
  @Input() fullScreen = false;
}
