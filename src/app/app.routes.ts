import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'viewer',
    loadChildren: () => import('./features/viewer/viewer.routes').then((m) => m.viewerRoutes),
  },
  { path: '**', redirectTo: 'viewer' },
];
