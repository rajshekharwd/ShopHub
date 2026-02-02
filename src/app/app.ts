import { Component, OnInit, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('frontend-shophub');

 

  ngOnInit() {
 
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

}
