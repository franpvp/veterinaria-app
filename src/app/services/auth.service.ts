import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface UserSession { email: string; isAdmin: boolean; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private key = 'vet_user_session';
  private _session$ = new BehaviorSubject<UserSession | null>(this.read());
  session$ = this._session$.asObservable();

  private read(): UserSession | null {
    try {
      const raw = localStorage.getItem(this.key);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }
  private write(s: UserSession | null) {
    try {
      if (s) localStorage.setItem(this.key, JSON.stringify(s));
      else localStorage.removeItem(this.key);
    } catch {}
  }

  login(email: string, _password: string, isAdmin = false) {
    const sess: UserSession = { email, isAdmin };
    this.write(sess);
    this._session$.next(sess);
  }
  logout() { this.write(null); this._session$.next(null); }
  get current() { return this._session$.value; }
}