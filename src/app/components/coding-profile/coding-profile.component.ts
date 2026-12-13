import { Component } from '@angular/core';
import { CODING_PROFILES } from '../../data/portfolio.data';
import { CountUpDirective } from '../../shared/count-up.directive';
import { RevealDirective } from '../../shared/reveal.directive';
import { TiltDirective } from '../../shared/tilt.directive';

@Component({
  selector: 'app-coding-profile',
  standalone: true,
  imports: [CountUpDirective, RevealDirective, TiltDirective],
  templateUrl: './coding-profile.component.html',
  styleUrls: ['./coding-profile.component.scss'],
})
export class CodingProfileComponent {
  readonly profiles = CODING_PROFILES;
}
