import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'; // ✅ Required for Toastr
import { ToastrModule } from 'ngx-toastr';

import { App } from './app/app';
import { routes } from './app/app.routes';

bootstrapApplication(App, {
  providers: [
    importProvidersFrom(
      HttpClientModule,
      BrowserAnimationsModule, // ✅ Required
      ToastrModule.forRoot({
        positionClass: 'toast-center-center',
        timeOut: 3000
      })
    ),
    provideRouter(routes)
  ]
}).catch(err => console.error(err));
