import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GrievanceCategory } from '../../models/enums';
import { GrievanceDraft } from '../../models/grievance.model';
import { GrievanceService } from '../../services/grievance_service/grievance-service';
import { ModalService } from '../../services/modal_service/modal-service';
import { AlertService } from '../../services/alert-service/alert-service';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../../services/authentication-service/auth-service';

@Component({
  selector: 'app-grievance-form-modal',
  imports: [FormsModule],
  templateUrl: './grievance-form-modal.html',
  styleUrl: './grievance-form-modal.css',
})
export class GrievanceFormModal {
 protected readonly modals = inject(ModalService);
  private readonly api = inject(GrievanceService);
  private readonly alerts = inject(AlertService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly categories = Object.values(GrievanceCategory);
  protected readonly sending = signal(false);

  protected draft: GrievanceDraft = {
    category: GrievanceCategory.Equipment,
    title: '',
    description: '',
    isAnon: false,
  };

  protected capitalizeFirst(value: string): string {
    return value ? value.charAt(0).toUpperCase() + value.slice(1) : value;
  }

  protected capitalizeTitle(value: string): string {
    return value.replace(/(^|\s)(\S)/g, (_match, space: string, initial: string) =>
      `${space}${initial.toUpperCase()}`,
    );
  }

  protected submit(): void {
    if (this.sending()) return;

    const title = this.capitalizeTitle(this.draft.title.trim());
    const description = this.capitalizeFirst(this.draft.description.trim());
    if (!title || !description) {
      void this.alerts.warning('Add a title and a description.');
      return;
    }

    this.sending.set(true);
    this.api.raise({ ...this.draft, title, description }).subscribe({
      next: () => {
        this.sending.set(false);
        this.modals.close();
        void this.alerts.success('Your issue was raised.');
      },
      error: (error: HttpErrorResponse) => {
        this.sending.set(false);
        if (error.status === 401) {
          void this.askToLogin();
          return;
        }
        void this.alerts.error('Your issue wasn’t saved. Try again.');
      },
    });
  }

  private async askToLogin(): Promise<void> {
    this.auth.logout();
    this.modals.close();
    const confirmed = await this.alerts.info('Log in to raise an issue.', 'Log in required');
    if (confirmed) await this.router.navigateByUrl('/auth');
  }
}

