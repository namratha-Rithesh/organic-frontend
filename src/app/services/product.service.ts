import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Products } from '../models/products';
import { Banner } from '../models/banner';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private API_URL = environment.apiUrl;

   constructor(private http:HttpClient) { }

  getProducts(): Observable<Products[]> {
    return this.http.get<Products[]>(`${this.API_URL}/products`);
  }

  getCategories(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/categories`);
  }

  getBanners(): Observable<Banner[]> {
    return this.http.get<Banner[]>(`${this.API_URL}/banners`);
  }
}
