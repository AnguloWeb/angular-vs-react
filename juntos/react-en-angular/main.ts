import {
  afterRenderEffect,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { Calendario } from './calendario';

// El componente de Angular presta su elemento y React dibuja ahí.
@Component({ selector: 'app-calendario', template: '' })
export class CalendarioReact {
  readonly fecha = input.required<string>();
  private readonly root = createRoot(inject(ElementRef).nativeElement);

  constructor() {
    // Cuando cambia el input, React vuelve a dibujar y conserva su estado.
    afterRenderEffect(() =>
      this.root.render(createElement(Calendario, { fecha: this.fecha() })),
    );
    inject(DestroyRef).onDestroy(() => this.root.unmount());
  }
}

@Component({
  selector: 'app-root',
  imports: [CalendarioReact],
  template: `
    <button (click)="fecha.set('martes')">Cambiar a martes</button>
    <app-calendario [fecha]="fecha()" />
  `,
})
export class App {
  readonly fecha = signal('lunes');
}

bootstrapApplication(App);
