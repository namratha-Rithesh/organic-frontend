import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { map } from 'rxjs/operators';
import { CartService } from './cart.service';
import { User } from '../models/user';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  private readonly API_URL = environment.apiUrl;
  private readonly TOKEN_KEY = 'user_token';
  

  constructor(private http: HttpClient, private cartService: CartService) { }

  register(user: User): Observable<User>{
    return this.http.post<User>(`${this.API_URL}/users`, user);
  }

  checkUserExists(email: string): Observable<boolean> {
    return this.http
      .get<User[]>(`${this.API_URL}/users?email=${email}`)
      .pipe(map(users => users.length > 0));
  }


  login(credentials: {email: string; password: string}): Observable<any>{
    return this.http.get<User[]>(`${this.API_URL}/users?email=${credentials.email}`) 
      .pipe(
        map(users =>{
          if(!users.length){
            throw new Error('User not found');
          }

          const user = users[0];

          if(user.password != credentials.password){
            throw new Error('Invalid password');
          }

          //mock token
          localStorage.setItem(this.TOKEN_KEY, 'mock-jwt-token');
          localStorage.setItem('logged user', JSON.stringify(user));

          return user;
        })
      )
  }

  logOut(): void{
    localStorage.removeItem(this.TOKEN_KEY);
    this.cartService.clearCart();
  }

  isLoggedIn(): boolean {
    // Check if a token exists in storage to determine login status
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  forgotPassword(email: string){
    return this.http.get<User[]>(`${this.API_URL}/users?email=${email}`)
  };

  resetPassword(userId:string, newPassword:string){
    return this.http.patch(`${this.API_URL}/users/${userId}`, {password: newPassword});
  }
}
