import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})
export class Register {
  // Requirements: R1.5 (Felder), R1.6 (Password Confirmation), R1.7 (> 3 Zeichen), R1.8 (Weiterleitung)
  // TODO: Felder für Vorname, Nachname, Benutzername, Passwort, Passwort bestätigen
  // TODO: AuthService + Router per inject() holen

  onSubmit(): void {
    // TODO
  }
}
