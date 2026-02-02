import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { MainLayouts } from './layouts/main-layouts/main-layouts';
import { Home } from './layouts/home/home';
import { CartDetails } from './features/cart/cart-details/cart-details';
import { ProductDetails } from './features/products/product-details/product-details';

export const routes: Routes = [
    {path: '', redirectTo: 'login', pathMatch: 'full'},  
    {path: 'login', component: Login},
    {path: 'sign-Up', component: Register},
 

{
  path: 'home',
  component: MainLayouts,
  children: [
     {
      path: '',
      component: Home
    },
    {
      path: 'cart-details',
      component: CartDetails
    },
    {
      path: 'product-details/:id',
      component: ProductDetails
    },
    {
      path: 'profile-details',
      
      loadComponent: () =>
    import('./features/auth/profile-details/profile-details')
      .then(m => m.ProfileDetails)

    },
      {
      path: 'wishlist',  
      loadComponent: () =>
    import('./features/wishlist/wishlist')
      .then(m => m.Wishlist)
    },
    {path:'checkout',loadComponent:() => import('./features/checkout/checkout/checkout').then(m=> m.Checkout)},
    {path:'oders', loadComponent:()=> import('./features/orders/orders/orders').then(m => m.Orders)}

  ]
}
 
];
