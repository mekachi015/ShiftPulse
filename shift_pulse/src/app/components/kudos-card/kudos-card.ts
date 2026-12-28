import { Component, Input } from '@angular/core';
import { Kudos } from '../../models/kudos.model';

@Component({
  selector: 'sp-kudos-card',
  imports: [],
  templateUrl: './kudos-card.html',
  styleUrl: './kudos-card.css',
})
export class KudosCard {
  @Input({ required: true }) kudos!: Kudos;
}
