import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { localFileDbPlugin } from './vite-plugin-local-file-db';

export default defineConfig({
  plugins: [react(), tailwindcss(), localFileDbPlugin()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
