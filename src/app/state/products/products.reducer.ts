import { createReducer, on } from '@ngrx/store';
import * as ProductsActions from './products.actions';
import { initialProductsState } from './products.state';

export const productsReducer = createReducer(
  initialProductsState,

   on(ProductsActions.loadProducts, state => ({
    ...state,
    loading: true
  })),
  on(ProductsActions.loadProductsSuccess, (state, { products }) => ({
    ...state,
    products: products,
    loading: false
  })),
  on(ProductsActions.loadProductsFailure, (state, { error }) => ({
    ...state,
    error,
    loading: false
  })),
  on(ProductsActions.selectCategory, (state, { category }) => ({
  ...state,
  selectedCategory: category
})),

on(ProductsActions.selectProduct, (state, { productId }) => {
  return {
    ...state,
    selectedProductId: productId
  };
})
,
on(ProductsActions.selectFilter, (state, {filter})=>({
  ...state,
  filter

}))

)
