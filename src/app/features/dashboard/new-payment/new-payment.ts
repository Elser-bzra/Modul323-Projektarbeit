import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-new-payment',
  styleUrl: './new-payment.scss',
  templateUrl: './new-payment.html',
})
export class NewPayment {
  // Requirements: R2.1 (Zahlung auslösen), R2.2 (Empfänger anzeigen),
  //               R2.3 (Betrag >= 0.05 CHF), R2.4 (Erfolgsmeldung + "Start Over")
  // TODO: eigenes Konto laden (AccountService) -> Feld "From"
  // TODO: Signals für Zielkonto, Betrag, Empfängername, Erfolgsmeldung

  onTargetChanged(accountNr: string): void {
    // TODO: Empfänger suchen und unterhalb des Feldes anzeigen (R2.2)
  }

  onPay(): void {
    // TODO: TransactionService.createTransaction(...)
  }

  startOver(): void {
    // TODO: Formular zurücksetzen
  }
}
