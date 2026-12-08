import { Injectable } from '@angular/core';
import { User } from '../models';

/**
 * Kapselt den Zugriff auf den Local Storage (R1.3, R1.9).
 * Nur dieser Service sollte direkt mit localStorage arbeiten.
 */
@Injectable({ providedIn: 'root' })
export class TokenStorageService {
  // TODO: Keys für den Local Storage als Konstanten definieren

  saveToken(token: string): void {
    // TODO
  }

  getToken(): string | null {
    // TODO
    return null;
  }

  saveUser(user: User): void {
    // TODO
  }

  getUser(): User | null {
    // TODO
    return null;
  }

  clear(): void {
    // TODO: Token + User entfernen (Logout, R1.9)
  }
}
