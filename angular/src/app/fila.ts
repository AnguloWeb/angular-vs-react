import { Component, computed, input, output } from '@angular/core';
import type { Articulo } from './comun/datos';
import { PrecioPipe } from './comun/precio';

@Component({
  selector: 'li[app-fila]',
  imports: [PrecioPipe],
  host: { class: 'fila' },
  template: `
    <span>{{ articulo().nombre }}</span>
    <span>{{ articulo().precio | precio }}</span>
    <span class="cantidad">{{ articulo().cantidad }}</span>
    <strong>{{ subtotal() | precio }}</strong>
    <button type="button" (click)="sumar.emit(articulo().id)">+</button>
  `,
})
export class Fila {
  readonly articulo = input.required<Articulo>();
  readonly sumar = output<number>();
  protected readonly subtotal = computed(
    () => this.articulo().precio * this.articulo().cantidad,
  );
}
