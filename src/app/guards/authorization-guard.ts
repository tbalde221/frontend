import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';
import { inject } from '@angular/core';

export const authorizationGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);
  if (auth.isAuthenticated) {
    let requiredRoles = route.data['roles'];
    let userRoles = auth.roles;
    for (let role of userRoles) {
      if (requiredRoles.includes(role)) {
        return true;
      }
    }
  }
  return false;
};
