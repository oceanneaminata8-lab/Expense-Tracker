// src/app/services/dashboard.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface MonthlyChart {
  month:    string;
  year:     number;
  income:   number;
  expenses: number;
}

export interface CategoryStat {
  categoryId: number | null;
  name:       string;
  color:      string;
  bgColor:    string;
  icon:       string;
  amount:     number;
}

export interface DashboardData {
  total_income:           number;
  total_expenses:         number;
  balance:                number;
  savings_rate:           number;
  current_month:          { income: number; expenses: number; balance: number };
  monthly_chart:          MonthlyChart[];
  expenses_by_category:   CategoryStat[];
  income_by_category:     CategoryStat[];
  recent_transactions:    any[];
  goals:                  any[];
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private readonly api = `${environment.apiUrl}/dashboard`;
  constructor(private http: HttpClient) {}

  get(): Observable<DashboardData> {
    return this.http.get<DashboardData>(this.api);
  }
}
