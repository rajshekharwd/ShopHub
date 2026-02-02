import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap, of, timer, delay } from 'rxjs';
import * as ProductsActions from './products.actions';
import { ProductService } from '../../core/services/productServices/product';

@Injectable()
export class ProductsEffects {
 private actions$ = inject(Actions);              // ✅ FIX
  private productService = inject(ProductService);
 
// constructor() {
//   this.actions$.subscribe(action => {
//   console.log('Every action:', action)
// })
// }

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductsActions.loadProducts),
      switchMap(() =>
        this.productService.getProducts().pipe(
          delay(100),
          map(res =>
             {
          return ProductsActions.loadProductsSuccess({ products: res.data });
        }),
          catchError(() =>
            of(ProductsActions.loadProductsFailure({ error: 'Failed to load products' }))
          )
        )
      )
    )
  );

 
}
