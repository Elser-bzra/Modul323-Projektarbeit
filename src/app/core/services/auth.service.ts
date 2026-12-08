import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthResponse, LoginRequest, RegisterRequest, User } from '../models';

/**
 * Login, Registrierung und Logout (Requirements 1.x).
 * Spricht mit dem Authentication Service des Backends.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  // TODO: HttpClient, TokenStorageService und Router per inject() holen
  // TODO: Signal für den aktuell eingeloggten Benutzer (z.B. für den Header "Logout Vorname Nachname")

  login(request: LoginRequest): Observable<AuthResponse> {
    // TODO: POST an das Backend, Token + User speichern (R1.2, R1.3)
    throw new Error('Not implemented');
  }

  register(request: RegisterRequest): Observable<AuthResponse> {
    // TODO: POST an das Backend (R1.5)
    throw new Error('Not implemented');
  }

  logout(): void {
    // TODO: Token löschen (R1.9) und auf /login weiterleiten (R1.10)
  }

  isLoggedIn(): boolean {
    // TODO
    return false;
  }
}
