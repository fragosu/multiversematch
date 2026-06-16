import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Carrega as variáveis de ambiente baseadas no modo
  const env = loadEnv(mode, '.', '');

  return {
    plugins: [react()],
    define: {
      // Substitui process.env.API_KEY pelo valor real durante o build
      // O uso de || '' garante que não quebre se a variável for undefined
      'process.env.API_KEY': JSON.stringify(env.API_KEY || ''),
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    }
  };
});