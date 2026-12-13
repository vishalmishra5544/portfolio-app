import { Component } from '@angular/core';
import { EDUCATION } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { TiltDirective } from '../../shared/tilt.directive';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [RevealDirective, TiltDirective],
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss'],
})
export class EducationComponent {
  readonly education = EDUCATION;
}
