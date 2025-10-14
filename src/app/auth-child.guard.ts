import { Injectable } from '@angular/core';
import { CanActivateChild, Router, UrlTree } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthChildGuard implements CanActivateChild {
  constructor(private router: Router) {}

  canActivateChild(): boolean | UrlTree {
    const isLoggedIn = !!localStorage.getItem('user');
    console.log('[AuthChildGuard] canActivateChild check:', isLoggedIn);

    if (isLoggedIn) {
      return true;
    } else {
      return this.router.parseUrl('/login');
    }
  }
}
