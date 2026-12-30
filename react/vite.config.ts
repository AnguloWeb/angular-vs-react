import babel from '@rolldown/plugin-babel';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// `vite build` es la app como sale de la plantilla de Vite. Los otros modos
// son las variantes que se midieron en el video:
//   compilador   con React Compiler
//   memo         con memo, useMemo y useCallback a mano
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    ...(mode === 'compilador'
      ? [babel({ presets: [reactCompilerPreset()] })]
      : []),
  ],
  resolve: {
    alias:
      mode === 'memo'
        ? [
            {
              find: './paginas/inventario',
              replacement: '/src/variantes/inventario.memo',
            },
          ]
        : [],
  },
}));
