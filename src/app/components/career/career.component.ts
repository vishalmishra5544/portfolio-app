import { Component } from '@angular/core';
import { COMPANY, RoleDescriptionLink, ROLES } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { ScrollProgressDirective } from '../../shared/scroll-progress.directive';
import { TiltDirective } from '../../shared/tilt.directive';

@Component({
  selector: 'app-career',
  standalone: true,
  imports: [RevealDirective, ScrollProgressDirective, TiltDirective],
  templateUrl: './career.component.html',
  styleUrls: ['./career.component.scss'],
})
export class CareerComponent {
  readonly company = COMPANY;
  readonly roles = ROLES;

  isLinkDescription(point: string | RoleDescriptionLink): point is RoleDescriptionLink {
    return typeof point !== 'string';
  }
}
