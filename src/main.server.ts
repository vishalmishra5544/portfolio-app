import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';

// Build-time entry point: used only to prerender the page to static HTML.
const bootstrap = () => bootstrapApplication(AppComponent, config);

export default bootstrap;