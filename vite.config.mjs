import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Servidor de desarrollo en el puerto 3000 (el mismo que usa cypress.config.js).
export default defineConfig({
  plugins: [react()],
  server: { port: 3000, open: false },
  preview: { port: 3000 },
});
