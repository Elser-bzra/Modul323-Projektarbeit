// Datenmodelle für Login & Registrierung (Requirements 1.1 – 1.8)
// TODO: Felder gemäss Swagger-Doku des Backends (Authentication Service) ergänzen.

/** Daten, die beim Login ans Backend geschickt werden. */
export interface LoginRequest {
  // TODO: Benutzername, Passwort
}

/** Daten, die bei der Registrierung ans Backend geschickt werden (R1.5). */
export interface RegisterRequest {
  // TODO: Vorname, Nachname, Benutzername, Passwort
}

/** Antwort des Backends nach erfolgreichem Login / Registrierung (R1.2). */
export interface AuthResponse {
  // TODO: JWT Token + Infos zum Benutzer
}
