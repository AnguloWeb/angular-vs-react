import { Routes } from '@angular/router';
import { Portada } from './paginas/portada';

export const routes: Routes = [
  { path: '', component: Portada },
  {
    path: 'producto/:id',
    loadComponent: () => import('./paginas/producto'),
  },
  { path: 'pedido', loadComponent: () => import('./paginas/pedido') },
  {
    path: 'inventario',
    loadComponent: () => import('./paginas/inventario'),
  },
];
