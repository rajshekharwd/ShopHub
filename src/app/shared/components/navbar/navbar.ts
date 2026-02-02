import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Registion } from '../../../core/services/authServices/registion';
import { Store } from '@ngrx/store';
import { selectCartUniqueCount } from '../../../state/cart/cart.selectors';
import { selectFilter } from '../../../state/products/products.actions';
import { FormControl, ReactiveFormsModule } from '@angular/forms';



@Component({
  selector: 'app-navbar',
  imports: [RouterLink,AsyncPipe, ReactiveFormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
private router = inject(Router);
private registionService = inject(Registion);
private store = inject(Store);
cartCount$ = this.store.select(selectCartUniqueCount);
formFilter = new FormControl('')

onFilter() {
 
  const value = this.formFilter.value ?? '';
  this.store.dispatch(selectFilter({ filter: value }));
}
  cartDetails() {
    this.router.navigate(['/home/cart-details']);
  }
   wishlist() {
    this.router.navigate(['/home/wishlist']);
  }
  
  routerhome() {
    this.router.navigate(['/home']);
  }

logout() {
 this.registionService.logout();
}
 
}
