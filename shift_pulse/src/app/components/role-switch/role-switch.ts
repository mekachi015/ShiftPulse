import { Component, computed, inject } from '@angular/core';
import { SessionService } from '../../services/session_service/session-service';
import { StaffRole } from '../../models/enums';

@Component({
  selector: 'app-role-switch',
  imports: [],
  templateUrl: './role-switch.html',
  styleUrl: './role-switch.css',
})
export class RoleSwitch {
  protected readonly session = inject(SessionService);

  /** Up to two initials taken from the display name, e.g. "T. Mokoena" -> "TM". */
  protected readonly initials = computed(() => {
    const letters = this.session
      .user()
      .displayName.split(/[\s.]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase();
    return letters || '?';
  });
}
