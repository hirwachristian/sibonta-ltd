import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, '.'),
    },
  },
  build: {
    rollupOptions: {
      // Two HTML entry pages: the main site, and the IT Solutions portal with its own
      // Google title, description and WhatsApp/Facebook preview picture.
      input: {
        main: path.resolve(import.meta.dirname, 'index.html'),
        itServices: path.resolve(import.meta.dirname, 'it-services.html'),
      },
    },
  },
});
