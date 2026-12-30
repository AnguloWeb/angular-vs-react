import { createBrowserRouter } from 'react-router';
import { App } from './App';
import { Portada } from './paginas/portada';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      { index: true, Component: Portada },
      {
        path: 'producto/:id',
        lazy: {
          Component: async () =>
            (await import('./paginas/producto')).default,
        },
      },
      {
        path: 'pedido',
        lazy: {
          Component: async () => (await import('./paginas/pedido')).default,
        },
      },
      {
        path: 'inventario',
        lazy: {
          Component: async () =>
            (await import('./paginas/inventario')).default,
        },
      },
    ],
  },
]);
