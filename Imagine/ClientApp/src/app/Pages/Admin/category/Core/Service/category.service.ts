import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../../../../environments/environment';
import { ICategory } from '../Interface/ICategory';
import { ApiResponse } from '../../../../../core/IApiResponse';

interface BaseResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private baseUrl = environment.apiUrl + '/api/categories';

  constructor(private http: HttpClient) {}

  private handleResponse<T>(response: BaseResponse<T>): ApiResponse<T> {
    return {
      data: response.data,
      success: response.success,
      message: response.message || ''
    };
  }

  getAll(): Observable<ApiResponse<ICategory[]>> {
    return this.http.get<BaseResponse<ICategory[]>>(this.baseUrl).pipe(
      map(response => this.handleResponse(response))
    );
  }

  getById(id: number): Observable<ApiResponse<ICategory>> {
    return this.http.get<BaseResponse<ICategory>>(`${this.baseUrl}/${id}`).pipe(
      map(response => this.handleResponse(response))
    );
  }

  create(form: FormData): Observable<ApiResponse<number>> {
    return this.http.post<BaseResponse<number>>(this.baseUrl, form).pipe(
      map(response => this.handleResponse(response))
    );
  }

  update(id: number, form: FormData): Observable<ApiResponse<boolean>> {
    return this.http.put<BaseResponse<boolean>>(`${this.baseUrl}/${id}`, form).pipe(
      map(response => this.handleResponse(response))
    );
  }

  delete(id: number): Observable<ApiResponse<boolean>> {
    return this.http.delete<BaseResponse<boolean>>(`${this.baseUrl}/${id}`).pipe(
      map(response => this.handleResponse(response))
    );
  }
}
