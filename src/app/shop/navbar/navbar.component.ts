import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { CartService } from 'src/app/services/cart.service';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  cartCount:number = 0;

  searchText = '';
  private searchTimer: any;

  constructor(private router:Router, private authService: AuthService,private cartService:CartService,
     private productService:ProductService) { }

  ngOnInit(): void {
    this.cartService.cartCount$.subscribe(count => {
      this.cartCount = count;
  })
  }

  logout(): void{
    this.authService.logOut();
    this.router.navigate(['/auth/login']);
  }

  onSearch(): void{
    // Cancelling previous timer
    clearTimeout(this.searchTimer);

    // Start new timer
    this.searchTimer = setTimeout(() => {
      console.log("Timer started");
          this.router.navigate([], {
        queryParams: { search: this.searchText },
        queryParamsHandling: 'merge'
      })
    }, 300);
    console.log("Timer stopped");
  }

  clearSearch(): void{
     this.searchText = '';
      this.onSearch();
  }


}
