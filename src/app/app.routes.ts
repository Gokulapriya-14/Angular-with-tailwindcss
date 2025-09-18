

import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';


export const routes: Routes = [
  { path: '', redirectTo: 'register', pathMatch: 'full' },
  { path: 'register', component: Register },
  { path: 'login', component: Login },
];
