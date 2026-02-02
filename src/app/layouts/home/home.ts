import { Component } from '@angular/core';
import { ProductList } from '../../features/products/product-list/product-list';
import { Banner } from '../../shared/components/banner/banner';

@Component({
  selector: 'app-home',
  imports: [ProductList,Banner],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
