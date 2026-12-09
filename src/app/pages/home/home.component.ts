import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FrescobolTimer } from '../../frescobol-timer/frescobol-timer';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FrescobolTimer, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  readonly scrollEnabled = signal(false);

  toggleScroll(): void {
    if (this.scrollEnabled()) {
      window.scrollTo(0, 0);
      this.scrollEnabled.set(false);
      return;
    }

    this.scrollEnabled.set(true);
    requestAnimationFrame(() => {
      document.getElementById('home-editorial')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  }
}
