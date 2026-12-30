# Angular 22 vs React 19: la misma app en los dos

El código del video **Angular 22 vs React 19: hice la misma app en los dos y lo medí todo** del canal: la tienda Café & Barro escrita dos veces, con los mismos datos, estilos, API y textos, y cada una como lo recomienda su documentación.

▶ Video: https://youtu.be/KahzetK_tms

El objetivo no es decidir cuál es mejor en general: cada uno tiene sus fortalezas, y cuál te conviene depende de tu app y de tu equipo.

## Qué hay aquí

| Carpeta | Qué es |
|---|---|
| `angular/` | La tienda en Angular 22: componentes standalone, signals y sin zone.js. Todo sale de Angular |
| `react/` | La tienda en React 19, desde la plantilla `react-ts` de Vite, con React Router, TanStack Query, React Hook Form y Zustand |
| `juntos/` | Prototipos de los dos en la misma página |

### Las cinco rondas, archivo por archivo

| Ronda | Angular (`angular/src/app/`) | React (`react/src/`) |
|---|---|---|
| El estado y pedir datos | `paginas/portada.ts`: `signal`, `computed` y `httpResource` | `paginas/portada.tsx`: `useState` y `useQuery` |
| Las rutas | `app.routes.ts` y `paginas/producto.ts`: el `:id` como `input()` | `rutas.tsx` y `paginas/producto.tsx`: el `:id` con `useParams` |
| Los formularios | `paginas/pedido.ts`: Signal Forms | `paginas/pedido.tsx`: React Hook Form |
| Compartir el estado | `carrito.ts`: un `@Service()` | `carrito.ts`: un store de Zustand |
| Las 2000 filas que se miden | `paginas/inventario.ts` y `fila.ts` | `paginas/inventario.tsx` y `fila.tsx` |

En React, `variantes/inventario.memo.tsx` es el mismo inventario con `memo`, `useMemo` y `useCallback` a mano.

## Cómo correrlo

Necesitas Node.js 24.15 o más nuevo (el que pide Angular CLI 22.3).

```bash
# Angular
cd angular
npm install
npx ng serve                       # http://localhost:4200
npx ng build

# React
cd react
npm install
npm run dev                        # http://localhost:5173
npm run build
npx vite build --mode compilador   # con React Compiler
npx vite build --mode memo         # con la memorización a mano
```

## Los dos en la misma página

Cada carpeta de `juntos/` trae solo el código. Para probarlo, cópialo sobre el `src/` de una copia de `angular/` o de `react/`:

| Carpeta | Qué muestra | Se prueba sobre |
|---|---|---|
| `react-en-angular/` | Un componente de Angular presta su elemento y React dibuja ahí con `createRoot` | `angular/`, con `react`, `react-dom`, `@types/react` y `@types/react-dom` |
| `angular-elemento/` | Un componente de Angular como web component | `angular/`, con `@angular/elements` en la misma versión que `@angular/core` |
| `angular-en-react/` | React usa ese web component, y un componente de React como web component | `react/`, cargando también en `index.html` el `main.js` que compila `angular-elemento/` |

## Licencia

MIT. Úsalo, cópialo y adáptalo para tus proyectos.
