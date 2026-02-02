import { Login } from './../../../features/auth/login/login';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { environment } from '../../../../../src/app/environments/environment';
import { apiEndPont } from '../../../shared/apiEndPoint';
import { ILogin, ILoginResponse, IRegistion, IRegistrationResponse } from '../../models/registion';
import { catchError } from 'rxjs';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class Registion {
private httpClient = inject(HttpClient);
private baseUrl = environment.apiUrl;
private Endpoint = apiEndPont;
private router = inject(Router);
  registerUser(registionData: IRegistion) {
    return this.httpClient.post<IRegistrationResponse>(this.baseUrl + this.Endpoint.register, registionData).pipe(
      catchError((error:HttpErrorResponse) => {
        console.error('Registration error:', error);
        throw error;
      })
    );
  }

  LoginUser(loginData: ILogin) {
    return this.httpClient.post<ILoginResponse>(this.baseUrl + this.Endpoint.login, loginData).pipe(
      catchError((error:HttpErrorResponse) => {
        console.error('Login error:', error);
        throw error;
      })
    );
}

getUserProfile(){
 
  return this.httpClient.get<any>(this.baseUrl + this.Endpoint.userDetails).pipe(
    catchError((error:HttpErrorResponse) => {
 throw error;
    }
  ));
} 




 private platformId = inject(PLATFORM_ID);

  getJWTToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('accessToken');
    }
    return null;
  }

logout() {
   localStorage.removeItem('auth');
  localStorage.clear();
  this.router.navigate(['/login']);
   localStorage.removeItem('auth');
}
refreshToken() {
  return this.httpClient.post(this.baseUrl + this.Endpoint.refreshToken, {
    refreshToken: localStorage.getItem('refreshToken')
  });
// scheduleAutoLogout() {

//   const loginTime = Number(localStorage.getItem('loginTime'));
//   const expires = Number(localStorage.getItem('expiresInMinutes'));

//   const expiryTime = loginTime + expires * 60000;
//   const remaining = expiryTime - Date.now();

//   if (remaining > 0) {
//     setTimeout(() => {
//       this.logout();
//     }, remaining);
//   } else {
//     this.logout();
//   }
// }


}



}