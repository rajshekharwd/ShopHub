import { Router } from '@angular/router';
import { Component, inject, OnInit, signal, ViewChild, ViewContainerRef } from '@angular/core';
import { ProductService } from '../../../core/services/productServices/product';
import { IProduct, IProductResponse } from '../../../core/models/product';
import { AsyncPipe, CommonModule } from '@angular/common';
import { selectAllProducts, selectCategoryNames, selectFilteredProducts, selectLoading } from '../../../state/products/products.selectors';
import {  Store } from '@ngrx/store';
import { loadProducts, selectCategory, selectFilter, selectProduct } from '../../../state/products/products.actions';
import { addToCart } from '../../../state/cart/cart.actions';
import { take } from 'rxjs';
import { isInWishlist } from '../../../state/wishlist/wishlist.selectors';
import { addToWishList, removeFromCart } from '../../../state/wishlist/wishlist.actions';
import { CurrencyPipe } from '../../../shared/pipes/currency-pipe';
import { Modal } from '../../../shared/modal/modal';


@Component({
  selector: 'app-product-list',
  imports: [CommonModule,AsyncPipe,CurrencyPipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',

 
})
export class ProductList implements OnInit {
 private router = inject(Router);
  private productService = inject(ProductService);

// products = signal<IProduct[]>([]);
// allProducts = signal<IProduct[]>([]);
// productsCategories = signal<string[]>([]);

private store = inject(Store);
loading$ = this.store.select(selectLoading);
categories$ = this.store.select(selectCategoryNames);
products$ = this.store.select(selectFilteredProducts);


onCategoryChange(category: string) {
  this.store.dispatch(selectCategory({ category }));
  this.store.dispatch(selectFilter({ filter: '' })); 
}

ngOnInit() {
  this.store.dispatch(loadProducts());
  //  this.getProducts();
}

  // getProducts(): void {
  //   this.productService.getProducts().subscribe({
  //     next: (data: IProductResponse) => {
  //       if(data.status == 1){  
  //     this.allProducts.set(data.data);
  //     this.products.set(data.data);
  //      this.productsCategories.set([
  //       'All Products',
  //       ...new Set(data.data.map(p => p.categoryName))
  //     ]);

  //       }
  //     },
  //     error: (err) => {
  //       console.error('Error fetching products:', err);
  //     }
  //   });
  // }


// filterByCategory(category: string) {
//   if (category === 'All Products') {
//     this.products.set(this.allProducts());
//   } else {
//     this.products.set(
//       this.allProducts().filter(p => p.categoryName === category)
//     );
//   }
// }


productDetails(id: number) {
   this.store.dispatch(selectProduct({ productId: id }));
  this.router.navigate(['/home/product-details', id]);
}

addToCart(product: IProduct) {

  this.store.dispatch(addToCart({
    item: {
      productId: product.id,
      name: product.title,
      price: product.sellingPrice,
      quantity: 1
    }
  }));

}

isInWishlist(productId: number) {
  return this.store.select(isInWishlist(productId));
}

toggleWishlist(product: IProduct) {
  this.store.select(isInWishlist(product.id))
    .pipe(take(1))
    .subscribe(exists => {
      if (exists) {
        this.store.dispatch(removeFromCart({ product: product.id }));
      } else {
        this.store.dispatch(addToWishList({ product }));
      }
    });
}




// @ViewChild('modalHost', { read: ViewContainerRef })
//   modalHost!: ViewContainerRef;

//   openModal() {
//     this.modalHost.clear();   // clear previous

//     const modalRef = this.modalHost.createComponent(Modal);

//     modalRef.instance.title = 'Success';
//     modalRef.instance.message = 'User created successfully';
//       modalRef.instance.closed.subscribe(() => {
//     modalRef.destroy();
//   });
//   }

}
