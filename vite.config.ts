import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id: string): string | undefined {
          const normalized = id.replace(/\\/g, '/');

          if (
            normalized.includes('/node_modules/react/') ||
            normalized.includes('/node_modules/react-dom/') ||
            normalized.includes('/node_modules/scheduler/')
          ) {
            return 'react-vendor';
          }

          if (normalized.endsWith('/src/data/featured.ts')) {
            return 'featured-catalog';
          }

          if (
            normalized.endsWith('/src/data/films.ts') ||
            normalized.endsWith('/src/data/celebrityLists.ts') ||
            normalized.endsWith('/src/data/fullCatalog.ts')
          ) {
            return 'criterion-catalog';
          }

          return undefined;
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/__tests__/**/*.test.{ts,tsx}'],
    exclude: ['node_modules', 'dist', 'e2e/**', '.agents/**'],
    css: false,
  },
});
