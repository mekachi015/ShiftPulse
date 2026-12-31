import { Component, computed, inject } from '@angular/core';
import { SHIFT_OPERATOR_COUNT, STATUS_OPTIONS } from '../../config/shift.config';
import { GrievanceService } from '../../services/grievance_service/grievance-service';
import { KudosService } from '../../services/kudo_service/kudos-service';
import { ModalService } from '../../services/modal_service/modal-service';
import { SessionService } from '../../services/session_service/session-service';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/authentication-service/auth-service';

@Component({
  selector: 'app-overview',
  imports: [RouterLink],
  templateUrl: './overview.html',
  styleUrl: './overview.css',
})
export class Overview {
  protected readonly session = inject(SessionService);
  protected readonly auth = inject(AuthService);
  protected readonly kudos = inject(KudosService);
  protected readonly grievances = inject(GrievanceService);
  protected readonly modals = inject(ModalService);
  protected readonly totalStaff = SHIFT_OPERATOR_COUNT;
  protected readonly statuses = STATUS_OPTIONS;
  protected readonly recent = computed(() => this.kudos.feed().slice(0, 3));

  protected get greeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  }
}
