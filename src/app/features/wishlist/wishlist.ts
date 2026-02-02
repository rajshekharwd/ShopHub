import { Router } from '@angular/router';
import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectWishlistCount, selectWishlistItems } from '../../state/wishlist/wishlist.selectors';
import { IProduct } from '../../core/models/product';

import { AsyncPipe } from '@angular/common';
import { removeFromCart } from '../../state/wishlist/wishlist.actions';
import { addToCart } from '../../state/cart/cart.actions';

@Component({
  selector: 'app-wishlist',
  imports: [AsyncPipe],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css',
})
export class Wishlist {
private store = inject(Store);
private router = inject(Router)

  wishlistItems$ = this.store.select(selectWishlistItems);
  selectWishlistCount = this.store.select(selectWishlistCount);

remove(item: IProduct) {
  this.store.dispatch(removeFromCart({ product: item.id }));
}
showPage() {
  this.router.navigate([`/home`]);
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
 this.store.dispatch(removeFromCart({ product: product.id }));
}
}
