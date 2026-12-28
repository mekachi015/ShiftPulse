import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AssistCategory, DeskRole } from '../../models/enums';
import { KudosDraft } from '../../models/kudos.model';
import { KudosService } from '../../services/kudo_service/kudos-service';
import { ModalService } from '../../services/modal_service/modal-service';

@Component({
  selector: 'app-kuduos-form-modal',
  imports: [FormsModule],
  templateUrl: './kuduos-form-modal.html',
  styleUrl: './kuduos-form-modal.css',
})
export class KuduosFormModal {
  protected readonly modals = inject(ModalService);
  protected readonly kudos = inject(KudosService);
  protected readonly roles = Object.values(DeskRole);
  protected readonly categories = Object.values(AssistCategory);
  protected readonly ratings = [1, 2, 3, 4, 5];

  protected draft: KudosDraft = {
    recipient: '',
    recipientRole: DeskRole.Proactive,
    category: AssistCategory.IncidentBackup,
    rating: 5,
    message: '',
  };

  protected submit(): void {
    if (!this.draft.recipient.trim() || !this.draft.message.trim()) return;
    this.kudos.give({ ...this.draft, recipient: this.draft.recipient.trim(), message: this.draft.message.trim() });
    this.modals.close();
  }

  protected setRating(rating: number): void {
    this.draft = { ...this.draft, rating };
  }
}
