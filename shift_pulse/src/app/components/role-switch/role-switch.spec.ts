import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RoleSwitch } from './role-switch';
import { SessionService } from '../../services/session_service/session-service';

describe('RoleSwitch', () => {
  let component: RoleSwitch;
  let fixture: ComponentFixture<RoleSwitch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoleSwitch],
    }).compileComponents();

    fixture = TestBed.createComponent(RoleSwitch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows Staff as logged in and offers the four staff roles', () => {
    const select: HTMLSelectElement = fixture.nativeElement.querySelector('select');

    expect(fixture.nativeElement.textContent).toContain('Staff');
    expect(Array.from(select.options).map((option) => option.value)).toEqual([
      'Proactive',
      'Reactive',
      'CCTV SmartGuard',
      'Shift Commander',
    ]);
    expect(select.value).toBe('Proactive');
  });

  it('updates the signed-in staff role selection', () => {
    const session = TestBed.inject(SessionService);
    const select: HTMLSelectElement = fixture.nativeElement.querySelector('select');
    select.value = 'Reactive';
    select.dispatchEvent(new Event('change'));

    expect(session.staffRole()).toBe('Reactive');
    expect(session.user().title).toBe('Reactive');
  });
});
