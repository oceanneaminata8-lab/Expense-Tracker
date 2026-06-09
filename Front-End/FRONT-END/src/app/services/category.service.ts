// src/app/services/category.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Category {
  id?:     number;
  name:    string;
  icon:    string;
  type:    'income' | 'expense';
  tag:     string;
  color:   string;
  bgColor: string;
}

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly api = `${environment.apiUrl}/categories`;
  constructor(private http: HttpClient) {}

  list(type?: 'income' | 'expense'): Observable<Category[]> {
    const params = type ? new HttpParams().set('type', type) : undefined;
    return this.http.get<Category[]>(this.api, { params });
  }
  getOne(id: number): Observable<Category> {
    return this.http.get<Category>(`${this.api}/${id}`);
  }
  create(payload: Omit<Category, 'id'>): Observable<Category> {
    return this.http.post<Category>(this.api, payload);
  }
  update(id: number, payload: Partial<Category>): Observable<Category> {
    return this.http.put<Category>(`${this.api}/${id}`, payload);
  }
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
}
