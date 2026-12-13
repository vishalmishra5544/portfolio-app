import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, ViewChild, computed } from '@angular/core';
import { injectIsBrowser } from '../../core/platform';
import { UiService } from '../../core/ui.service';

const FILES: Record<string, string> = {
  home: 'vishal.ts',
  career: 'career.md',
  achievements: 'achievements.json',
  projects: 'projects.ts',
  'coding-profile': 'coding-profile.yml',
  education: 'education.md',
  interests: 'interests.json',
  contact: 'contact.sh',
};

/** Editor-style status bar pinned to the bottom: branch, current "file", scroll position. */
@Component({
  selector: 'app-status-bar',
  standalone: true,
  template: `
    <span class="branch">⎇ main</span>
    <span class="file">{{ file() }}</span>
    <span class="spacer"></span>
    <span class="wide">Ln <b #position>0</b>%</span>
    <span class="wide">UTF-8</span>
    <span class="wide">{{ ui.theme() === 'dark' ? 'Dark+' : 'Light+' }}</span>
    <button type="button" (click)="ui.paletteOpen.set(true)">Ctrl+K</button>
  `,
  styles: [
    `
      :host {
        position: fixed;
        inset: auto 0 0;
        z-index: 45;
        height: 26px;
        display: flex;
        align-items: center;
        gap: 1.1rem;
        padding: 0 0.9rem;
        font-family: var(--font-mono);
        font-size: 0.7rem;
        color: var(--muted);
        background: var(--code-chrome);
        border-top: 1px solid var(--border);
      }
      .branch {
        align-self: stretch;
        display: flex;
        align-items: center;
        margin-left: -0.9rem;
        padding: 0 0.9rem;
        background: var(--grad);
        color: var(--on-grad);
        font-weight: 500;
      }
      .file {
        color: var(--text);
      }
      .spacer {
        flex: 1;
      }
      b {
        font-weight: 400;
      }
      button {
        color: var(--a1);
      }
      @media (max-width: 600px) {
        .wide {
          display: none;
        }
      }
    `,
  ],
})
export class StatusBarComponent implements AfterViewInit, OnDestroy {
  @ViewChild('position') private position!: ElementRef<HTMLElement>;

  private readonly isBrowser = injectIsBrowser();

  readonly file = computed(() => FILES[this.ui.activeSection()] ?? 'vishal.ts');

  constructor(
    readonly ui: UiService,
    private readonly zone: NgZone
  ) {}

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;
    this.zone.runOutsideAngular(() => window.addEventListener('scroll', this.onScroll, { passive: true }));
  }

  ngOnDestroy(): void {
    if (!this.isBrowser) return;
    window.removeEventListener('scroll', this.onScroll);
  }

  private readonly onScroll = (): void => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.position.nativeElement.textContent = String(max > 0 ? Math.round((window.scrollY / max) * 100) : 0);
  };
}
