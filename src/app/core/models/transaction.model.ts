// Transaktionen (Transaction Service) – R2.1 bis R2.7

/** Eine Transaktion, wie sie in der Übersicht angezeigt wird (Source, Target, Amount, Balance). */
export interface Transaction {
  // TODO: Felder gemäss Swagger ergänzen
}

/** Daten für eine neue Zahlung (R2.1). */
export interface TransactionRequest {
  // TODO: Ziel-Kontonummer, Betrag
}

/** Antwort beim Abfragen der Transaktionen (für das Paging, R2.7). */
export interface TransactionPage {
  // TODO: Liste der Transaktionen + Gesamtanzahl
}
