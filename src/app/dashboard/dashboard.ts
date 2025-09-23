import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <div class="min-h-screen flex items-center justify-center">
      <h1 class="text-4xl font-bold">Welcome to Dashboard!</h1>
    </div>
  `,
  styles: [`
    div { background: #f0f4f8; }
  `]
})
export class Dashboard {}
