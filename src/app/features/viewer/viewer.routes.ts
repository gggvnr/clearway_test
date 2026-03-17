import { Routes } from '@angular/router';

export const viewerRoutes: Routes = [
  {
    path: 'view/:id',
    loadComponent: () => import('./pages/view/view.page').then((m) => m.ViewPage),
  },
  { path: '**', redirectTo: 'view/1' },
];
