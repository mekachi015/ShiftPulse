import { Component, inject, output, signal } from '@angular/core';
import {
  AuthService,
  fromApiStaffRole,
  LoginStaffRole,
} from '../../services/authentication-service/auth-service';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {AlertService} from "../../services/alert-service/alert-service";
import { SessionService } from '../../services/session_service/session-service';
import { StaffRole } from '../../models/enums';


type Step = 'login' | 'first' | 'activate';

@Component({
  selector: 'app-authentication',
  imports: [FormsModule],
  templateUrl: './authentication.html',
  styleUrl: './authentication.css',
})
export class Authentication {
  private readonly alerts = inject(AlertService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly session = inject(SessionService);
  readonly loggedIn = output<void>();
  readonly closed = output<void>();
  protected readonly staffRoles: LoginStaffRole[] = [
    StaffRole.Reactive,
    StaffRole.Proactive,
    StaffRole.CctvSmartGuard,
  ];

  protected readonly step = signal<Step>('login');
  protected readonly busy = signal(false);
  protected readonly error = signal('');
  protected readonly notice = signal('');
  protected readonly passwordVisible = signal(false);
  protected titles: Record<Step, string> = {
    login: 'Login in',
    first: 'First-time login',
    activate: 'Create your logins',
  };

  protected credentials = { email: '', password: '' };
  protected identity = { name: '', surname: '', employeeNumber: '' };
  protected account = { email: '', password: '', confirm: '' };
  protected selectedStaffRole: LoginStaffRole | '' = '';
  private setUpToken = '';

  protected go(step: Step): void {
    this.error.set('');
    this.notice.set('');
    this.step.set(step);
  }

  protected closeForm(): void {
    this.closed.emit();
    void this.router.navigateByUrl('/');
  }

  protected login(): void {
    const email = this.credentials.email.trim();
    const { password } = this.credentials;
    if (!email || !password) {
      return this.error.set('Enter your username and password.');
    }

    this.start();
    this.auth.login({ email, password }).subscribe({
      next: ({ staffRole }) => {
        this.busy.set(false);
        this.session.setStaffRole(fromApiStaffRole(staffRole));
        this.loggedIn.emit();
        this.alerts.success('You have successfully logged in.', 'Welcome!');
        void this.router.navigateByUrl('/');
      },
      error: (e) => this.fail(e, 'Wrong username or password.'),
    });
  }

  protected verify(): void {
    const details = {
      name: this.identity.name.trim(),
      surname: this.identity.surname.trim(),
      employeeNumber: this.identity.employeeNumber.trim(),
    };
    if (!details.name || !details.surname || !details.employeeNumber) {
      return this.error.set('Fill in all three fields.');
    }

    this.start();
    this.auth.firstLogin(details).subscribe({
      next: ({ setupToken }) => {
        this.setUpToken = setupToken;
        this.busy.set(false);
        this.go('activate');
      },
      error: (e) => this.fail(e, 'Those details don’t match, or the account is already set up.'),
    });
  }

  protected activate(): void {
    const email = this.account.email.trim();
    const { password, confirm } = this.account;
    const staffRole = this.selectedStaffRole;
    if (!email.includes('@')) return this.error.set('Enter a valid email address.');
    if (password.length < 8) return this.error.set('Use at least 8 characters for your password.');
    if (password !== confirm) return this.error.set('The passwords don’t match.');
    if (!staffRole) return this.error.set('Select your staff role.');

    this.start();
    this.auth.activate({ setupToken: this.setUpToken, email, password, staffRole }).subscribe({
      next: () => {
        this.busy.set(false);
        this.credentials = { email, password: '' };
        this.account = { email: '', password: '', confirm: '' };
        this.go('login');
        this.alerts.success("Login with new password and email", "Account created successfully");
      },
      error: (e) => this.fail(e, 'Your setup time ran out. Start the first-time login again.'),
    });
  }

  private start(): void {
    this.error.set('');
    this.notice.set('');
    this.busy.set(true);
  }

  private fail(e: HttpErrorResponse, unauthorised: string): void {
    this.busy.set(false);
    if (e.status === 401) this.alerts.error(unauthorised);
    else if (e.status === 409) this.alerts.error('That email is already in use.');
    else this.alerts.error('Something went wrong. Check your connection and try again.');
  }
}
