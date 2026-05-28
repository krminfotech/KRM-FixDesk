import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-1.5">
      <label class="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{{ label }}</label>
      <ng-content></ng-content>
      @if (error) {
        <p class="text-xs text-red-500">{{ error }}</p>
      }
    </div>
  `,
})
export class FormFieldComponent {
  @Input() label = '';
  @Input() error = '';
}
