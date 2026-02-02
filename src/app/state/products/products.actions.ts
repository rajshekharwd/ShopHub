import { createAction, props } from '@ngrx/store';
import { IProduct } from '../../core/models/product';

export const loadProducts = createAction('[Products] Load Products');

export const loadProductsSuccess = createAction(
  '[Products] Load Products Success',
  props<{ products: IProduct[] }>()  
);

export const loadProductsFailure = createAction(
  '[Products] Load Products Failure',
  props<{ error: string }>()
);


export const selectCategory = createAction(
  '[Products] Select Category',
  props<{ category: string }>()
);

export const selectFilter = createAction(
  '[Products] Select Filter',
  props<{ filter: string }>()
);

export const selectProduct = createAction(
  '[Products] Select Product',
  props<{ productId: number }>()
);