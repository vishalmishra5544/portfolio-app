import { Injectable, signal } from '@angular/core';
import { PROFILE } from '../data/portfolio.data';
import { injectIsBrowser } from './platform';

export type Theme = 'dark' | 'light';

const THEME_KEY = 'vm-theme';

/** Theme, command palette, toast and smooth-scroll state shared across the page. */
@Injectable({ providedIn: 'root' })
export class UiService {
  private readonly isBrowser = injectIsBrowser();

  readonly theme = signal<Theme>(this.initialTheme());
  readonly paletteOpen = signal(false);
  readonly toast = signal<string | null>(null);
  readonly activeSection = signal('home');

  private toastTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    this.applyTheme(this.theme());
  }

  toggleTheme(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    this.applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* storage unavailable: theme just won't persist */
    }
  }

  scrollTo(id: string): void {
    const target = document.getElementById(id);
    if (!target) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', `${location.pathname}${location.search}#${id}`);
  }

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      this.showToast('Email copied to clipboard');
    } catch {
      this.showToast(PROFILE.email);
    }
  }

  showToast(message: string): void {
    clearTimeout(this.toastTimer);
    this.toast.set(message);
    this.toastTimer = setTimeout(() => this.toast.set(null), 2600);
  }

  private initialTheme(): Theme {
    if (!this.isBrowser) return 'dark';
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      /* ignore */
    }
    return 'dark';
  }

  private applyTheme(theme: Theme): void {
    if (!this.isBrowser) return;
    document.documentElement.dataset['theme'] = theme;
  }
}
