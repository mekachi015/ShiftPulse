import { Injectable } from '@angular/core';
import { GRIEVANCE_SEED } from '../data/seed';
import { Grievance } from '../models/grievance.model';
import { Repository } from './repository';

@Injectable({ providedIn: 'root' })
export class GrievanceRepository extends Repository<Grievance> {
  constructor() { super(GRIEVANCE_SEED); }
}
