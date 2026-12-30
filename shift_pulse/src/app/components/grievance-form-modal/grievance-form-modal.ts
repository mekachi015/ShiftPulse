import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GrievanceCategory } from '../../models/enums';
import { GrievanceDraft } from '../../models/grievance.model';
import { GrievanceService } from '../../services/grievance_service/grievance-service';
import { ModalService } from '../../services/modal_service/modal-service';
import { AlertService } from '../../services/alert-service/alert-service';

@Component({
  selector: 'app-grievance-form-modal',
  imports: [FormsModule],
  templateUrl: './grievance-form-modal.html',
  styleUrl: './grievance-form-modal.css',
})
export class GrievanceFormModal {
  protected readonly modals = inject(ModalService);
  protected readonly grievances = inject(GrievanceService);
  protected readonly alerts = inject(AlertService);
  protected readonly categories = Object.values(GrievanceCategory);

  protected draft: GrievanceDraft = {
    category: GrievanceCategory.Equipment,
    title: '',
    description: '',
    isAnon: false,
  };

  protected submit(): void {
  const title = this.draft.title.trim();
  const description = this.draft.description.trim();
  if (!title || !description) {
    this.alerts.warning('Add a title and a description.');
    return;
  }
  this.grievances.raise({ ...this.draft, title, description });
  this.modals.close();
  this.alerts.success('Your issue was raised.');
}
}
