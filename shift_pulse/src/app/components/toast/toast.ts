import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { ToastService } from '../../services/toast_service/toast-service';

@Component({
  selector: 'app-toast',
  imports: [],
  templateUrl: './toast.html',
  styleUrl: './toast.css',
})
export class Toast {
  protected readonly toast = inject(ToastService);
}
