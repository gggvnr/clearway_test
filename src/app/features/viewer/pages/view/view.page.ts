import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingState } from '@shared/constants';
import { ViewerBody } from '../../components/viewer-body/viewer-body';
import { ViewerHeader } from '../../components/viewer-header/viewer-header';
import { ViewerNote } from '../../interfaces';
import { ViewerService } from '../../services/viewer.service';

@Component({
  selector: 'app-view-page',
  templateUrl: './view.page.html',
  styleUrl: './view.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ViewerHeader, ViewerBody],
  providers: [ViewerService],
})
export class ViewPage implements OnInit {
  #viewerService = inject(ViewerService);
  #activatedRoute = inject(ActivatedRoute);

  file = this.#viewerService.file;
  fileLoadingState = this.#viewerService.fileLoadingState;

  notes = this.#viewerService.notes;

  zoomValue = this.#viewerService.zoomValue;
  zoomInDisabled = this.#viewerService.zoomInDisabled;
  zoomOutDisabled = this.#viewerService.zoomOutDisabled;

  titleText = computed(() => this.file()?.name ?? '');

  protected readonly LoadingState = LoadingState;

  ngOnInit(): void {
    this.#viewerService.loadFile(this.#activatedRoute.snapshot.params['id']);
  }

  zoomIn(): void {
    this.#viewerService.zoomIn();
  }

  zoomOut(): void {
    this.#viewerService.zoomOut();
  }

  createNote(note: Omit<ViewerNote, 'id'>): void {
    this.#viewerService.createNote(note);
  }

  updateNote(note: ViewerNote): void {
    this.#viewerService.updateNote(note);
  }

  deleteNote(note: ViewerNote): void {
    this.#viewerService.deleteNote(note.id);
  }

  save(): void {
    this.#viewerService.saveFileWithNotes();
  }
}
