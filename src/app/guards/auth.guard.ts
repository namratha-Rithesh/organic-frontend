import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanActivateChild, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivateChild {

  constructor(private authService:AuthService, private router:Router) {}

  canActivateChild(): boolean {
      if(this.authService.isLoggedIn()){
        return true;
      } else {
        this.router.navigate(['/auth/login']);
        return false;
      }
  }
  
}
