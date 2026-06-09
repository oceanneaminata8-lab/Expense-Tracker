// src/app/services/expense.service.ts  (replaces the old one)
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Category } from './category.service';

export interface Expense {
  id?:          number;
  description:  string;
  amount:       number;
  date:         string;
  categoryId?:  number | null;
  category?:    Category;
  createdAt?:   string;
}

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private readonly api = `${environment.apiUrl}/expenses`;
  constructor(private http: HttpClient) {}

  list(filters?: { category?: number; from?: string; to?: string }): Observable<Expense[]> {
    let params = new HttpParams();
    if (filters?.category) params = params.set('category', filters.category);
    if (filters?.from)     params = params.set('from', filters.from);
    if (filters?.to)       params = params.set('to',   filters.to);
    return this.http.get<Expense[]>(this.api, { params });
  }
  getOne(id: number): Observable<Expense> {
    return this.http.get<Expense>(`${this.api}/${id}`);
  }
  create(payload: Omit<Expense, 'id' | 'category' | 'createdAt'>): Observable<Expense> {
    return this.http.post<Expense>(this.api, payload);
  }
  update(id: number, payload: Partial<Expense>): Observable<Expense> {
    return this.http.put<Expense>(`${this.api}/${id}`, payload);
  }
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
}
