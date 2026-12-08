import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Transaction, TransactionPage, TransactionRequest } from '../models';

/**
 * Zahlungen auslösen und Transaktionen abfragen (Transaction Service des Backends).
 */
@Injectable({ providedIn: 'root' })
export class TransactionService {
  // TODO: HttpClient per inject() holen
  // Idee für R2.6: ein Subject/Signal, das meldet "es gab eine neue Transaktion",
  // damit die Transaktionsliste sich automatisch neu lädt.

  createTransaction(request: TransactionRequest): Observable<Transaction> {
    // TODO: POST an das Backend (R2.1), Betrag >= 0.05 CHF (R2.3)
    throw new Error('Not implemented');
  }

  getTransactions(skip: number, count: number): Observable<TransactionPage> {
    // TODO: Transaktionen seitenweise laden (R2.5, R2.7)
    throw new Error('Not implemented');
  }
}
