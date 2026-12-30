import type { Articulo } from './comun/datos';
import { precio } from './comun/precio';

type Props = { articulo: Articulo; onSumar: (id: number) => void };

export function Fila({ articulo, onSumar }: Props) {
  const subtotal = articulo.precio * articulo.cantidad;
  return (
    <li className="fila">
      <span>{articulo.nombre}</span>
      <span>{precio(articulo.precio)}</span>
      <span className="cantidad">{articulo.cantidad}</span>
      <strong>{precio(subtotal)}</strong>
      <button type="button" onClick={() => onSumar(articulo.id)}>
        +
      </button>
    </li>
  );
}
