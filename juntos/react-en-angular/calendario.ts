import { createElement, useState } from 'react';

// Un componente de React cualquiera. Sin JSX, porque el compilador de Angular
// no lo procesa; uno que venga de una librería ya llega compilado.
export function Calendario({ fecha }: { fecha: string }) {
  const [clics, setClics] = useState(0);
  return createElement(
    'button',
    { onClick: () => setClics(clics + 1) },
    `${fecha}: ${clics}`,
  );
}
