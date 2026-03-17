import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FileResponse, FilesApiService } from '@shared/api/files';
import { LoadingState } from '@shared/constants';
import { generateUuid } from '@shared/utils';
import { VIEWER_DEFAULT_ZOOM_POSITION, ViewerZoomOptions } from '../constants';
import { ViewerNote } from '../interfaces';

@Injectable()
export class ViewerService {
  #filesApiService = inject(FilesApiService);
  #destroyRef = inject(DestroyRef);

  file = signal<FileResponse | null>(null);
  notes = signal<Map<string, ViewerNote>>(new Map(), { equal: () => false });

  zoomPosition = signal<number>(VIEWER_DEFAULT_ZOOM_POSITION);

  fileLoadingState = signal<LoadingState>(LoadingState.initial);

  zoomValue = computed(() => ViewerZoomOptions[this.zoomPosition()]);
  zoomInDisabled = computed(() => this.zoomPosition() >= ViewerZoomOptions.length - 1);
  zoomOutDisabled = computed(() => this.zoomPosition() <= 0);

  zoomIn(): void {
    if (this.zoomInDisabled()) {
      return;
    }

    this.zoomPosition.update((prev) => prev + 1);
  }

  zoomOut(): void {
    if (this.zoomOutDisabled()) {
      return;
    }

    this.zoomPosition.update((prev) => prev - 1);
  }

  createNote(note: Omit<ViewerNote, 'id'>): void {
    const uid = generateUuid();

    this.notes.update((prevMap) => prevMap.set(uid, { id: uid, ...note }));
  }

  updateNote(note: ViewerNote): void {
    this.notes.update((prevMap) => prevMap.set(note.id, { ...note }));
  }

  deleteNote(id: string): void {
    this.notes.update((prevMap) => {
      prevMap.delete(id);

      return prevMap;
    });
  }

  loadFile(id: number): void {
    this.fileLoadingState.set(LoadingState.loading);

    this.#filesApiService
      .getFileById(id)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (response) => {
          this.file.set(response);
          this.fileLoadingState.set(LoadingState.loaded);
        },
        error: () => {
          this.fileLoadingState.set(LoadingState.failed);
        },
      });
  }

  saveFileWithNotes(): void {
    const adaptedNotes = Array.from(this.notes().values());

    console.log('File: ', this.file());
    console.log('Notes: ', adaptedNotes);
  }
}
