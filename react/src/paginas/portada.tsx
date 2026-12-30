import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Link } from 'react-router';
import type { Producto } from '../comun/datos';
import { pedir } from '../comun/pedir';
import { precio } from '../comun/precio';

export function Portada() {
  const [busqueda, setBusqueda] = useState('');
  const { data, isPending, isError } = useQuery({
    queryKey: ['productos'],
    queryFn: () => pedir<Producto[]>('/api/productos.json'),
  });
  const texto = busqueda.toLowerCase();
  const visibles = (data ?? []).filter((p) =>
    p.nombre.toLowerCase().includes(texto),
  );

  return (
    <>
      <input
        type="search"
        className="buscador"
        placeholder="🔍"
        aria-label="Buscar"
        data-qa="buscar"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
      {isPending ? (
        <p className="aviso">Cargando…</p>
      ) : isError ? (
        <p className="aviso">No pudimos cargar los productos.</p>
      ) : (
        <div className="tarjetas" data-qa="portada">
          {visibles.map((p) => (
            <Link key={p.id} to={`/producto/${p.id}`} className="tarjeta">
              <img src={p.imagen} alt="" width="160" height="160" />
              <span>{p.nombre}</span>
              <strong>{precio(p.precio)}</strong>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
