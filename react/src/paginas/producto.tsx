import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router';
import { useCarrito } from '../carrito';
import type { Producto } from '../comun/datos';
import { pedir } from '../comun/pedir';
import { precio } from '../comun/precio';

export default function ProductoPagina() {
  const { id } = useParams();
  const agregar = useCarrito((c) => c.agregar);
  const { data: p, isPending } = useQuery({
    queryKey: ['productos', id],
    queryFn: () => pedir<Producto>(`/api/productos/${id}.json`),
  });

  if (isPending) return <p className="aviso">Cargando…</p>;
  if (!p) return <p className="aviso">No encontramos ese producto.</p>;
  return (
    <section className="detalle">
      <img src={p.imagen} alt="" width="420" height="420" />
      <div>
        <h1>{p.nombre}</h1>
        <p className="precio">{precio(p.precio)}</p>
        <p>{p.descripcion}</p>
        <button
          type="button"
          className="primario"
          data-qa="agregar"
          onClick={() => agregar(p)}
        >
          🛒 Agregar
        </button>
      </div>
    </section>
  );
}
