import { Injectable } from '@angular/core';
import { KUDOS_SEED } from '../data/seed';
import { Kudos } from '../models/kudos.model';
import { Repository } from './repository';

@Injectable({ providedIn: 'root' })
export class KudosRepository extends Repository<Kudos> {
  constructor() { super(KUDOS_SEED); }
}
