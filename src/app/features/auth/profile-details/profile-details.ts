import {  ChangeDetectorRef, Component, inject, OnInit, signal } from '@angular/core';
import { Registion } from '../../../core/services/authServices/registion';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../core/services/productServices/product';


@Component({
  selector: 'app-profile-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile-details.html',
  styleUrls: ['./profile-details.css'],
  
})
export class ProfileDetails implements OnInit {
private registionService = inject(Registion);
private dataservice = inject(ProductService);
 userdetails= signal<any>({});
createdDate = signal<string>('');

name = 'Raja';
constructor() {}
ngOnInit() {
     this.fetchUserProfile();
}

fetchUserProfile() { 
 this.registionService.getUserProfile().subscribe({
  next: (response:any) => {
   
  this.userdetails.set(response?.data);

  
const createdAtString = this.userdetails().createdAt; 
const [datePart] = createdAtString.split(" ");
const [day, month, year] = datePart.split("-");
this.createdDate.set(`${day}-${month}-${year}`);

  },
  error: (error:any) => {
    console.log('Error fetching user profile:', error);
  }
 });  

 }



}