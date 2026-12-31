import { Component, inject } from '@angular/core';
import { MANAGER_SLA_LABEL, StatusFilter, STATUS_OPTIONS, chipClass } from '../../config/shift.config';
import { GrievanceStatus } from '../../models/enums';
import { GrievanceService } from '../../services/grievance_service/grievance-service';
import { ModalService } from '../../services/modal_service/modal-service';
import { SessionService } from '../../services/session_service/session-service';
import { GrievanceCard } from '../../components/grievance-card/grievance-card';

@Component({
  selector: 'app-floor-voice',
  imports: [GrievanceCard],
  templateUrl: './floor-voice.html',
  styleUrl: './floor-voice.css',
})
export class FloorVoice {
  protected readonly grievances = inject(GrievanceService);
  protected readonly session = inject(SessionService);
  protected readonly modals = inject(ModalService);
  protected readonly chip = chipClass;
  protected readonly slaLabel = MANAGER_SLA_LABEL;
  protected readonly filters: ReadonlyArray<{ value: StatusFilter; label: string }> = [
    { value: 'ALL', label: 'All' },
    ...STATUS_OPTIONS,
  ];

  constructor() {
    this.grievances.load();
  }

  protected onStatusChange(id: number, status: GrievanceStatus): void {
    this.grievances.changeStatus(id, status);
  }
}
