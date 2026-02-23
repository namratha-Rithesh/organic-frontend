import { Component, OnInit } from '@angular/core';
import {  Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {

  CartItems: any[] = [];
  total = 0;

  constructor(private cartService:CartService, private router:Router, private toastr: ToastrService) { }

  ngOnInit(): void {
    this.cartService.cartItems$.subscribe(items =>{
      this.CartItems = items;
      this.total = this.cartService.getTotal();
    })
  }

  placeOrder(): void{
    this.toastr.success('Thank you for shopping with us!',
    'Order Placed 🎉');

    setTimeout(() =>{
      this.cartService.clearCart();
      this.router.navigate(['/productList/all']);
    }, 3000);
  }

}
