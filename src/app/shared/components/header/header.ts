import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  // Titel "Praxisprojekt M323" + Button rechts:
  //  - nicht eingeloggt: "Register" (bzw. Link zum Login)
  //  - eingeloggt: "Logout Vorname Nachname" (R1.9, R1.10)
  // TODO: AuthService per inject() holen

  logout(): void {
    // TODO
  }
}
