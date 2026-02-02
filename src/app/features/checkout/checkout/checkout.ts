import { Component, computed, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import {
  selectCartItems,
  selectSubtotalAmount,
  selectTaxAmount,
  selectTotalAmount,
} from '../../../state/cart/cart.selectors';
import { AsyncPipe } from '@angular/common';
import { CurrencyPipe } from '../../../shared/pipes/currency-pipe';
import { map } from 'rxjs';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  imports: [AsyncPipe, CurrencyPipe, ReactiveFormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {
  form = new FormGroup({
    payment: new FormControl('card'),
  });

  private store = inject(Store);
  cartItems$ = this.store.select(selectCartItems);
  subtotal$ = this.store.select(selectSubtotalAmount);
  tax$ = this.store.select(selectTaxAmount);
  totalAmount = this.store.select(selectTotalAmount);
  totalItems$ = this.cartItems$.pipe(
    map((items) => items.reduce((total, item) => total + item.quantity, 0))
  );
}
