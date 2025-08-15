import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Transaction } from './maintenance/maintenance';
import { MonthlyTransactions } from './view-data/view-data';

@Injectable({
  providedIn: 'root'
})
export class Api {

  baseUrl: string = 'https://localhost:7031/api/Transaction/';

  constructor(private http: HttpClient) {}

  upsertTransaction(transaction: Transaction){
    return this.http.post<Transaction>(
      this.baseUrl + 'Upsert', 
      transaction);
  }

  getAllTransactions(){
    return this.http.get<Transaction[]>(
      this.baseUrl + 'GetAll'
    )
  }

  deleteTransaction(id: number){
    return this.http.delete(this.baseUrl + 'Delete/' + id, {
      responseType: 'text'
    });
  }

  getMonthlyTransactions(){
    return this.http.get<MonthlyTransactions[]>(
      this.baseUrl + 'GetMonthlyTransactions'
    );
  }

}