import { IProductResponse } from './../../models/product';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../src/app/environments/environment';
import { apiEndPont } from '../../../shared/apiEndPoint';
import { catchError, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  
private httpClient = inject(HttpClient);
private baseUrl = environment.apiUrl;
private Endpoint = apiEndPont;

getProducts():Observable<IProductResponse> {
    return this.httpClient.get<IProductResponse>(this.baseUrl + this.Endpoint.product).pipe(
      catchError((error:HttpErrorResponse) => {
        console.error('Registration error:', error);
        throw error;
      })
    )
  }

}
