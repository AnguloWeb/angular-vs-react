import { create } from 'zustand';
import type { Producto } from './comun/datos';

type Carrito = {
  items: Producto[];
  agregar: (producto: Producto) => void;
  vaciar: () => void;
};

export const useCarrito = create<Carrito>((set) => ({
  items: [],
  agregar: (producto) =>
    set((estado) => ({ items: [...estado.items, producto] })),
  vaciar: () => set({ items: [] }),
}));

export const cantidad = (c: Carrito) => c.items.length;
export const total = (c: Carrito) =>
  c.items.reduce((suma, p) => suma + p.precio, 0);
