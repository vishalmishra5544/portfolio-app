import { Directive, ElementRef, Input, NgZone, OnDestroy, OnInit } from '@angular/core';
import { injectIsBrowser, prefersReducedMotion } from '../core/platform';

/**
 * Cursor-tracking spotlight + 3D tilt. Writes --mx/--my (spotlight position) and
 * --rx/--ry (rotation) on the host; the `.card` styles consume them.
 * Value = max tilt in degrees (0 keeps only the spotlight).
 */
@Directive({ selector: '[appTilt]', standalone: true })
export class TiltDirective implements OnInit, OnDestroy {
  @Input() appTilt: number | '' = '';

  private readonly isBrowser = injectIsBrowser();
  private readonly reducedMotion = prefersReducedMotion();

  constructor(
    private readonly host: ElementRef<HTMLElement>,
    private readonly zone: NgZone
  ) {}

  ngOnInit(): void {
    if (!this.isBrowser) return;
    const el = this.host.nativeElement;
    this.zone.runOutsideAngular(() => {
      el.addEventListener('pointermove', this.onMove);
      el.addEventListener('pointerleave', this.onLeave);
    });
  }

  ngOnDestroy(): void {
    const el = this.host.nativeElement;
    el.removeEventListener('pointermove', this.onMove);
    el.removeEventListener('pointerleave', this.onLeave);
  }

  private readonly onMove = (event: PointerEvent): void => {
    const el = this.host.nativeElement;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);

    const max = this.appTilt === '' ? 5 : Number(this.appTilt);
    if (!max || this.reducedMotion || event.pointerType !== 'mouse') return;
    el.style.setProperty('--rx', `${((0.5 - y / rect.height) * 2 * max).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${((x / rect.width - 0.5) * 2 * max).toFixed(2)}deg`);
  };

  private readonly onLeave = (): void => {
    const el = this.host.nativeElement;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };
}
