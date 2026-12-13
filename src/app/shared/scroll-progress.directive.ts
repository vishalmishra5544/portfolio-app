import { Directive, ElementRef, NgZone, OnDestroy, OnInit } from '@angular/core';
import { injectIsBrowser } from '../core/platform';

/** Sets --progress (0..1) on the host: how far the viewport has travelled through it. */
@Directive({ selector: '[appScrollProgress]', standalone: true })
export class ScrollProgressDirective implements OnInit, OnDestroy {
  private frame = 0;
  private readonly isBrowser = injectIsBrowser();

  constructor(
    private readonly host: ElementRef<HTMLElement>,
    private readonly zone: NgZone
  ) {}

  ngOnInit(): void {
    if (!this.isBrowser) return;
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.schedule, { passive: true });
      window.addEventListener('resize', this.schedule, { passive: true });
    });
    this.schedule();
  }

  ngOnDestroy(): void {
    if (!this.isBrowser) return;
    window.removeEventListener('scroll', this.schedule);
    window.removeEventListener('resize', this.schedule);
    cancelAnimationFrame(this.frame);
  }

  private readonly schedule = (): void => {
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(() => {
      const el = this.host.nativeElement;
      const rect = el.getBoundingClientRect();
      if (!rect.height) return;
      const progress = (window.innerHeight * 0.62 - rect.top) / rect.height;
      el.style.setProperty('--progress', Math.min(Math.max(progress, 0), 1).toFixed(4));
    });
  };
}
