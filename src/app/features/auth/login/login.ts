import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  // Requirements: R1.1 (Eingaben > 3 Zeichen), R1.2 (JWT Login), R1.4 (Weiterleitung aufs Dashboard)
  // TODO: Signals / Formular-Felder für Benutzername + Passwort
  // TODO: AuthService + Router per inject() holen

  onSubmit(): void {
    // TODO
  }
}
