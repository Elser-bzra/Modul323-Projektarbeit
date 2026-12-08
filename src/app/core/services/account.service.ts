import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Account } from '../models';

/**
 * Infos zum eigenen und zu fremden Konten (Account Service des Backends).
 */
@Injectable({ providedIn: 'root' })
export class AccountService {
  // TODO: HttpClient per inject() holen

  getOwnAccount(): Observable<Account> {
    // TODO: eigenes Konto + Kontostand laden ("From:" im Zahlungsformular)
    throw new Error('Not implemented');
  }

  getAccount(accountNr: string): Observable<Account> {
    // TODO: fremdes Konto laden, um den Empfänger anzuzeigen (R2.2)
    throw new Error('Not implemented');
  }
}
