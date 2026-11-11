import { defineConfig } from 'vite';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Foundation: Vite serves the existing classic-script game and prepares a dist/ build.
// Game logic remains load-order scripts (offline Python launcher compatible).
// New code can gradually move into ES modules under js/modules/.
export default defineConfig({
  root: '.',
  base: './',
  publicDir: false,
  server: {
    port: 5173,
    strictPort: false,
    open: false
  },
  preview: {
    port: 4173
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsInlineLimit: 0,
    sourcemap: true,
    rollupOptions: {
      input: resolve(__dirname, 'index.html')
    }
  }
});
