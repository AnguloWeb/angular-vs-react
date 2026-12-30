export type Producto = {
  id: number;
  nombre: string;
  precio: number;
  imagen: string;
  descripcion: string;
};

export type Articulo = {
  id: number;
  nombre: string;
  precio: number;
  cantidad: number;
};

const TIPOS = ['Taza', 'Molinillo', 'Prensa', 'Café', 'Jarra'];

/** El inventario de la bodega: siempre los mismos artículos. */
export const crearInventario = (cuantos = 2000): Articulo[] =>
  Array.from({ length: cuantos }, (_, i) => ({
    id: i + 1,
    nombre: `${TIPOS[i % TIPOS.length]} ${i + 1}`,
    precio: 10 + ((i * 7) % 40),
    cantidad: 1 + ((i * 3) % 9),
  }));
