// cart.actions.ts
import { createAction, props } from '@ngrx/store';
import { ICartItem } from '../../core/models/product';


export const addToCart = createAction(
  '[Cart] Add To Cart',
  props<{ item: ICartItem }>()
);

export const removeFromCart = createAction(
    '[Cart] Remove From Cart',
    props<{productId:number}>()
)
export const incrementQuantity = createAction(
  '[Cart] Increment Quantity',
  props<{ productId: number }>()
);

export const decrementQuantity = createAction(
  '[Cart] Decrement Quantity',
  props<{ productId: number }>()
);


