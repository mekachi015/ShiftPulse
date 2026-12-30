import { Injectable, signal } from '@angular/core';

export type ModalId = 'kudos' | 'grievance';

@Injectable({
  providedIn: 'root',
})
export class ModalService {
  private readonly _active = signal<ModalId | null>(null);
  readonly active = this._active.asReadonly();

  open(id: ModalId): void { this._active.set(id); }
  close(): void { this._active.set(null); }
}
