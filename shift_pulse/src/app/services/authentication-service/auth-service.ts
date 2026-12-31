import { HttpClient, HttpInterceptorFn } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { tap } from 'rxjs';
import { StaffRole } from '../../models/enums';
import { API_URL } from '../../config/api.config';

const API = `${API_URL}/auth`;
const API_ROOT = `${API_URL}/`;
const TOKEN_KEY = 'auth_token';
const NAME_KEY = 'auth_name';

export type LoginStaffRole = StaffRole.Proactive | StaffRole.Reactive | StaffRole.CctvSmartGuard;
export type ApiStaffRole = 'PROACTIVE' | 'REACTIVE' | 'CCTV_SMART_GUARD';

const STAFF_ROLE_TO_API: Record<LoginStaffRole, ApiStaffRole> = {
  [StaffRole.Proactive]: 'PROACTIVE',
  [StaffRole.Reactive]: 'REACTIVE',
  [StaffRole.CctvSmartGuard]: 'CCTV_SMART_GUARD',
};

const API_TO_STAFF_ROLE: Record<ApiStaffRole, LoginStaffRole> = {
  PROACTIVE: StaffRole.Proactive,
  REACTIVE: StaffRole.Reactive,
  CCTV_SMART_GUARD: StaffRole.CctvSmartGuard,
};

export function toApiStaffRole(role: LoginStaffRole): ApiStaffRole {
  return STAFF_ROLE_TO_API[role];
}

export function fromApiStaffRole(role: ApiStaffRole): LoginStaffRole {
  return API_TO_STAFF_ROLE[role];
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly name = signal(
    typeof window === 'undefined' ? '' : (sessionStorage.getItem(NAME_KEY) ?? ''),
  );

  readonly displayName = this.name.asReadonly();

  firstLogin(details: { name: string; surname: string; employeeNumber: string }) {
    return this.http.post<{ setupToken: string }>(`${API}/first-login`, details);
  }

  activate(details: { setupToken: string; password: string; email: string; staffRole: LoginStaffRole }) {
    const { staffRole, ...account } = details;
    return this.http.post<{ message: string }>(`${API}/activate`, {
      ...account,
      staffRole: toApiStaffRole(staffRole),
    });
  }

  login(details: { email: string; password: string }) {
    return this.http
      .post<{ token: string; name: string; surname: string; staffRole: ApiStaffRole }>(`${API}/login`, details)
      .pipe(
        tap(({ token, name, surname }) => {
          const fullName = `${name} ${surname}`;
          sessionStorage.setItem(TOKEN_KEY, token);
          sessionStorage.setItem(NAME_KEY, fullName);
          this.name.set(fullName);
        }),
      );
  }
  isLoggedIn(): boolean {
    if (typeof window === 'undefined') return false;
    const token = window.sessionStorage.getItem(TOKEN_KEY);
    if (!token) return false;
    try {
      const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(atob(payload)).exp * 1000 > Date.now();
    } catch {
      return false;
    }
  }

  logout(): void {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(NAME_KEY);
    this.name.set('');
  }
}

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = typeof window === 'undefined' ? null : window.sessionStorage.getItem(TOKEN_KEY);
  if (!token || !req.url.startsWith(API_ROOT) || req.url.startsWith(`${API}/`)) {
    return next(req);
  }
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
