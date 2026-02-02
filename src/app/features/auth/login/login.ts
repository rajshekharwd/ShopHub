import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Registion } from '../../../core/services/authServices/registion';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
private router = inject(Router);
private FormBuilder = inject(FormBuilder);
 private registionService = inject(Registion);
loginForm = this.FormBuilder.group({
  name: ['',Validators.required],
  password: ['',Validators.required],
});
  login() {
    if (this.loginForm.invalid) {
      return;
    }
    const payload = {
      email: this.loginForm.value.name || '',
      password: this.loginForm.value.password || '' 
    };
    this.registionService.LoginUser(payload).subscribe({
      next: (response) => {
  
        if (response.stuts === 1) {
          alert(response.message); 
           localStorage.setItem('auth', 'true');
          localStorage.setItem('accessToken', response.accessToken);
          localStorage.setItem('refreshToken', response.refreshToken);
          localStorage.setItem('expiresInMinutes', response.expiresInMinutes.toString());
          localStorage.setItem('loginTime', Date.now().toString());
          //  this.registionService.scheduleAutoLogout(); // precise timer
          this.router.navigate(['/home']);
        }
      },error: (error) => {
        if (error.error && error.error.message) {
        alert(error.error.message);  
     }}
    });
  }
  routeSignUpPage() {
    this.router.navigate(['/sign-Up']);
  }
}
