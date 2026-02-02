import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectSelectedProduct } from '../../../state/products/products.selectors';
import { loadProducts, selectProduct } from '../../../state/products/products.actions';
import { AsyncPipe } from '@angular/common';
import { take } from 'rxjs';
import { addToCart} from '../../../state/cart/cart.actions';
import { IProduct } from '../../../core/models/product';
import { CurrencyPipe } from '../../../shared/pipes/currency-pipe';

@Component({
  selector: 'app-product-details',
  imports: [AsyncPipe,CurrencyPipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
private store = inject(Store);
private router = inject(Router);
private activatedRoute = inject(ActivatedRoute);

quantity$ = signal<number>(1);
product$ = this.store.select(selectSelectedProduct);


ngOnInit(){

  const productId = Number(this.activatedRoute.snapshot.paramMap.get('id')); 
  this.store.dispatch(selectProduct({ productId: productId }));
this.product$
  .pipe(take(1))
  .subscribe(product => {
    if (!product) {     
      this.store.dispatch(loadProducts());
    }
  });

}

addToCartHandler(product: IProduct) {
   
    this.store.dispatch(addToCart({
      item: {
        productId: product.id,
        name: product.title,
        price: product.sellingPrice,
        quantity: this.quantity$()
      }
    }));
  
  this.router.navigate(['/home/cart-details']);

}

showPage() {
  this.router.navigate([`/home`]);
}
increment() {
  this.quantity$.update(qty => qty + 1);
}

decrement() {
  this.quantity$.update(qty => qty - 1);
}
}