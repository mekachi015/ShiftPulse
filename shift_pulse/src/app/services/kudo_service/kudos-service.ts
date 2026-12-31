import { Injectable, computed, inject, signal } from '@angular/core';
import { finalize, tap } from 'rxjs';
import { KudosRepository } from '../../repositories/kudos.repository';
import { KudosDraft, Kudos } from '../../models/kudos.model';
import { AssistCategory, DeskRole } from '../../models/enums';
import { API_URL } from '../../config/api.config';
import { HttpClient } from '@angular/common/http';

export interface KudosPayload {
  recipient: string;
  reciepientRole: DeskRole;
  assistanceCategory: AssistCategory;
  rating: number;
  message: string;
}

export interface KudosRecord extends KudosPayload {
  id: number;
  createdAt: string;
}


export type RoleFilter = DeskRole | 'ALL';

@Injectable({
  providedIn: 'root',
})
export class KudosService {
  private readonly repo = inject(KudosRepository);

  readonly roleFilter = signal<RoleFilter>('ALL');
  readonly loading = signal(false);
  readonly loadError = signal('');

  readonly feed = computed(() => {
    const filter = this.roleFilter();
    const all = this.repo.items();
    return filter === 'ALL' ? all : all.filter((k) => k.involves(filter));
  });

  readonly totalCount = computed(() => this.repo.items().length);

  private readonly http = inject(HttpClient);
  private readonly url = `${API_URL}/kudos`;

  submit(draft: KudosDraft) {
    const payload: KudosPayload = {
      recipient: draft.recipient.trim(),
      reciepientRole: draft.recipientRole,
      assistanceCategory: draft.category,
      rating: draft.rating,
      message: draft.message.trim(),
    };

    return this.http.post<KudosRecord>(this.url, payload).pipe(
      tap((record) => this.repo.add(this.toKudos(record))),
    );
  }

  getAll() {
    return this.http.get<KudosRecord[]>(this.url);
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
          this.repo.replace(newestFirst.map((record) => this.toKudos(record)));
        },
        error: () => this.loadError.set('Could not load recognition from the backend.'),
      });
  }

  getById(id: number) {
    return this.http.get<KudosRecord>(`${this.url}/${id}`);
  }

  delete(id: number) {
    return this.http.delete<{ message: string }>(`${this.url}/${id}`);
  }

  private toKudos(record: KudosRecord): Kudos {
    return new Kudos({
      id: record.id,
      recipient: record.recipient,
      recipientRole: record.reciepientRole,
      category: record.assistanceCategory,
      rating: record.rating,
      message: record.message,
      postedAt: new Date(record.createdAt).toLocaleString(),
    });
  }
}
