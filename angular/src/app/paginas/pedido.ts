import { Component, inject, signal } from '@angular/core';
import {
  email,
  form,
  FormField,
  FormRoot,
  minLength,
  required,
} from '@angular/forms/signals';
import { Carrito } from '../carrito';
import { PrecioPipe } from '../comun/precio';

const VACIO = { nombre: '', correo: '', direccion: '' };

@Component({
  selector: 'app-pedido',
  imports: [FormField, FormRoot, PrecioPipe],
  template: `
    <h1>Tu pedido: {{ carrito.total() | precio }}</h1>
    @if (enviado()) {
      <p class="aviso" data-qa="enviado">✓ Pedido enviado</p>
    }
    <form class="formulario" [formRoot]="pedido">
      <label>
        Nombre
        <input [formField]="pedido.nombre" data-qa="nombre" />
        @if (pedido.nombre().touched()) {
          <small>{{ pedido.nombre().errors()[0]?.message }}</small>
        }
      </label>
      <label>
        Correo
        <input type="email" [formField]="pedido.correo" data-qa="correo" />
        @if (pedido.correo().touched()) {
          <small>{{ pedido.correo().errors()[0]?.message }}</small>
        }
      </label>
      <label>
        Dirección
        <input [formField]="pedido.direccion" data-qa="direccion" />
        @if (pedido.direccion().touched()) {
          <small>{{ pedido.direccion().errors()[0]?.message }}</small>
        }
      </label>
      <button type="submit" class="primario" data-qa="pagar">Pagar</button>
    </form>
  `,
})
export default class Pedido {
  protected readonly carrito = inject(Carrito);
  protected readonly enviado = signal(false);
  private readonly datos = signal(VACIO);

  protected readonly pedido = form(
    this.datos,
    (p) => {
      required(p.nombre, { message: 'Escribe tu nombre' });
      required(p.correo, { message: 'Escribe tu correo' });
      email(p.correo, { message: 'Ese correo no es válido' });
      required(p.direccion, { message: 'Escribe tu dirección' });
      minLength(p.direccion, 5, { message: 'Mínimo 5 letras' });
    },
    {
      submission: {
        action: async (f) => {
          this.enviado.set(true);
          this.carrito.vaciar();
          f().reset(VACIO);
        },
      },
    },
  );
}
