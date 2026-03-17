import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-button, [appButton]',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Button {}
