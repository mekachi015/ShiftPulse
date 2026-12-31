import { Component, computed, inject } from '@angular/core';
import { SessionService } from '../../services/session_service/session-service';
import { StaffRole } from '../../models/enums';
import { AuthService } from '../../services/authentication-service/auth-service';

@Component({
  selector: 'app-role-switch',
  imports: [],
  templateUrl: './role-switch.html',
  styleUrl: './role-switch.css',
})
export class RoleSwitch {
  protected readonly session = inject(SessionService);

  protected readonly auth = inject(AuthService);

  /** Up to two initials taken from the display name, e.g. "T. Mokoena" -> "TM". */
  protected readonly initials = computed(() => {
    const name = this.auth.displayName();
    if (!this.auth.isLoggedIn()) return '?';
    return name
      .split(/[\s.]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase() || '?';
  });
}
