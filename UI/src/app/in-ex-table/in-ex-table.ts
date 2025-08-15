import { Component, Input, OnInit } from '@angular/core';
import { MaterialModule } from '../material/material-module';
import { MatTableDataSource } from '@angular/material/table';
import { Transaction } from '../maintenance/maintenance';
import { NumberPipe } from '../number-pipe';

@Component({
  selector: 'in-ex-table',
  imports: [MaterialModule, NumberPipe],
  templateUrl: './in-ex-table.html',
  styleUrl: './in-ex-table.scss'
})
export class InExTable implements OnInit{
  
  @Input() type: 'CREDIT' | 'DEBIT' = 'CREDIT';
  @Input() transactions: Transaction[] = [];

  columns: string[] = ['id', 'date', 'description', 'amount'];
  dataSource = new MatTableDataSource<Transaction>();
  transactionsToDisplay: Transaction[] = [];

  ngOnInit(): void {
    this.transactionsToDisplay = this.transactions.filter(
      (t) => t.type == this.type
    );
    this.dataSource.data = this.transactionsToDisplay;
  }
}
