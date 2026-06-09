// src/app/services/income.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Category } from './category.service';

export interface Income {
  id?:         number;
  description: string;
  amount:      number;
  date:        string;
  categoryId?: number | null;
  category?:   Category;
  createdAt?:  string;
}

@Injectable({ providedIn: 'root' })
export class IncomeService {
  private readonly api = `${environment.apiUrl}/income`;
  constructor(private http: HttpClient) {}

  list(filters?: { category?: number; from?: string; to?: string }): Observable<Income[]> {
    let params = new HttpParams();
    if (filters?.category) params = params.set('category', filters.category);
    if (filters?.from)     params = params.set('from', filters.from);
    if (filters?.to)       params = params.set('to',   filters.to);
    return this.http.get<Income[]>(this.api, { params });
  }
  getOne(id: number): Observable<Income> {
    return this.http.get<Income>(`${this.api}/${id}`);
  }
  create(payload: Omit<Income, 'id' | 'category' | 'createdAt'>): Observable<Income> {
    return this.http.post<Income>(this.api, payload);
  }
  update(id: number, payload: Partial<Income>): Observable<Income> {
    return this.http.put<Income>(`${this.api}/${id}`, payload);
  }
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
}
