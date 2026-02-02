import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectCartItems, selectSubtotalAmount, selectTaxAmount, selectTotalAmount } from '../../../state/cart/cart.selectors';
import { AsyncPipe } from '@angular/common';
import { ICartItem } from '../../../core/models/product';
import { decrementQuantity, incrementQuantity, removeFromCart } from '../../../state/cart/cart.actions';
import { CurrencyPipe } from '../../../shared/pipes/currency-pipe';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart-details',
  imports: [AsyncPipe,CurrencyPipe],
  templateUrl: './cart-details.html',
  styleUrl: './cart-details.css',
})
export class CartDetails {
  private router = inject(Router)
  private store = inject(Store);
cartItems$ = this.store.select(selectCartItems);
subtotal$ = this.store.select(selectSubtotalAmount);
tax$ = this.store.select(selectTaxAmount)
totalAmount = this.store.select(selectTotalAmount)

removeItem(item: ICartItem) {
  this.store.dispatch(removeFromCart({ productId: item.productId }));
}

increment(item: ICartItem) {
  this.store.dispatch(incrementQuantity({ productId: item.productId }));
}

decrement(item: ICartItem) {
  this.store.dispatch(decrementQuantity({ productId: item.productId }));
}

checkout(){
this.router.navigate(['/home/checkout'])
}


}
