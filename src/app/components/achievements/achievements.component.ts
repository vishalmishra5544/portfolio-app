import { Component } from '@angular/core';
import { ACHIEVEMENTS } from '../../data/portfolio.data';
import { CountUpDirective } from '../../shared/count-up.directive';
import { RevealDirective } from '../../shared/reveal.directive';
import { TiltDirective } from '../../shared/tilt.directive';

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [CountUpDirective, RevealDirective, TiltDirective],
  templateUrl: './achievements.component.html',
  styleUrls: ['./achievements.component.scss'],
})
export class AchievementsComponent {
  readonly achievements = ACHIEVEMENTS;
}
