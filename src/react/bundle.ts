import { fileURLToPath } from 'node:url';
import type { Plugin } from 'vite';
import { rolldown } from 'rolldown';

/** What each script holds, by the name under which the app asks for it. */
const scripts: Record<string, string> = {
  'virtual:react-bundle': './inside.tsx',
  // Also React, with everything that tests need.
  'virtual:tests-bundle': './insideTests.ts',
};

/**
 * React and its router as one script in a string, for the pages that students
 * build. Those pages can't load anything, so the script is placed inside them.
 * It is the development version, because that one explains mistakes.
 */
export function reactBundle(): Plugin {
  return {
    name: 'react-bundle',
    resolveId: (id) => (id in scripts ? `\0${id}` : undefined),
    async load(id) {
      const file = scripts[id.slice(1)];
      if (!id.startsWith('\0') || !file) return;
      const bundle = await rolldown({
        input: fileURLToPath(new URL(file, import.meta.url)),
        platform: 'browser',
        transform: { jsx: 'react-jsx', define: { 'process.env.NODE_ENV': '"development"', 'import.meta.hot': 'undefined' } },
      });
      const { output } = await bundle.generate({ format: 'iife', minify: true });
      await bundle.close();
      return `export default ${JSON.stringify(output[0].code)}`;
    },
  };
}
