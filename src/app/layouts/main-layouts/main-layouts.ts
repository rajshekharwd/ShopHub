import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../../shared/components/navbar/navbar';

import { Footer } from '../../shared/components/footer/footer';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-main-layouts',
  imports: [RouterOutlet,Navbar,Footer, CommonModule],
  standalone: true,
  templateUrl: './main-layouts.html',
  styleUrl: './main-layouts.css',
})
export class MainLayouts implements OnInit {

  // showPopup = signal(false);

  ngOnInit() {
 
  // setTimeout(() => {
  //   debugger
  //   this.showPopup.set(true);
  // }, 5000);
    // window.addEventListener('storage', (event) => {
    //   debugger
    //   console.log('STORAGE EVENT FIRED', event);

    //   if (event.key === 'auth') {
    //     if (event.newValue) {
    //       console.log('LOGIN FROM OTHER TAB');
    //       this.router.navigate(['/dashboard']);
    //     } else {
    //       console.log('LOGOUT FROM OTHER TAB');
    //       this.router.navigate(['/login']);
    //     }
    //   }
    // });
  }

  //  close() {
  //   this.showPopup.set(false);
  // }
}
