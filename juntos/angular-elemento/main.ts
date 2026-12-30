import { Component, input, output, signal } from '@angular/core';
import { createCustomElement } from '@angular/elements';
import { createApplication } from '@angular/platform-browser';

@Component({
  selector: 'app-calendario-interno',
  template: `<button (click)="elegir()">
    {{ fecha() }}: {{ clics() }}
  </button>`,
})
export class Calendario {
  readonly fecha = input('');
  readonly elegida = output<string>();
  readonly clics = signal(0);

  elegir() {
    this.clics.update((n) => n + 1);
    this.elegida.emit(this.fecha());
  }
}

// La etiqueta <app-calendario> sirve en cualquier página, también en React.
const app = await createApplication();
customElements.define(
  'app-calendario',
  createCustomElement(Calendario, { injector: app.injector }),
);
