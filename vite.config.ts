import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createRequire } from 'module';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const require = createRequire(import.meta.url);
const { authoringPlugin } = require('./scripts/authoring/authoringApiMiddleware.cjs');

export default defineConfig({
  plugins: [react(), authoringPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('@monaco-editor')) {
            return 'monaco-vendor';
          }
          if (id.includes('@dnd-kit')) {
            return 'dnd-vendor';
          }
          if (id.includes('@tabler/icons-react')) {
            return 'icons-vendor';
          }
          if (id.includes('three') || id.includes('@react-three')) {
            return 'three-vendor';
          }
        }
      }
    }
  },
  server: {
    port: 3030,
    strictPort: true,
    host: true
  }
});
