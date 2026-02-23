import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { CartItem } from '../models/cart-item';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private readonly CART_KEY = 'cart_items';

  private cartItems: CartItem[] = [];

  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  cartItems$ = this.cartItemsSubject.asObservable();

  private cartCountSubject = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCountSubject.asObservable();


  constructor() {
    this.loadCartFromStorage();
   }

  addToCart(product: any):void{
    console.log("Add to cart called", product);
  const existing = this.cartItems.find(item => item.id === product.id);

  if(existing){
    existing.quantity += 1;
  } else {
    this.cartItems.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  this.updateCart();
  }

  private updateCart(): void{
    console.log("Update cart called", this.cartItems);
    this.cartItemsSubject.next([...this.cartItems]);
    this.cartCountSubject.next(
      this.cartItems.reduce((sum,i)=> sum+i.quantity, 0)
    );

    localStorage.setItem(this.CART_KEY, JSON.stringify(this.cartItems));
    console.log('Saved to localStorage');
  }

  getTotal():number{
    return this.cartItems.reduce((total,item)=> total+item.price * item.quantity, 0);
  }

  updateQty(id:number, qty:number):void{
    const item = this.cartItems.find(i => i.id === id);

    if(item && qty >0){
      item.quantity = qty;
      this.updateCart();
    }
  }

  removeFromCart(id:number): void{
    this.cartItems = this.cartItems.filter(item => item.id!==id);
    this.updateCart();
  }

  private loadCartFromStorage(): void{
    const storedCart = localStorage.getItem(this.CART_KEY);

    if(storedCart){
      try{
        this.cartItems = JSON.parse(storedCart);
      } catch {
        this.cartItems = [];
        localStorage.removeItem(this.CART_KEY);
      }
      this.cartItemsSubject.next([...this.cartItems]);
      this.cartCountSubject.next(
        this.cartItems.reduce((sum,i)=> sum+i.quantity,0)
      );
    }
  }

  clearCart(): void{
    this.cartItems = [];
    this.cartItemsSubject.next([]);
    this.cartCountSubject.next(0);
    localStorage.removeItem(this.CART_KEY);
  }

  getQuantity(productID: number): number{
    const item = this.cartItems.find(item => item.id === productID);
    return item? item.quantity : 0;
  }

  decreaseQuantity(productID: number): void{
    const item = this.cartItems.find(item => item.id === productID);

    if(!item) return;

    if(item.quantity > 1){
      item.quantity--;
    } else {
      this.cartItems = this.cartItems.filter(i => i.id!==productID);
    }
    this.updateCart();
    }

  }



