import { fileURLToPath } from 'node:url';
import type { Plugin } from 'vite';
import { rolldown } from 'rolldown';

const NAME = 'virtual:react-bundle';

/**
 * React and its router as one script in a string, for the pages that students
 * build. Those pages can't load anything, so the script is placed inside them.
 * It is the development version, because that one explains mistakes.
 */
export function reactBundle(): Plugin {
  return {
    name: 'react-bundle',
    resolveId: (id) => (id === NAME ? `\0${NAME}` : undefined),
    async load(id) {
      if (id !== `\0${NAME}`) return;
      const bundle = await rolldown({
        input: fileURLToPath(new URL('./inside.tsx', import.meta.url)),
        platform: 'browser',
        transform: { jsx: 'react-jsx', define: { 'process.env.NODE_ENV': '"development"', 'import.meta.hot': 'undefined' } },
      });
      const { output } = await bundle.generate({ format: 'iife', minify: true });
      await bundle.close();
      return `export default ${JSON.stringify(output[0].code)}`;
    },
  };
}
