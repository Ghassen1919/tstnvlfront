import { Injectable } from '@angular/core';
import { Category } from '../models/category.model';
import { catchError, EMPTY, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
private apiUrl = "http://localhost:8085/category"
  constructor(private httpClient : HttpClient , private toaster: ToastrService) { }

   public getCategories() :Observable<Category[]>
    { 
      return this.httpClient.get<Category[]>(`${this.apiUrl}/getCategories`).pipe(
        catchError((error) => {
          this.toaster.error(error.error.errors, error.error.message ?? 'Une erreur s\'est produite');
          return EMPTY;
        })
      );
    }
    public getCategoryById(id: number): Observable<Category> {
  return this.httpClient.get<Category>(`${this.apiUrl}/getcategoryById/${id}`).pipe(
    catchError((error) => {
       this.toaster.error(error.error.errors, error.error.message ?? 'Une erreur s\'est produite');
      return EMPTY;
    })
  );
}
}
