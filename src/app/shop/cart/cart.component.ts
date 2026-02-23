import { Component, OnInit } from '@angular/core';
import { CartItem } from 'src/app/models/cart-item';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {

  cartItems: CartItem[] =[];
  total = 0;

  constructor(private cartService: CartService) { }

  ngOnInit(): void {
    this.cartService.cartItems$.subscribe(items =>{
      console.log(items);
      this.cartItems = items;
      this.total = this.cartService.getTotal();
    })
  }

  changeQty(id:number, qty:number): void{
    if(qty < 1) return;
    this.cartService.updateQty(id, qty);
  }

  remove(id:number): void{
    this.cartService.removeFromCart(id);
  }

}
