import { ChangeDetectionStrategy, Component } from '@angular/core';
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
export class HomeComponent {}
