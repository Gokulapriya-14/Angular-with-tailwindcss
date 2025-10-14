import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterModule, RouterOutlet],
  template: `
    <div class="p-4">
      <a 
        routerLink="/login"
        class="text-blue-600 underline hover:text-blue-800"
      >
        Go to Login
      </a>
    </div>

    <div class="min-h-screen flex items-center justify-center">
      <h1 class="text-4xl font-bold">Welcome to Dashboard!</h1>
    </div>

    <router-outlet></router-outlet>
  `,
  styles: [`
    div { background: #f0f4f8; }
  `]
})
export class Dashboard {}
