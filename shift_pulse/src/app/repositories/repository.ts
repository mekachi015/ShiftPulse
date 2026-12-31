import { signal } from '@angular/core';
import { Entity } from '../models/entity';

/**
 * Generic in-memory view of data loaded from the API.
 */
export abstract class Repository<T extends Entity> {
  private readonly store;
  readonly items;

  protected constructor() {
    this.store = signal<readonly T[]>([]);
    this.items = this.store.asReadonly();
  }

  replace(items: readonly T[]): void {
    this.store.set(items);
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
