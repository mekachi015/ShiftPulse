import { Injectable, computed, inject, signal } from '@angular/core';
import { KudosRepository } from '../../repositories/kudos.repository';
import { SessionService } from '../session_service/session-service';
import { ToastService } from '../toast_service/toast-service';
import { KudosDraft, Kudos } from '../../models/kudos.model';
import { DeskRole } from '../../models/enums';
import { BASELINE_KUDOS_COUNT } from '../../config/shift.config';

export type RoleFilter = DeskRole | 'ALL';

@Injectable({
  providedIn: 'root',
})
export class KudosService {
  private readonly repo = inject(KudosRepository);
  private readonly session = inject(SessionService);
  private readonly toast = inject(ToastService);

  readonly roleFilter = signal<RoleFilter>('ALL');

  readonly feed = computed(() => {
    const filter = this.roleFilter();
    const all = this.repo.items();
    return filter === 'ALL' ? all : all.filter((k) => k.involves(filter));
  });

  readonly shiftTotal = computed(() => this.repo.items().length + BASELINE_KUDOS_COUNT);

  give(draft: KudosDraft): void {
    this.repo.add(Kudos.give(draft, this.session.user(), this.repo.nextId()));
    this.toast.show(`Kudos logged for ${draft.recipient}!`);
  }
}
