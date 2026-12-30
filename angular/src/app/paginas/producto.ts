import { httpResource } from '@angular/common/http';
import { Component, inject, input } from '@angular/core';
import { Carrito } from '../carrito';
import type { Producto } from '../comun/datos';
import { PrecioPipe } from '../comun/precio';

@Component({
  selector: 'app-producto',
  imports: [PrecioPipe],
  template: `
    @if (producto.isLoading()) {
      <p class="aviso">Cargando…</p>
    } @else if (producto.hasValue()) {
      @let p = producto.value();
      <section class="detalle">
        <img [src]="p.imagen" alt="" width="420" height="420" />
        <div>
          <h1>{{ p.nombre }}</h1>
          <p class="precio">{{ p.precio | precio }}</p>
          <p>{{ p.descripcion }}</p>
          <button
            type="button"
            class="primario"
            data-qa="agregar"
            (click)="carrito.agregar(p)"
          >
            🛒 Agregar
          </button>
        </div>
      </section>
    } @else {
      <p class="aviso">No encontramos ese producto.</p>
    }
  `,
})
export default class ProductoPagina {
  protected readonly carrito = inject(Carrito);
  readonly id = input.required<string>();
  protected readonly producto = httpResource<Producto>(
    () => `/api/productos/${this.id()}.json`,
  );
}
