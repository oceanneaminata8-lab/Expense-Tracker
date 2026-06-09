// src/app/services/auth.service.ts
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

export interface User {
  id:        number;
  email:     string;
  full_name: string;
  currency:  string;
}

export interface AuthResponse {
  access:  string;
  refresh: string;
  user:    User;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = `${environment.apiUrl}/auth`;
  private readonly isBrowser: boolean;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) platformId: object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  // ── Auth calls ─────────────────────────────────────────────────────────
  register(payload: { email: string; full_name: string; password: string; currency?: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.api}/register`, payload).pipe(
      tap((res) => this.saveSession(res))
    );
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.api}/login`, { email, password }).pipe(
      tap((res) => this.saveSession(res))
    );
  }

  refreshToken(): Observable<{ access: string; refresh: string }> {
    const refresh = this.getRefreshToken();
    return this.http.post<{ access: string; refresh: string }>(
      `${this.api}/refresh`, { refresh }
    ).pipe(
      tap((res) => {
        if (this.isBrowser) {
          localStorage.setItem('access_token',  res.access);
          localStorage.setItem('refresh_token', res.refresh);
        }
      })
    );
  }

  getProfile(): Observable<User> {
    return this.http.get<User>(`${this.api}/profile`);
  }

  updateProfile(payload: { full_name?: string; currency?: string }): Observable<User> {
    return this.http.put<User>(`${this.api}/profile`, payload).pipe(
      tap((user) => {
        if (this.isBrowser) {
          localStorage.setItem('user', JSON.stringify(user));
        }
      })
    );
  }

  // ── Session helpers ────────────────────────────────────────────────────
  private saveSession(res: AuthResponse): void {
    if (!this.isBrowser) {
      return;
    }

    localStorage.setItem('access_token',  res.access);
    localStorage.setItem('refresh_token', res.refresh);
    localStorage.setItem('user',          JSON.stringify(res.user));
  }

  logout(): void {
    if (!this.isBrowser) {
      return;
    }

    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
  }

  isLoggedIn(): boolean {
    return !!this.getAccessToken();
  }

  getAccessToken(): string | null {
    return this.isBrowser ? localStorage.getItem('access_token') : null;
  }

  getRefreshToken(): string | null {
    return this.isBrowser ? localStorage.getItem('refresh_token') : null;
  }

  getCurrentUser(): User | null {
    if (!this.isBrowser) {
      return null;
    }

    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  }
}
