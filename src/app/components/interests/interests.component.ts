import { Component } from '@angular/core';
import { INTERESTS } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { TiltDirective } from '../../shared/tilt.directive';

@Component({
  selector: 'app-interests',
  standalone: true,
  imports: [RevealDirective, TiltDirective],
  templateUrl: './interests.component.html',
  styleUrls: ['./interests.component.scss'],
})
export class InterestsComponent {
  readonly interests = INTERESTS;
}
