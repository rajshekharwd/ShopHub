// cart.selectors.ts
import { createSelector, createFeatureSelector } from '@ngrx/store';
import { CartState } from './cart.state';

export const selectCart = createFeatureSelector<CartState>('cart');

export const selectCartItems = createSelector(
  selectCart,
  (state) => state?.items ?? []
);

export const selectCartCount = createSelector(
  selectCart,
  (state) =>
    state?.items?.reduce((sum, item) => sum + item.quantity, 0) ?? 0
);

export const selectCartUniqueCount = createSelector(
  selectCart,
  (state) => state?.items?.length ?? 0
);

export const selectSubtotalAmount  = createSelector(
  selectCart,
  (state) => state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
);

export const selectTaxAmount  = createSelector(
 selectSubtotalAmount,
  (subTotal) => subTotal * 0.18
);
export const selectTotalAmount  = createSelector(
  selectSubtotalAmount,
  selectTaxAmount,
  (subtotal, tax) => subtotal + tax
);

