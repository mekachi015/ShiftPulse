import { computed, inject, Injectable, signal } from '@angular/core';
import { DeskRole, StaffRole, ViewRole } from '../../models/enums';
import { User, FloorOperator, ControlRoomManager } from '../../models/user.model';
import { ToastService } from '../toast_service/toast-service';

@Injectable({
  providedIn: 'root',
})
export class SessionService {
  private readonly toast = inject(ToastService);

  private readonly _staffRole = signal<StaffRole>(StaffRole.Proactive);
  readonly staffRole = this._staffRole.asReadonly();

  private readonly operator = computed<User>(() =>
    new FloorOperator('T. Mokoena', this._staffRole(), '#CR-104', DeskRole.Controller),
  );
  private readonly manager: User = new ControlRoomManager('J. Botha', 'Control Room Manager', '#CR-001', DeskRole.Controller);

  private readonly _viewRole = signal<ViewRole>(ViewRole.Staff);
  readonly viewRole = this._viewRole.asReadonly();

  readonly user = computed<User>(() =>
    this._viewRole() === ViewRole.Manager ? this.manager : this.operator(),
  );
  readonly canTriage = computed(() => this.user().canTriage);

  setStaffRole(role: StaffRole): void {
    this._staffRole.set(role);
  }

  switchTo(role: ViewRole): void {
    if (role === this._viewRole()) return;
    this._viewRole.set(role);
    this.toast.show(
      role === ViewRole.Manager ? 'Switched to Management Triage View' : 'Switched to Floor Operator View',
    );
  }
}
