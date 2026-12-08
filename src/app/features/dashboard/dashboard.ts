import { Component } from '@angular/core';
import { NewPayment } from './new-payment/new-payment';
import { TransactionList } from './transaction-list/transaction-list';

@Component({
  imports: [NewPayment, TransactionList],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  // Container-Komponente: links "New Payment", rechts "Latest Transactions" (R2.5)
}
