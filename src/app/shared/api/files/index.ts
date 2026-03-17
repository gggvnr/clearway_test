import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { FileResponse } from './types';

@Injectable({ providedIn: 'root' })
export class FilesApiService {
  getFileById(id: number | string): Observable<FileResponse> {
    return of({
      name: 'test doc',
      pages: [
        {
          number: 1,
          imageUrl: 'assets/pages/1.png',
        },
        {
          number: 2,
          imageUrl: 'assets/pages/2.png',
        },
        {
          number: 3,
          imageUrl: 'assets/pages/3.png',
        },
        {
          number: 4,
          imageUrl: 'assets/pages/4.png',
        },
        {
          number: 5,
          imageUrl: 'assets/pages/5.png',
        },
      ],
    });
  }
}

export * from './types';
