import { AfterViewInit, Component, NgZone, OnDestroy } from '@angular/core';
import { injectIsBrowser } from './core/platform';
import { UiService } from './core/ui.service';
import { BackgroundComponent } from './components/background/background.component';
import { CommandPaletteComponent } from './components/command-palette/command-palette.component';
import { HeaderComponent } from './components/header/header.component';
import { HomeComponent } from './components/home/home.component';
import { CareerComponent } from './components/career/career.component';
import { AchievementsComponent } from './components/achievements/achievements.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { CodingProfileComponent } from './components/coding-profile/coding-profile.component';
import { EducationComponent } from './components/education/education.component';
import { InterestsComponent } from './components/interests/interests.component';
import { ContactComponent } from './components/contact/contact.component';
import { StatusBarComponent } from './components/status-bar/status-bar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    BackgroundComponent,
    CommandPaletteComponent,
    HeaderComponent,
    HomeComponent,
    CareerComponent,
    AchievementsComponent,
    ProjectsComponent,
    CodingProfileComponent,
    EducationComponent,
    InterestsComponent,
    ContactComponent,
    StatusBarComponent,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements AfterViewInit, OnDestroy {
  title = 'portfolio-app';

  private spy?: IntersectionObserver;
  private readonly isBrowser = injectIsBrowser();

  constructor(
    readonly ui: UiService,
    private readonly zone: NgZone
  ) {}

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    // Scroll-spy: whichever section crosses the middle band of the viewport is "active".
    this.spy = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (!hit) return;
        const id = hit.target.id === 'journey' ? 'home' : hit.target.id;
        this.zone.run(() => this.ui.activeSection.set(id));
      },
      { rootMargin: '-42% 0px -55% 0px' }
    );
    document.querySelectorAll('main section[id]').forEach((section) => this.spy!.observe(section));

    // Old page URLs (/career, /projects, …) from the multi-page version: rewrite to the anchor.
    const legacy = location.pathname.split('/').filter(Boolean).pop() ?? '';
    if (!location.hash && document.getElementById(legacy)) {
      history.replaceState(null, '', `${new URL(document.baseURI).pathname}#${legacy}`);
    }

    // Honour deep links such as /#career once the sections exist.
    const hash = decodeURIComponent(location.hash.slice(1));
    if (hash) {
      setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'auto', block: 'start' }));
    }
  }

  ngOnDestroy(): void {
    this.spy?.disconnect();
  }
}
