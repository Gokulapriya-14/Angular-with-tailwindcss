import { Routes } from '@angular/router';
import { AuthGuard } from './auth-guard';
import { NonAuthGuard } from './non-auth-guard';
import { Profile } from './profile/profile';
import { Dashboard } from './dashboard/dashboard';
import { AuthChildGuard } from './auth-child.guard';
import { CanDeactivateGuard } from './can-deactivate-guard';
import { ProfileResolver } from './profileresolve';
export const routes: Routes = [
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [AuthGuard],
    canActivateChild: [AuthChildGuard],
    children: [
      { path: '', redirectTo: 'profile', pathMatch: 'full' },
      {
        path: 'profile',
        component: Profile,
        canDeactivate: [CanDeactivateGuard],
         resolve: {
      user: ProfileResolver
    }
      }
      
    ]
  },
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
  { path: '', redirectTo: '/register', pathMatch: 'full' }
];
