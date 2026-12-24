import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `--mode preview` builds one self-contained HTML file that can be shared for
// review without a server. The normal build is the one to deploy.
export default defineConfig(({ mode }) => {
  const isPreview = mode === 'preview';
  return {
    plugins: [react(), ...(isPreview ? [viteSingleFile()] : [])],
    build: { outDir: isPreview ? 'dist-preview' : 'dist' },
  };
});
