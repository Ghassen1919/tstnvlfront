import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { Product } from '../models/product.model';
import { catchError, EMPTY, Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ProductService {
 private apiUrl = "http://localhost:8085/product"
  constructor(private httpClient : HttpClient , private toaster: ToastrService) { }
  public getProducts() :Observable<Product[]>
  {
    return this.httpClient.get<Product[]>(`${this.apiUrl}/getProducts`).pipe(
      catchError((error) => {
         this.toaster.error(error.error.errors, error.error.message ?? 'Une erreur s\'est produite');
        return EMPTY;
      })
    );
  }

  public addProduct(product:Product ,categoryId:number){
    return this.httpClient.post<void>(`${this.apiUrl}/addProduct/${categoryId}`, product).pipe(
      catchError((error) => {
  console.error(error); // Debug to see the structure

  if (error.status === 400 && error.error) {
    // error.error is a map: { fieldName: message, ... }
    const messages = Object.values(error.error).join('\n');
    this.toaster.error(messages);
  } else if (error.status === 404 && error.error?.error) {
    // For EntityNotFoundException
    this.toaster.error(error.error.error);
  } else {
    this.toaster.error('Une erreur s\'est produite');
  }
        return EMPTY;
      })
    );
  }
    
  }

