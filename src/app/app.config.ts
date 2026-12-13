import { ApplicationConfig } from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';

// The site is a single scrolling page (sections are reached via #anchors), so there is
// no router. The page is prerendered at build time; hydration reuses that HTML in the browser.
export const appConfig: ApplicationConfig = {
  providers: [provideClientHydration()],
};