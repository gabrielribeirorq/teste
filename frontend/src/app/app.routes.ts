import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/usuarios/usuarios-list/usuarios-list.component').then((m) => m.UsuariosListComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
