import { Component, inject } from '@angular/core';
import { ModalService } from '../../services/modal_service/modal-service';

@Component({
  selector: 'app-modal-shell',
  imports: [],
  templateUrl: './modal-shell.html',
  styleUrl: './modal-shell.css',
})
export class ModalShell {
  protected readonly modals = inject(ModalService);
}
