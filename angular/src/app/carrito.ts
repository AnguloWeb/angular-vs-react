import { computed, Service, signal } from '@angular/core';
import type { Producto } from './comun/datos';

@Service()
export class Carrito {
  readonly items = signal<Producto[]>([]);
  readonly cantidad = computed(() => this.items().length);
  readonly total = computed(() =>
    this.items().reduce((suma, p) => suma + p.precio, 0),
  );

  agregar(producto: Producto) {
    this.items.update((items) => [...items, producto]);
  }

  vaciar() {
    this.items.set([]);
  }
}
