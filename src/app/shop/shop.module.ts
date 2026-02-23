import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductListComponent } from './product-list/product-list.component';
import { RouterModule, Routes } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CartComponent } from './cart/cart.component';
import { FormsModule } from '@angular/forms';
import { CategoryComponent } from './category/category.component';
import { AuthGuard } from '../guards/auth.guard';
import { CheckoutComponent } from './checkout/checkout.component';
import { SwiperModule } from 'swiper/angular';

const routes :Routes = [
  {
    path:'',
    component: DashboardComponent,
    canActivateChild: [AuthGuard],
    children: [
      {
        path:'',
        redirectTo: 'productList/all',
        pathMatch: 'full'
      },
      {
        path: 'productList/:category',
        component:ProductListComponent
      },
      {
        path:'cart',
        component: CartComponent
      },
      {
        path:'checkout',
        component: CheckoutComponent
      }
    ]
  }
]

@NgModule({
  declarations: [
    ProductListComponent,
    DashboardComponent,
    NavbarComponent,
    CartComponent,
    CategoryComponent,
    CheckoutComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule ,
    SwiperModule
   ]
})
export class ShopModule { }
