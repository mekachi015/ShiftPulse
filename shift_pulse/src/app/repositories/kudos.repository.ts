import { Injectable } from '@angular/core';
import { Kudos } from '../models/kudos.model';
import { Repository } from './repository';

@Injectable({ providedIn: 'root' })
export class KudosRepository extends Repository<Kudos> {
  constructor() { super(); }
}
