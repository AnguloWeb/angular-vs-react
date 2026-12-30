import { Component, computed, signal } from '@angular/core';
import { crearInventario } from '../comun/datos';
import { PrecioPipe } from '../comun/precio';
import { Fila } from '../fila';

@Component({
  selector: 'app-inventario',
  imports: [Fila, PrecioPipe],
  template: `
    <h1 data-qa="total">{{ total() | precio }}</h1>
    <input
      class="buscador"
      placeholder="📝"
      aria-label="Nota"
      data-qa="nota"
      [value]="nota()"
      (input)="nota.set($event.target.value)"
    />
    <p class="aviso" data-qa="largo">{{ nota().length }} / 200</p>
    <div class="acciones">
      <button type="button" data-qa="crear" (click)="crear()">↻</button>
      <button type="button" data-qa="todas" (click)="sumarTodas()">
        +1
      </button>
      <button type="button" data-qa="invertir" (click)="invertir()">
        ⇅
      </button>
      <button type="button" data-qa="vaciar" (click)="vaciar()">🗑</button>
    </div>
    <ul class="filas" data-qa="filas">
      @for (a of articulos(); track a.id) {
        <li app-fila [articulo]="a" (sumar)="sumar($event)"></li>
      }
    </ul>
  `,
})
export default class Inventario {
  protected readonly articulos = signal(crearInventario());
  protected readonly nota = signal('');
  protected readonly total = computed(() =>
    this.articulos().reduce((s, a) => s + a.precio * a.cantidad, 0),
  );

  crear() {
    this.articulos.set(crearInventario());
  }

  vaciar() {
    this.articulos.set([]);
  }

  invertir() {
    this.articulos.update((articulos) => [...articulos].reverse());
  }

  sumarTodas() {
    this.articulos.update((articulos) =>
      articulos.map((a) => ({ ...a, cantidad: a.cantidad + 1 })),
    );
  }

  sumar(id: number) {
    this.articulos.update((articulos) =>
      articulos.map((a) =>
        a.id === id ? { ...a, cantidad: a.cantidad + 1 } : a,
      ),
    );
  }
}
