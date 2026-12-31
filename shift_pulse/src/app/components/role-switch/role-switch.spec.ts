import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { RoleSwitch } from './role-switch';
import { SessionService } from '../../services/session_service/session-service';
import { AuthService } from '../../services/authentication-service/auth-service';
import { StaffRole } from '../../models/enums';

describe('RoleSwitch', () => {
  let component: RoleSwitch;
  let fixture: ComponentFixture<RoleSwitch>;
  const displayName = signal('Ava Operator');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoleSwitch],
      providers: [{
        provide: AuthService,
        useValue: {
          displayName: displayName.asReadonly(),
          staffRole: () => null,
          isLoggedIn: () => Boolean(displayName()),
        },
      }],
    }).compileComponents();

    displayName.set('Ava Operator');
    fixture = TestBed.createComponent(RoleSwitch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows the signed-in user and their session role', () => {
    expect(fixture.nativeElement.textContent).toContain('Ava Operator');
    expect(fixture.nativeElement.textContent).toContain(StaffRole.Proactive);
    expect(TestBed.inject(SessionService).user().displayName).toBe('Ava Operator');
  });

  it('does not show a staff role for a guest', () => {
    displayName.set('');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Guest');
    expect(fixture.nativeElement.textContent).not.toContain(StaffRole.Proactive);
    expect(fixture.nativeElement.querySelector('.identity__badge')).toBeNull();
  });

  it('reflects staff role changes from the session', () => {
    const session = TestBed.inject(SessionService);
    session.setStaffRole(StaffRole.Reactive);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(StaffRole.Reactive);
    expect(session.user().title).toBe(StaffRole.Reactive);
  });
});
