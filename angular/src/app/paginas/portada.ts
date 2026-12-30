import { httpResource } from '@angular/common/http';
import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Producto } from '../comun/datos';
import { PrecioPipe } from '../comun/precio';

@Component({
  selector: 'app-portada',
  imports: [RouterLink, PrecioPipe],
  template: `
    <input
      type="search"
      class="buscador"
      placeholder="🔍"
      aria-label="Buscar"
      data-qa="buscar"
      [value]="busqueda()"
      (input)="busqueda.set($event.target.value)"
    />
    @if (productos.isLoading()) {
      <p class="aviso">Cargando…</p>
    } @else if (productos.error()) {
      <p class="aviso">No pudimos cargar los productos.</p>
    } @else {
      <div class="tarjetas" data-qa="portada">
        @for (p of visibles(); track p.id) {
          <a [routerLink]="['/producto', p.id]" class="tarjeta">
            <img [src]="p.imagen" alt="" width="160" height="160" />
            <span>{{ p.nombre }}</span>
            <strong>{{ p.precio | precio }}</strong>
          </a>
        }
      </div>
    }
  `,
})
export class Portada {
  protected readonly busqueda = signal('');
  protected readonly productos = httpResource<Producto[]>(
    () => '/api/productos.json',
  );
  protected readonly visibles = computed(() => {
    if (!this.productos.hasValue()) return [];
    const texto = this.busqueda().toLowerCase();
    return this.productos
      .value()
      .filter((p) => p.nombre.toLowerCase().includes(texto));
  });
}
