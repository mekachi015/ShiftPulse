import { Component, effect, ElementRef, inject, viewChild } from '@angular/core';
import { AlertService } from '../../services/alert-service/alert-service';

@Component({
  selector: 'app-alert-popup',
  imports: [],
  templateUrl: './alert-popup.html',
  styleUrl: './alert-popup.css',
})
export class AlertPopup {
  protected readonly alerts = inject(AlertService);
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const element = this.dialog()?.nativeElement;
      if (element && !element.open) element.showModal();
    });
  }

  protected cancel(event: Event): void {
    event.preventDefault(); // Escape key: let the service close it
    this.alerts.close(false);
  }
}
