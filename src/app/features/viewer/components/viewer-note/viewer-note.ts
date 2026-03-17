import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Button } from '@shared/components/button/button';
import { ViewerNoteMode } from '../../constants/viewer-note-mode';

@Component({
  selector: 'app-viewer-note',
  templateUrl: './viewer-note.html',
  styleUrl: './viewer-note.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': '"-" + mode()',
  },
  imports: [FormsModule, Button],
})
export class ViewerNoteComponent implements AfterViewInit {
  mode = input<ViewerNoteMode>(ViewerNoteMode.idle);
  content = input<string>();

  submitNote = output<string>();
  deleteNote = output();

  inputRef = viewChild<ElementRef<HTMLInputElement>>('inputRef');

  ViewerNoteMode = ViewerNoteMode;

  protected value = model('');

  ngAfterViewInit(): void {
    this.inputRef()?.nativeElement.focus();
  }

  submit(event: SubmitEvent): void {
    this.submitNote.emit(this.value());

    event.preventDefault();
  }

  delete(): void {
    this.deleteNote.emit();
  }
}
