import { memo, useCallback, useMemo, useState } from 'react';
import { crearInventario } from '../comun/datos';
import { precio } from '../comun/precio';
import { Fila as FilaBase } from '../fila';

const Fila = memo(FilaBase);

export default function Inventario() {
  const [articulos, setArticulos] = useState(() => crearInventario());
  const [nota, setNota] = useState('');
  const total = useMemo(
    () => articulos.reduce((s, a) => s + a.precio * a.cantidad, 0),
    [articulos],
  );

  const sumar = useCallback(
    (id: number) =>
      setArticulos((articulos) =>
        articulos.map((a) =>
          a.id === id ? { ...a, cantidad: a.cantidad + 1 } : a,
        ),
      ),
    [],
  );

  const crear = () => setArticulos(crearInventario());
  const vaciar = () => setArticulos([]);
  const invertir = () =>
    setArticulos((articulos) => [...articulos].reverse());
  const sumarTodas = () =>
    setArticulos((articulos) =>
      articulos.map((a) => ({ ...a, cantidad: a.cantidad + 1 })),
    );

  return (
    <>
      <h1 data-qa="total">{precio(total)}</h1>
      <input
        className="buscador"
        placeholder="📝"
        aria-label="Nota"
        data-qa="nota"
        value={nota}
        onChange={(e) => setNota(e.target.value)}
      />
      <p className="aviso" data-qa="largo">
        {nota.length} / 200
      </p>
      <div className="acciones">
        <button type="button" data-qa="crear" onClick={crear}>
          ↻
        </button>
        <button type="button" data-qa="todas" onClick={sumarTodas}>
          +1
        </button>
        <button type="button" data-qa="invertir" onClick={invertir}>
          ⇅
        </button>
        <button type="button" data-qa="vaciar" onClick={vaciar}>
          🗑
        </button>
      </div>
      <ul className="filas" data-qa="filas">
        {articulos.map((a) => (
          <Fila key={a.id} articulo={a} onSumar={sumar} />
        ))}
      </ul>
    </>
  );
}
