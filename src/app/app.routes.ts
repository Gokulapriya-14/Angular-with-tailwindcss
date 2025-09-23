import { Routes } from '@angular/router';
import { AuthGuard } from './auth-guard';
import { NonAuthGuard } from './non-auth-guard';

export const routes: Routes = [
  { 
    path: 'register', 
    loadComponent: () => import('./register/register').then(m => m.Register),
    canActivate: [NonAuthGuard]  
  },
  { 
    path: 'login', 
    loadComponent: () => import('./login/login').then(m => m.Login),
    canActivate: [NonAuthGuard]
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard),
    canActivate: [AuthGuard]
  },
  { path: '', redirectTo: '/register', pathMatch: 'full' }
];
