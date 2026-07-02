import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError, tap } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('techstore_token');

  const reqClonado = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(reqClonado).pipe(
    tap(() => {
      console.log(`[Interceptor] ${req.method} → ${req.url}`);
    }),
    catchError((error: HttpErrorResponse) => {
      switch (error.status) {
        case 401:
          console.warn('[Interceptor] No autorizado — 401');
          localStorage.removeItem('techstore_token');
          localStorage.removeItem('techstore_usuario');
          break;
        case 404:
          console.warn('[Interceptor] No encontrado — 404:', req.url);
          break;
        case 500:
          console.error('[Interceptor] Error servidor — 500');
          break;
        default:
          console.error('[Interceptor] Error HTTP:', error.status);
      }
      return throwError(() => error);
    })
  );
};