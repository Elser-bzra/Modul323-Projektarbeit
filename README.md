# Finance Portal – Modul 323 Praxisprojekt

Angular-22-Frontend für die «Bank of Rapperswil» (Login, Registrierung, Zahlungen, Transaktionsübersicht).

## Setup

Voraussetzung: Node.js (LTS) und npm.

```bash
npm install
npm start
```

Danach im Browser `http://localhost:4200` öffnen.

## Architektur

```
src/
├── environments/environment.ts      → Backend-URL (apiUrl)
└── app/
    ├── app.ts / app.html            → Root: Header + <router-outlet>
    ├── app.routes.ts                → /login, /register, /dashboard (geschützt)
    ├── app.config.ts                → Router, HttpClient + Interceptor
    │
    ├── core/                        → Logik ohne UI
    │   ├── models/                  → Interfaces (Auth, User, Account, Transaction)
    │   ├── services/
    │   │   ├── auth.service.ts           → Login / Register / Logout      (R1.x)
    │   │   ├── token-storage.service.ts  → JWT + User im Local Storage    (R1.3, R1.9)
    │   │   ├── account.service.ts        → eigenes / fremdes Konto        (R2.2)
    │   │   └── transaction.service.ts    → Zahlung + Transaktionsliste    (R2.x)
    │   ├── guards/auth.guard.ts          → Dashboard nur wenn eingeloggt
    │   └── interceptors/auth.interceptor.ts → hängt JWT an Requests
    │
    ├── features/                    → Seiten / fachliche Komponenten
    │   ├── auth/login/              → Login-Formular       (R1.1 – R1.4)
    │   ├── auth/register/           → Registrierung        (R1.5 – R1.8)
    │   └── dashboard/
    │       ├── dashboard            → Container (links/rechts)
    │       ├── new-payment/         → Zahlung auslösen     (R2.1 – R2.4)
    │       └── transaction-list/    → Übersicht + Paging   (R2.5 – R2.7)
    │
    └── shared/components/header/    → Titel + Register/Logout-Button
```

Alle Stellen, die noch umgesetzt werden müssen, sind mit `// TODO` markiert.

## Vorgaben

- Angular 22: Standalone Components, **Signals** und **Block-Syntax** (`@if`, `@for`)
- RxJS für HTTP-Aufrufe (Observables)
