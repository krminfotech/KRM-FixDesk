import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ApiResponse } from '../models/api-response.model';
import { environment } from '../../../environments/environment';

const JSON_HEADERS = new HttpHeaders({ 'Content-Type': 'application/json' });

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  get<T>(path: string, params?: Record<string, string>): Observable<ApiResponse<T>> {
    return this.http
      .get<ApiResponse<T>>(this.apiUrl + path, { headers: JSON_HEADERS, params: params as {} })
      .pipe(catchError((err) => throwError(() => err)));
  }

  post<T>(path: string, body: unknown): Observable<ApiResponse<T>> {
    return this.http
      .post<ApiResponse<T>>(this.apiUrl + path, body, { headers: JSON_HEADERS })
      .pipe(catchError((err) => throwError(() => err)));
  }

  put<T>(path: string, body: unknown): Observable<ApiResponse<T>> {
    return this.http
      .put<ApiResponse<T>>(this.apiUrl + path, body, { headers: JSON_HEADERS })
      .pipe(catchError((err) => throwError(() => err)));
  }

  delete<T>(path: string, params?: Record<string, string>): Observable<ApiResponse<T>> {
    return this.http
      .delete<ApiResponse<T>>(this.apiUrl + path, { headers: JSON_HEADERS, params: params as {} })
      .pipe(catchError((err) => throwError(() => err)));
  }
}
