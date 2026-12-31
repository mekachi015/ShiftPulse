import { Component, inject } from '@angular/core';
import { DeskRole } from '../../models/enums';
import { KudosService, RoleFilter } from '../../services/kudo_service/kudos-service';
import { ModalService } from '../../services/modal_service/modal-service';
import { chipClass } from '../../config/shift.config';
import { KudosCard } from '../../components/kudos-card/kudos-card';

@Component({
  selector: 'app-recognition',
  imports: [KudosCard],
  templateUrl: './recognition.html',
  styleUrl: './recognition.css',
})
export class Recognition {
  protected readonly kudos = inject(KudosService);
  protected readonly modals = inject(ModalService);
  protected readonly chip = chipClass;
  protected readonly filters: ReadonlyArray<{ value: RoleFilter; label: string }> = [
    { value: 'ALL', label: 'Everyone' },
    ...Object.values(DeskRole).map((role) => ({ value: role as RoleFilter, label: `${role}s` })),
  ];

  constructor() {
    this.kudos.load();
  }
}
