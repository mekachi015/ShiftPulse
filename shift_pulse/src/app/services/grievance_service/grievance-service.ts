import { Injectable, computed, inject, signal } from '@angular/core';
import { StatusFilter } from '../../config/shift.config';
import { GrievanceCategory, GrievanceStatus } from '../../models/enums';
import { Grievance, GrievanceDraft } from '../../models/grievance.model';
import { GrievanceRepository } from '../../repositories/grievance.repository';
import { SessionService } from '../session_service/session-service';
import { ToastService } from '../toast_service/toast-service';

@Injectable({
  providedIn: 'root',
})
export class GrievanceService {
  private readonly repo = inject(GrievanceRepository);
  private readonly session = inject(SessionService);
  private readonly toast = inject(ToastService);

  readonly statusFilter = signal<StatusFilter>('ALL');

  readonly board = computed(() => {
    const filter = this.statusFilter();
    const items = this.repo.items();
    const filtered = filter === 'ALL'
      ? items
      : items.filter((item) => item.status === filter);
    return [...filtered].sort((a, b) => b.endorsements - a.endorsements);
  });

  readonly topIssue = computed(() =>
    [...this.repo.items()].sort((a, b) => b.endorsements - a.endorsements)[0] ?? null,
  );

  readonly activeCount = computed(() =>
    this.repo.items().filter((item) =>
      item.status === GrievanceStatus.Open ||
      item.status === GrievanceStatus.UnderReview ||
      item.status === GrievanceStatus.Actioned
    ).length,
  );

  readonly countByStatus = computed(() => {
    const counts: Partial<Record<GrievanceStatus, number>> = {};
    for (const item of this.repo.items()) {
      counts[item.status] = (counts[item.status] ?? 0) + 1;
    }
    return counts;
  });

  raise(draft: GrievanceDraft): void {
    this.repo.add(Grievance.raise(draft, this.session.user(), this.repo.nextId()));
    this.toast.show('Issue logged for triage');
  }

  toggleEndorsement(id: number): void {
    this.repo.update(id, (item) => item.toggleEndorsement());
  }

  changeStatus(id: number, status: GrievanceStatus): void {
    this.repo.update(id, (item) => item.changeStatus(status));
    this.toast.show(`Issue status changed to ${status.replaceAll('_', ' ')}`);
  }

  respond(id: number, text: string): void {
    this.repo.update(id, (item) => item.respond(text));
    this.toast.show('Manager response posted');
  }
}
