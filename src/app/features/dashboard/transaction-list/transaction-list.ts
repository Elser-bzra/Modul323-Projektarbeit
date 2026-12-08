import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-transaction-list',
  styleUrl: './transaction-list.scss',
  templateUrl: './transaction-list.html',
})
export class TransactionList {
  // Requirements: R2.5 (Übersicht), R2.6 (neue Transaktion automatisch anzeigen), R2.7 (Paging je 10)
  // TODO: Signal mit den Transaktionen, Signal für aktuelle Seite
  // TODO: TransactionService per inject() holen

  previousPage(): void {
    // TODO
  }

  nextPage(): void {
    // TODO
  }
}
