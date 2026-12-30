import { HttpClient, HttpInterceptorFn } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { tap } from 'rxjs';


const API = 'http://localhost:8080/api/auth';
const TOKEN_KEY = 'auth_token';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

   private readonly http = inject(HttpClient);

  firstLogin(details: {name: string, surname: string, employeeNumber: string}){
   
    return this.http.post<{ setupToken: string }>(`${API}/first-login`, details);
  }

  activate(details: {setupToken: string, password: string, email: string}){
    return this.http.post<{message: string}>(`${API}/activate`, details);
  }

  login(details: { email: string; password: string }) {
    return this.http
      .post<{ token: string }>(`${API}/login`, details)
      .pipe(tap(({ token }) => sessionStorage.setItem(TOKEN_KEY, token)));
  }
}

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = sessionStorage.getItem(TOKEN_KEY);
  if (!token || !req.url.startsWith('http://localhost:8080/api/') || req.url.startsWith(API)) {
    return next(req);
  }
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));

}
