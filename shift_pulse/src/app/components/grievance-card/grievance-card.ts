import { Component, EventEmitter, Input, Output } from '@angular/core';
import { GrievanceStatus } from '../../models/enums';
import { Grievance } from '../../models/grievance.model';

@Component({
  selector: 'sp-grievance-card',
  imports: [],
  templateUrl: './grievance-card.html',
  styleUrl: './grievance-card.css',
})
export class GrievanceCard {
  @Input({ required: true }) grievance!: Grievance;
  @Input() canTriage = false;
  @Output() endorse = new EventEmitter<void>();
  @Output() statusChange = new EventEmitter<GrievanceStatus>();
  @Output() respond = new EventEmitter<string>();

  readonly statuses = Object.values(GrievanceStatus);

  changeStatus(status: GrievanceStatus): void {
    this.statusChange.emit(status);
  }

  submitResponse(response: string): void {
    if (response.trim()) this.respond.emit(response.trim());
  }
}
