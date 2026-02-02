import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router,  } from '@angular/router';
import { Registion } from '../../../core/services/authServices/registion';
import { IRegistion, IRegistrationResponse } from '../../../core/models/registion';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  progress: boolean = false;
  private router = inject(Router);
   private formBuilder = inject(FormBuilder);
   private registionService = inject(Registion);
  signupForm = this.formBuilder.group({
    name: ['',Validators.required],
    email: ['',Validators.required],
    mobile: ['',Validators.required],
    password: ['',Validators.required],
    confirmpassword: ['',Validators.required],
  });
signUp() {
   
    if (this.signupForm.invalid) {
      return;
    }
    const payload:IRegistion = {
      name: this.signupForm.value.name || '',
      email: this.signupForm.value.email || '',
      mobileNo: this.signupForm.value.mobile || '',
      password: this.signupForm.value.password  || ''
    }
    this.registionService.registerUser(payload).subscribe({
      next: (response) => {
        if (response.status === 1) {
         alert(response.message);
        this.router.navigate(['/login']); 
          
        }
           
  },error: (error) => {
        if (error.error && error.error.message) {
        alert(error.error.message);  // Show backend message
      } else {
        alert("Something went wrong. Try again.");
      }
      }
    });
  }
routeLoginPage() {
    this.router.navigate(['/login']);
  }
  checkConfirmpassword() {
    const password = this.signupForm.get('password')?.value;
    const confirmPassword = this.signupForm.get('confirmpassword')?.value;
    this.progress = password !== confirmPassword;

} 
}