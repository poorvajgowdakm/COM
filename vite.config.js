import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    watch: {
      ignored: ['**/data/**', '**/server/state.json'],
    },
    proxy: {
      '/api': 'http://127.0.0.1:3001',
    },
  },
  preview: {
    host: true,
    port: 4173,
    strictPort: true,
  },
});
