import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AssistCategory, DeskRole } from '../../models/enums';
import { KudosDraft } from '../../models/kudos.model';
import { KudosService } from '../../services/kudo_service/kudos-service';
import { ModalService } from '../../services/modal_service/modal-service';
import { AlertService } from '../../services/alert-service/alert-service';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import {AuthService} from "../../services/authentication-service/auth-service";

@Component({
  selector: 'app-kuduos-form-modal',
  imports: [FormsModule],
  templateUrl: './kuduos-form-modal.html',
  styleUrl: './kuduos-form-modal.css',
})
export class KuduosFormModal {
  protected readonly modals = inject(ModalService);
  private readonly api = inject(KudosService);
  private readonly alerts = inject(AlertService);
  protected readonly roles = Object.values(DeskRole);
  protected readonly categories = Object.values(AssistCategory);
  protected readonly ratings = [1, 2, 3, 4, 5];
  protected readonly sending = signal(false);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected draft: KudosDraft = {
    recipient: '',
    recipientRole: DeskRole.Proactive,
    category: AssistCategory.IncidentBackup,
    rating: 5,
    message: '',
  };

  protected capitalizeFirst(value: string): string {
    return value ? value.charAt(0).toUpperCase() + value.slice(1) : value;
  }

  protected capitalizeName(value: string): string {
    return value.replace(/(^|\s)(\S)/g, (_match, space: string, initial: string) =>
      `${space}${initial.toUpperCase()}`,
    );
  }

  protected submit(): void {
    if (this.sending()) return;

    const recipient = this.capitalizeName(this.draft.recipient.trim());
    const message = this.capitalizeFirst(this.draft.message.trim());
    if (!recipient || !message) {
      void this.alerts.warning('Add a recipient and a message.');
      return;
    }

    this.sending.set(true);
    this.api.submit({ ...this.draft, recipient, message }).subscribe({
      next: () => {
        this.sending.set(false);
        this.modals.close();
        void this.alerts.success('Your kudos was sent.');
      },
      error: (error: HttpErrorResponse) => {
        this.sending.set(false);
        if (error.status === 401) {
          void this.askToLogin();
          return;
        }
        void this.alerts.error('Your kudos wasn’t sent. Try again.');
      },
    });
  }
  protected setRating(rating: number): void {
    this.draft = { ...this.draft, rating };
  }

  private async askToLogin(): Promise<void> {
  this.auth.logout();
  this.modals.close();
  const ok = await this.alerts.info('Log in to create a kudos.', 'Log in required');
  if (ok) await this.router.navigateByUrl('/auth');
}
}
