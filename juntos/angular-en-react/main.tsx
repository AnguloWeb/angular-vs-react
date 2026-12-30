import { useState } from 'react';
import { createRoot, type Root } from 'react-dom/client';

// 1. React usa el web component de Angular (../angular-elemento): React 19
// pasa `fecha` como propiedad y escucha el evento `elegida`.
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'app-calendario': {
        fecha: string;
        onelegida?: (e: CustomEvent<string>) => void;
      };
    }
  }
}

function App() {
  const [fecha, setFecha] = useState('lunes');
  const [elegida, setElegida] = useState('ninguna');
  return (
    <>
      <button onClick={() => setFecha('martes')}>Cambiar a martes</button>
      <app-calendario
        fecha={fecha}
        onelegida={(e) => setElegida(e.detail)}
      />
      <p>Elegida: {elegida}</p>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);

// 2. Al revés: un componente de React como web component, para usarlo en
// Angular o en cualquier página: <react-calendario fecha="lunes">.
function Calendario({ fecha }: { fecha: string }) {
  const [clics, setClics] = useState(0);
  return (
    <button onClick={() => setClics(clics + 1)}>
      {fecha}: {clics}
    </button>
  );
}

class CalendarioElement extends HTMLElement {
  private root?: Root;

  connectedCallback() {
    this.root = createRoot(this);
    this.root.render(
      <Calendario fecha={this.getAttribute('fecha') ?? ''} />,
    );
  }

  disconnectedCallback() {
    this.root?.unmount();
  }
}

customElements.define('react-calendario', CalendarioElement);
