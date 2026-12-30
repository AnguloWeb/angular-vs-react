import { Link, Outlet } from 'react-router';
import { cantidad, useCarrito } from './carrito';

export function App() {
  const enCarrito = useCarrito(cantidad);
  return (
    <>
      <header className="encabezado">
        <Link to="/" className="marca">
          Café &amp; Barro
        </Link>
        <Link to="/pedido" className="carrito" data-qa="carrito">
          🛒 <span className="contador">{enCarrito}</span>
        </Link>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
