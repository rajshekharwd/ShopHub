
   
import { HttpInterceptorFn } from '@angular/common/http';
import { Registion } from '../services/authServices/registion';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(Registion);
  const token = authService.getJWTToken();

  // 1. Clone request & attach access token
  let authReq = req;
  if (token) {
    authReq = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }

  return next(authReq).pipe(
    catchError(err => {

      // 2. If Access Token expired (401) AND not calling refreshToken API
      if (err.status === 401 && !req.url.includes('refreshToken')) {

        return authService.refreshToken().pipe(

          switchMap((res: any) => {
            const newAccess = res.accessToken;
            const refAccess = res.refreshToken;
            if (!newAccess) {
              authService.logout();
              return throwError(() => err);
            }

            // Save new token
            localStorage.setItem('accessToken', newAccess);

            localStorage.setItem('refreshToken', refAccess);

            // 3. Retry original request with new token
            const newReq = req.clone({
              setHeaders: { Authorization: `Bearer ${newAccess}` }
            });

            return next(newReq);
          }),

          catchError(refreshErr => {
            // 4. Refresh token expired -> Logout user
            authService.logout();
            return throwError(() => refreshErr);
          })

        );

      }

      // All other errors: pass ahead
      return throwError(() => err);
    })
  );
};



 


