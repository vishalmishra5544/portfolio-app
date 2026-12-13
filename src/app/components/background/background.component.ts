import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, ViewChild, effect } from '@angular/core';
import { injectIsBrowser, prefersReducedMotion } from '../../core/platform';
import { UiService } from '../../core/ui.service';

const GLYPHS = '01{}[]<>/=;:$#&|+-*ABCDEFアイウエオカキクケコ'.split('');
const COLUMN_WIDTH = 22;
const ROW_HEIGHT = 20;
const TICK_MS = 75; // ~13 fps: plenty for falling glyphs, cheap on the main thread
const SCROLL_PAUSE_MS = 160;

/**
 * Fixed backdrop: static colour glows, a faint grid, and a terminal-style "code rain".
 * Built to stay out of the way of scrolling: 1x resolution, low tick rate, and the
 * rain pauses while the page is scrolling or the tab is hidden.
 */
@Component({
  selector: 'app-background',
  standalone: true,
  template: `
    <div class="glow"></div>
    <div class="grid"></div>
    <canvas #canvas></canvas>
  `,
  styles: [
    `
      :host {
        position: fixed;
        inset: 0;
        z-index: -1;
        overflow: hidden;
        pointer-events: none;
        contain: strict;
      }
      canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        opacity: var(--rain-opacity);
      }
      .glow {
        position: absolute;
        inset: 0;
        background: radial-gradient(60vmax 50vmax at 0% 0%, color-mix(in srgb, var(--a2) 22%, transparent), transparent 70%),
          radial-gradient(50vmax 55vmax at 100% 45%, color-mix(in srgb, var(--a1) 11%, transparent), transparent 70%);
      }
      .grid {
        position: absolute;
        inset: 0;
        background-image: linear-gradient(var(--border) 1px, transparent 1px),
          linear-gradient(90deg, var(--border) 1px, transparent 1px);
        background-size: 64px 64px;
        opacity: 0.3;
      }
    `,
  ],
})
export class BackgroundComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvas') private canvasRef!: ElementRef<HTMLCanvasElement>;

  private ctx!: CanvasRenderingContext2D;
  private drops: number[] = [];
  private width = 0;
  private height = 0;
  private timer?: ReturnType<typeof setTimeout>;
  private lastScroll = 0;
  private rgb = '94, 234, 212';
  private readonly isBrowser = injectIsBrowser();
  private readonly reducedMotion = prefersReducedMotion();

  constructor(
    private readonly zone: NgZone,
    ui: UiService
  ) {
    effect(() => {
      ui.theme();
      if (!this.isBrowser) return;
      // Read the token after the theme attribute has been applied.
      queueMicrotask(() => {
        this.rgb =
          getComputedStyle(document.documentElement).getPropertyValue('--particle').trim() || this.rgb;
        if (this.ctx) this.resize();
      });
    });
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;
    this.ctx = this.canvasRef.nativeElement.getContext('2d')!;
    this.zone.runOutsideAngular(() => {
      this.resize();
      window.addEventListener('resize', this.resize, { passive: true });
      window.addEventListener('scroll', this.onScroll, { passive: true });
      if (!this.reducedMotion) this.loop();
    });
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
    if (!this.isBrowser) return;
    window.removeEventListener('resize', this.resize);
    window.removeEventListener('scroll', this.onScroll);
  }

  private readonly onScroll = (): void => {
    this.lastScroll = performance.now();
  };

  private loop(): void {
    const idle = performance.now() - this.lastScroll > SCROLL_PAUSE_MS;
    if (idle && !document.hidden) this.tick();
    this.timer = setTimeout(() => this.loop(), TICK_MS);
  }

  private readonly resize = (): void => {
    const canvas = this.canvasRef.nativeElement;
    // Deliberately 1x: the rain is decorative and a retina-sized canvas quadruples the fill cost.
    this.width = canvas.width = window.innerWidth;
    this.height = canvas.height = window.innerHeight;
    this.ctx.font = `15px 'JetBrains Mono', Consolas, monospace`;
    this.ctx.textBaseline = 'top';

    const columns = Math.ceil(this.width / COLUMN_WIDTH);
    this.drops = Array.from({ length: columns }, () => -Math.floor(Math.random() * 50));

    // Pre-roll so the screen isn't empty on load (and gives a static frame for reduced motion).
    for (let i = 0; i < 70; i++) this.tick();
  };

  private tick(): void {
    const { ctx } = this;

    // Fade previous glyphs towards transparent, leaving trails.
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, 0, this.width, this.height);
    ctx.globalCompositeOperation = 'source-over';

    ctx.fillStyle = `rgba(${this.rgb}, 0.9)`;
    for (let i = 0; i < this.drops.length; i++) {
      const y = this.drops[i] * ROW_HEIGHT;
      if (y >= 0) {
        ctx.fillText(GLYPHS[(Math.random() * GLYPHS.length) | 0], i * COLUMN_WIDTH, y);
      }
      this.drops[i]++;
      if (y > this.height && Math.random() > 0.96) this.drops[i] = -Math.floor(Math.random() * 20);
    }
  }
}
