import { Component } from '@angular/core';
import { UiService } from '../../core/ui.service';
import { CONTACTS, PROFILE } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { TiltDirective } from '../../shared/tilt.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RevealDirective, TiltDirective],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
})
export class ContactComponent {
  readonly profile = PROFILE;
  readonly contacts = CONTACTS;
  readonly year = new Date().getFullYear();

  constructor(readonly ui: UiService) {}

  toTop(event: Event): void {
    event.preventDefault();
    this.ui.scrollTo('home');
  }
}
