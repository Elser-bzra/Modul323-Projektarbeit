import { CanActivateFn } from '@angular/router';

/**
 * Schützt das Dashboard: nur eingeloggte Benutzer dürfen hinein,
 * alle anderen werden auf /login umgeleitet.
 */
export const authGuard: CanActivateFn = (route, state) => {
  // TODO: AuthService per inject() holen und isLoggedIn() prüfen
  return true;
};
