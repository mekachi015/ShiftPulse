import { Component, inject } from '@angular/core';
import { SessionService } from '../../services/session_service/session-service';
import { ViewRole } from '../../models/enums';

@Component({
  selector: 'app-role-switch',
  imports: [],
  templateUrl: './role-switch.html',
  styleUrl: './role-switch.css',
})
export class RoleSwitch {
  protected readonly session = inject(SessionService);
  protected readonly ViewRole = ViewRole;
}
