// src/app/services/goal.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Goal {
  id?:           number;
  name:          string;
  description?:  string;
  targetAmount:  number;
  savedAmount?:  number;
  targetDate:    string;
  icon?:         string;
  color?:        string;
  bgColor?:      string;
  progress?:     number;  // computed by backend
  createdAt?:    string;
}

@Injectable({ providedIn: 'root' })
export class GoalService {
  private readonly api = `${environment.apiUrl}/goals`;
  constructor(private http: HttpClient) {}

  list(): Observable<Goal[]> {
    return this.http.get<Goal[]>(this.api);
  }
  getOne(id: number): Observable<Goal> {
    return this.http.get<Goal>(`${this.api}/${id}`);
  }
  create(payload: Omit<Goal, 'id' | 'progress' | 'createdAt'>): Observable<Goal> {
    return this.http.post<Goal>(this.api, payload);
  }
  update(id: number, payload: Partial<Goal>): Observable<Goal> {
    return this.http.put<Goal>(`${this.api}/${id}`, payload);
  }
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
}
