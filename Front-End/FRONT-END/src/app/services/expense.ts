import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Expense {
  id?: number;
  title: string;
  amount: number;
  category: string;
  date: string;
  description?: string;
  created_at?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ExpenseService {
  private readonly apiUrl = 'http://localhost:4000/api/expenses';

  constructor(private http: HttpClient) {}

  list(): Observable<Expense[]> {
    return this.http.get<Expense[]>(this.apiUrl);
  }

  create(expense: Expense): Observable<Expense> {
    return this.http.post<Expense>(this.apiUrl, expense);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
