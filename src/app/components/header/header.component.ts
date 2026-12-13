import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, ViewChild, signal } from '@angular/core';
import { UiService } from '../../core/ui.service';
import { NAV_LINKS } from '../../data/portfolio.data';
import { injectIsBrowser } from '../../core/platform';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements AfterViewInit, OnDestroy {
  @ViewChild('progress') private progress!: ElementRef<HTMLElement>;

  readonly links = NAV_LINKS;
  readonly menuOpen = signal(false);
  private readonly isBrowser = injectIsBrowser();

  constructor(
    readonly ui: UiService,
    private readonly zone: NgZone
  ) {}

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScroll, { passive: true });
      window.addEventListener('resize', this.onScroll, { passive: true });
    });
    this.onScroll();
  }

  ngOnDestroy(): void {
    if (!this.isBrowser) return;
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
  }

  go(event: Event, id: string): void {
    event.preventDefault();
    this.menuOpen.set(false);
    this.ui.scrollTo(id);
  }

  private readonly onScroll = (): void => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    this.progress.nativeElement.style.transform = `scaleX(${ratio.toFixed(4)})`;
  };
}
