import { KeyValuePipe } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { FileResponse } from '@shared/api/files';
import { ViewerNote } from '../../interfaces';
import { ViewerNoteComponent } from '../viewer-note/viewer-note';

@Component({
  selector: 'app-viewer-body',
  templateUrl: './viewer-body.html',
  styleUrl: './viewer-body.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(mousemove)': 'handleMouseMove($event)',
    '(mousedown)': 'handleMouseDown($event)',
    '(mouseup)': 'handleMouseUp($event)',
  },
  imports: [ViewerNoteComponent, KeyValuePipe],
})
export class ViewerBody {
  #elementRef = inject(ElementRef);
  #injector = inject(Injector);

  file = input.required<FileResponse>();
  notes = input<Map<string, ViewerNote>>();

  zoom = input<number>(1);

  createNote = output<Omit<ViewerNote, 'id'>>();
  updateNote = output<ViewerNote>();
  deleteNote = output<ViewerNote>();

  zoomContainerRef = viewChild<ElementRef>('zoomContainer');

  protected pageWidth = signal(0);
  protected createdNote = signal<Omit<ViewerNote, 'id'> | null>(null);
  protected draggingNote = signal<ViewerNote | null>(null);

  protected dragOffsets: [number, number] = [0, 0];

  protected readonly NEW_NOTE_KEY = 'new';

  constructor() {
    effect(() => {
      const zoom = this.zoom();

      // костылим вызов скролла после обновления зума и вьюхи
      afterNextRender(() => this.adjustScroll(), { injector: this.#injector });
    });
  }

  handlePageLoad(event: Event): void {
    const img = event.target as HTMLImageElement;

    this.pageWidth.update((prev) => Math.max(prev, img.naturalWidth));
  }

  handleMouseMove(event: MouseEvent): void {
    if (!this.draggingNote()) {
      return;
    }

    const [x, y] = this.getRelativePositionFromEvent(event);

    this.draggingNote.update((prev) => ({
      ...prev!,
      x,
      y,
    }));
  }

  handleMouseDown(event: MouseEvent): void {
    const note = this.getNoteNodeUnderCursor(event);

    if (!note) {
      return;
    }

    const noteId = note.getAttribute('data-note-id');

    this.draggingNote.set(this.notes()?.get(noteId!) ?? null);

    const rect = note.getBoundingClientRect();

    this.dragOffsets = [event.clientX - rect.left, event.clientY - rect.top];
  }

  handleMouseUp(event: MouseEvent): void {
    const note = this.getNoteNodeUnderCursor(event);
    const closestPage = this.getClosestPageUnderCursor(event);
    const closestPageNumber = closestPage
      ? Number(closestPage.getAttribute('data-page-number'))
      : undefined;

    if (!note) {
      const [x, y] = this.getRelativePositionFromEvent(event);

      this.createdNote.set({
        x,
        y,
        content: '',
        ...(closestPageNumber ? { pageNumber: closestPageNumber } : {}),
      });

      return;
    }

    if (note.getAttribute('data-note-id') === this.NEW_NOTE_KEY) {
      return;
    }

    this.updateNote.emit({
      ...this.draggingNote()!,
      ...(closestPageNumber ? { pageNumber: closestPageNumber } : {}),
    });
    this.draggingNote.set(null);
  }

  submitNote(content: string): void {
    this.createNote.emit({
      ...this.createdNote()!,
      content,
    });

    this.createdNote.set(null);
  }

  getPositionProp(position: number): string {
    return position * 100 + '%';
  }

  getProperDraggingNote(id: string): ViewerNote | null {
    return id === this.draggingNote()?.id ? this.draggingNote() : null;
  }

  private getNoteNodeUnderCursor(event: MouseEvent): Element | null {
    const target = event.target as HTMLElement;
    const note = target.closest('[data-note-id]');

    return note ?? null;
  }

  private getClosestPageUnderCursor(event: MouseEvent): Element | null {
    const target = event.target as HTMLElement;
    const page = target.closest('[data-page-number]');

    return page ?? null;
  }

  private getRelativePositionFromEvent(event: MouseEvent): [number, number] {
    const parent = this.zoomContainerRef()!.nativeElement!;
    const rect = parent.getBoundingClientRect();

    const x =
      (event.clientX - rect.left + parent.scrollLeft - this.dragOffsets[0]) / parent.scrollWidth;
    const y =
      (event.clientY - rect.top + parent.scrollTop - this.dragOffsets[1]) / parent.scrollHeight;

    return [x, y];
  }

  private adjustScroll() {
    const viewerElement = this.#elementRef.nativeElement as HTMLElement;

    viewerElement.scrollTo({
      left: viewerElement.scrollWidth / 2 - viewerElement.clientWidth / 2,
      behavior: 'smooth',
    });
  }
}
