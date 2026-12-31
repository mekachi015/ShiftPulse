import { Injectable, computed, inject, signal } from '@angular/core';
import { finalize, tap } from 'rxjs';
import { ANONYMOUS_AUTHOR, StatusFilter } from '../../config/shift.config';
import { GrievanceCategory, GrievanceStatus } from '../../models/enums';
import { Grievance, GrievanceDraft } from '../../models/grievance.model';
import { GrievanceRepository } from '../../repositories/grievance.repository';
import { ToastService } from '../toast_service/toast-service';
import { API_URL } from '../../config/api.config';
import { HttpClient } from '@angular/common/http';

export interface IssuePayload {
  category: GrievanceCategory;
  title: string;
  description: string;
  postAnonymous: boolean;
}

export interface IssueRecord extends IssuePayload {
  id: number;
  createdAt: string;
}

@Injectable({
  providedIn: 'root',
})
export class GrievanceService {
  private readonly repo = inject(GrievanceRepository);
  private readonly toast = inject(ToastService);

  private readonly url = `${API_URL}/issue`;
  private readonly http = inject(HttpClient);
  
  readonly statusFilter = signal<StatusFilter>('ALL');
  readonly loading = signal(false);
  readonly loadError = signal('');

  readonly board = computed(() => {
    const filter = this.statusFilter();
    const items = this.repo.items();
    const filtered = filter === 'ALL'
      ? items
      : items.filter((item) => item.status === filter);
    return [...filtered].sort((a, b) => b.endorsements - a.endorsements);
  });

  readonly topIssue = computed(() => this.repo.items()[0] ?? null);

  readonly totalCount = computed(() => this.repo.items().length);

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

  raise(draft: GrievanceDraft) {
    const payload: IssuePayload = {
      category: draft.category,
      title: draft.title.trim(),
      description: draft.description.trim(),
      postAnonymous: draft.isAnon,
    };
    return this.http.post<IssueRecord>(this.url, payload).pipe(
      tap((record) => this.repo.add(this.toGrievance(record))),
    );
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

  getAll() {
    return this.http.get<IssueRecord[]>(this.url);
  }

  load(): void {
    if (this.loading()) return;
    this.loading.set(true);
    this.loadError.set('');
    this.getAll()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (records) => {
          const newestFirst = [...records].sort(
            (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
          );
          this.repo.replace(newestFirst.map((record) => this.toGrievance(record)));
        },
        error: () => this.loadError.set('Could not load floor issues from the backend.'),
      });
  }

  getById(id: number) {
    return this.http.get<IssueRecord>(`${this.url}/${id}`);
  }

  delete(id: number) {
    return this.http.delete<{ message: string }>(`${this.url}/${id}`);
  }

  private toGrievance(record: IssueRecord): Grievance {
    return new Grievance({
      id: record.id,
      category: record.category,
      title: record.title,
      description: record.description,
      isAnon: record.postAnonymous,
      author: record.postAnonymous ? ANONYMOUS_AUTHOR : 'Staff member',
      status: GrievanceStatus.Open,
      endorsements: 0,
      endorsedByMe: false,
      postedAt: new Date(record.createdAt).toLocaleString(),
      managerResponse: '',
    });
  }
}
