import { signal } from '@angular/core';
import { Entity } from '../models/entity';

/**
 * Generic in-memory store exposed as a read-only signal.
 * Concrete repositories only supply seed data; replace internals with HttpClient later.
 */
export abstract class Repository<T extends Entity> {
  private readonly store;
  readonly items;

  protected constructor(seed: readonly T[]) {
    this.store = signal<readonly T[]>(seed);
    this.items = this.store.asReadonly();
  }

  nextId(): number {
    return Date.now();
  }

  add(item: T): void {
    this.store.update((list) => [item, ...list]);
  }

  update(id: number, change: (current: T) => T): void {
    this.store.update((list) => list.map((item) => (item.id === id ? change(item) : item)));
  }
}
