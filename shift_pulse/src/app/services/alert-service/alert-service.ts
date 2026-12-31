import { Injectable, signal } from '@angular/core';


export type AlertType = 'success' | 'error' | 'info' | 'warning';

export interface AlertState {
  type: AlertType;
  title: string;
  message: string;
  confirmationText: string;
  cancelText: string;
}

@Injectable({
  providedIn: 'root',
})

export class AlertService {
  private readonly state = signal<AlertState | null>(null);
  readonly current = this.state.asReadonly();

  private resolve?: (confirmed: boolean) => void;

  success(message: string, title = 'Success') {
    return this.open({ type: 'success', title, message, confirmationText: 'OK', cancelText: '' });
  }

  error(message: string, title = 'Something failed') {
    return this.open({ type: 'error', title, message, confirmationText: 'OK', cancelText: '' });
  }

  warning(message: string, title = 'Check this') {
    return this.open({ type: 'warning', title, message, confirmationText: 'OK', cancelText: 'Cancel' });
  }

  info(message: string, title = 'For your information') {
    return this.open({ type: 'info', title, message, confirmationText: 'OK', cancelText: '' });
  }

  confirm(message: string, title = 'Are you sure?', confirmText = 'Confirm') {
    return this.open({ type: 'warning', title, message, confirmationText: confirmText, cancelText: 'Cancel' });
  }

  close(confirmed = false): void {
    this.state.set(null);
    this.resolve?.(confirmed);
    this.resolve = undefined;
  }

  private open(alert: AlertState): Promise<boolean> {
    this.resolve?.(false); // a newer alert replaces the old one
    this.state.set(alert);
    return new Promise((resolve) => (this.resolve = resolve));
  }


}
