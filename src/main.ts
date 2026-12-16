import { provideZoneChangeDetection } from '@angular/core';
import { platformBrowser } from '@angular/platform-browser';

import { AppModule } from './app/app.module';

platformBrowser().bootstrapModule(AppModule, {
  // Existing components update fields from asynchronous subscriptions.
  applicationProviders: [provideZoneChangeDetection()],
}).catch((bootstrapError: unknown) => console.error(bootstrapError));
