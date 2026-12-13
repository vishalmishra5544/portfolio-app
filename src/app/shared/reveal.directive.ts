import { Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';
import { injectIsBrowser, prefersReducedMotion } from '../core/platform';

let sharedObserver: IntersectionObserver | null = null;

function observer(): IntersectionObserver {
  sharedObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          sharedObserver!.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );
  return sharedObserver;
}

/**
 * Fades/slides the host in the first time it scrolls into view. Value = stagger delay in ms.
 *
 * The page is prerendered, so content is visible in the HTML by default. Only elements
 * that are still below the fold when the app starts get hidden and animated in; anything
 * already on screen is left alone so it never flashes.
 */
@Directive({ selector: '[appReveal]', standalone: true })
export class RevealDirective implements OnInit, OnDestroy {
  @Input() appReveal: number | '' = 0;

  private readonly isBrowser = injectIsBrowser();
  private observing = false;

  constructor(private readonly host: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    if (!this.isBrowser || prefersReducedMotion()) return;
    const el = this.host.nativeElement;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.classList.add('reveal');
    if (this.appReveal) el.style.setProperty('--d', `${this.appReveal}ms`);
    observer().observe(el);
    this.observing = true;
  }

  ngOnDestroy(): void {
    if (this.observing) sharedObserver?.unobserve(this.host.nativeElement);
  }
}
