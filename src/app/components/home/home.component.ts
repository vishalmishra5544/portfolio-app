import { Component } from '@angular/core';
import { UiService } from '../../core/ui.service';
import { HERO_STATS, JOURNEY, PROFILE, TECH_STACK } from '../../data/portfolio.data';
import { CountUpDirective } from '../../shared/count-up.directive';
import { RevealDirective } from '../../shared/reveal.directive';
import { ScrollProgressDirective } from '../../shared/scroll-progress.directive';
import { TiltDirective } from '../../shared/tilt.directive';
import { IdeComponent } from '../ide/ide.component';
import { TerminalComponent } from '../terminal/terminal.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CountUpDirective, IdeComponent, RevealDirective, ScrollProgressDirective, TerminalComponent, TiltDirective],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  readonly profile = PROFILE;
  readonly stats = HERO_STATS;
  readonly stack = TECH_STACK;
  readonly journey = JOURNEY;

  constructor(readonly ui: UiService) {}

  go(event: Event, id: string): void {
    event.preventDefault();
    this.ui.scrollTo(id);
  }
}
