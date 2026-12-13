import { Directive, ElementRef, Input, NgZone, OnDestroy, OnInit } from '@angular/core';
import { injectIsBrowser, prefersReducedMotion } from '../core/platform';

/**
 * Animates the host's text from 0 to the bound number when it scrolls into view.
 *
 * The final value is what gets prerendered into the HTML (so crawlers read "3112", not "0").
 * In the browser only numbers that start below the fold are reset and counted up; ones
 * already on screen keep their value so they never flash back to zero.
 */
@Directive({ selector: '[appCountUp]', standalone: true })
export class CountUpDirective implements OnInit, OnDestroy {
  @Input({ required: true }) appCountUp = 0;
  @Input() decimals = 0;

  private readonly isBrowser = injectIsBrowser();
  private observer?: IntersectionObserver;
  private frame = 0;

  constructor(
    private readonly host: ElementRef<HTMLElement>,
    private readonly zone: NgZone
  ) {}

  ngOnInit(): void {
    const el = this.host.nativeElement;
    el.textContent = this.format(this.appCountUp);
    if (!this.isBrowser || prefersReducedMotion()) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.textContent = this.format(0);
    this.zone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            this.observer?.disconnect();
            this.run();
          }
        },
        { threshold: 0.4 }
      );
      this.observer.observe(el);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.isBrowser) cancelAnimationFrame(this.frame);
  }

  private run(): void {
    const el = this.host.nativeElement;
    const duration = 1600;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = this.format(this.appCountUp * eased);
      if (t < 1) this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }

  private format(value: number): string {
    return value.toFixed(this.decimals);
  }
}
