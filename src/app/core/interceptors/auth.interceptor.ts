import { HttpInterceptorFn } from '@angular/common/http';

/**
 * Hängt das JWT Token an jeden Request ans Backend an
 * (Header: Authorization: Bearer <token>).
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // TODO: Token aus dem TokenStorageService holen und Request mit req.clone(...) erweitern
  return next(req);
};
