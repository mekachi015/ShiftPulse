import { Injectable, computed, inject, signal } from '@angular/core';
import { KudosRepository } from '../../repositories/kudos.repository';
import { SessionService } from '../session_service/session-service';
import { ToastService } from '../toast_service/toast-service';
import { KudosDraft, Kudos } from '../../models/kudos.model';
import { DeskRole } from '../../models/enums';
import { BASELINE_KUDOS_COUNT } from '../../config/shift.config';
import {API_URL} from '../../config/api.config';
import { HttpClient } from '@angular/common/http';

export interface KudosPayload {
  recipient: string;
  reciepientRole: string;
  assistanceCategory: string;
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
  private readonly session = inject(SessionService);
  private readonly toast = inject(ToastService);

  readonly roleFilter = signal<RoleFilter>('ALL');

  readonly feed = computed(() => {
    const filter = this.roleFilter();
    const all = this.repo.items();
    return filter === 'ALL' ? all : all.filter((k) => k.involves(filter));
  });

  readonly shiftTotal = computed(() => this.repo.items().length + BASELINE_KUDOS_COUNT);

  private readonly http = inject(HttpClient);
  private readonly url = `${API_URL}/kudos`;

  give(draft: KudosDraft): void {
    this.repo.add(Kudos.give(draft, this.session.user(), this.repo.nextId()));
    this.toast.show(`Kudos logged for ${draft.recipient}!`);
  }

  //create a instance of kudos in the data based
  submit(draft: KudosDraft){
    const payload: KudosPayload = {
      recipient: draft.recipient.trim(),
      reciepientRole: draft.recipientRole,
      assistanceCategory: draft.category,
      rating: draft.rating,
      message: draft.message.trim()
    };

    return this.http.post<KudosRecord>(this.url, payload);
  }

   getAll() {
    return this.http.get<KudosRecord[]>(this.url);
  }

  getById(id: number) {
    return this.http.get<KudosRecord>(`${this.url}/${id}`);
  }

  delete(id: number) {
    return this.http.delete<{ message: string }>(`${this.url}/${id}`);
  }

}
