import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Button } from '@shared/components/button/button';

@Component({
  selector: 'app-viewer-header',
  templateUrl: './viewer-header.html',
  styleUrl: './viewer-header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Button],
})
export class ViewerHeader {
  titleText = input('');

  zoom = input<number>();
  zoomInDisabled = input(false);
  zoomOutDisabled = input(false);

  zoomIn = output();
  zoomOut = output();
  save = output();
}
