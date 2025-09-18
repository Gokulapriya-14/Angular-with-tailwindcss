import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { App } from './app/app';
import { Register } from './app/register/register';
import { Login } from './app/login/login';

bootstrapApplication(App, {
  providers: [
    provideRouter([
      { path: '', redirectTo: 'register', pathMatch: 'full' },
      { path: 'register', component: Register },
      { path: 'login', component: Login }
    ])
  ]
}).catch(err => console.error(err));
