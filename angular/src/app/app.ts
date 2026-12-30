import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Carrito } from './carrito';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  host: { class: 'app' },
  template: `
    <header class="encabezado">
      <a routerLink="/" class="marca">Café &amp; Barro</a>
      <a routerLink="/pedido" class="carrito" data-qa="carrito">
        🛒 <span class="contador">{{ carrito.cantidad() }}</span>
      </a>
    </header>
    <main><router-outlet /></main>
  `,
})
export class App {
  protected readonly carrito = inject(Carrito);
}
