import { Injectable } from '@angular/core';
import { Grievance } from '../models/grievance.model';
import { Repository } from './repository';

@Injectable({ providedIn: 'root' })
export class GrievanceRepository extends Repository<Grievance> {
  constructor() { super(); }
}
