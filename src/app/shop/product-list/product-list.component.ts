import { Component, OnInit, ViewChild } from '@angular/core';
import { ProductService } from 'src/app/services/product.service';
import { Products } from 'src/app/models/products';
import { CartService } from 'src/app/services/cart.service';
import { ActivatedRoute } from '@angular/router';
import { Banner } from 'src/app/models/banner';
import SwiperCore, { Autoplay, Navigation, Pagination, EffectFade } from 'swiper';
import { SwiperComponent } from 'swiper/angular';

SwiperCore.use([Autoplay, Navigation, Pagination, EffectFade]);

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {

  products: Products[] = [];
  filteredProducts: any[] = [];
  banners: Banner[] = [];

  @ViewChild(SwiperComponent) swiper?: SwiperComponent;  

  selectedCategory = 'all';
  searchText = '';

  minPrice = 0;
  maxPrice = 1000;

  priceRange = 500;

  DEFAULT_MIN = 0;
  DEFAULT_MAX = 500;

  sortBy = '';

  selectedProduct : Products | null = null;
  showModal = false;

  constructor(private productService:ProductService, private cartService:CartService, private route:ActivatedRoute) { }

  ngOnInit(): void {

    setTimeout(() => {
       this.loadBanners();

      // 🔥 force swiper to re-calc slides
      setTimeout(() => {
        this.swiper?.swiperRef.update();
      });
    }, 0);

    // Read category from URL
    this.route.paramMap.subscribe(params => {
      this.selectedCategory = params.get('category') || 'all';
      this.loadProducts();
    });

    // Searching
    this.filteredProducts = this.products;
    console.log(this.filteredProducts);

    // Listen to search text
    this.route.queryParamMap.subscribe(params => {
    this.searchText = params.get('search') || '';
    this.loadProducts();
    });
  }

  // Load Banners
  loadBanners(): void{
    // SwiperCore.use([EffectFade]);
    this.productService.getBanners().subscribe({
      next: (data) => this.banners = data,
      error: (err) => console.log("Banner load failed", +err)
  });
  }

  // Load Products from API
    loadProducts(): void{
      this.productService.getProducts().subscribe(products =>{
        this.products = products;
        this.applyFilters();
      });
    }

    // Apply category + search filters
  applyFilters(): void{
    this.filteredProducts = this.products.filter(product => {

      const matchCategory = 
        this.selectedCategory === 'all' ||
        product.category === this.selectedCategory;

      const matchSearch =
        product.name.toLowerCase().includes(this.searchText.toLowerCase());

      const matchPrice = 
        product.price >= this.minPrice &&
        product.price <= this.priceRange;

      return matchCategory && matchSearch && matchPrice;
    });

    // For sorting
    this.filteredProducts = this.applySort(this.filteredProducts);
  }

  // Modal
  openProduct(product: Products){
    document.body.style.overflow = 'hidden';
    this.selectedProduct = product;
    this.showModal = true;
  }

  closeModal(){
    document.body.style.overflow = '';
    this.showModal = false;
    this.selectedProduct = null;
  }

  applySort(products: Products[]): Products[]{
    switch(this.sortBy){
      case 'priceAsc':
        return products.sort((a,b) => a.price - b.price);

      case 'priceDesc':
        return products.sort((a,b) => b.price - a.price);

      case 'nameAsc':
        return products.sort((a,b) =>
        a.name.localeCompare(b.name));

      case 'nameDesc':
        return products.sort((a,b) =>
        b.name.localeCompare(a.name));

      default:
        return products;
    }
  }

  clearFilters(): void{
    this.selectedCategory = 'all';
    this.searchText = '';
    this.priceRange = this.DEFAULT_MAX;

    this.filteredProducts = [...this.products];
  }

  addToCart(product:Products): void{
    this.cartService.addToCart(product);
  }

  getQty(product: Products): number{
    return this.cartService.getQuantity(product.id);
  }

  increase(product: Products): void{
    this.cartService.addToCart(product);
  }

  decrease(product: Products): void{
    this.cartService.decreaseQuantity(product.id);
  }
}
