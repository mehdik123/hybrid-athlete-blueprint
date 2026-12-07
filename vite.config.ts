import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    // `npm run dev` has no API server, so /api goes to the deployed Vercel functions.
    // Set API_PROXY_TARGET=http://127.0.0.1:3000 when running `vercel dev` instead.
    proxy: {
      '/api': {
        target: process.env.API_PROXY_TARGET || 'https://hybrid-athlete-blueprint.vercel.app',
        changeOrigin: true,
        secure: true,
      },
    },
  },
  resolve: {
    alias: {
      '@nutrition': path.resolve(__dirname, './src/nutrition'),
    },
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('framer-motion')) return 'vendor-motion';
          if (id.includes('@supabase')) return 'vendor-supabase';
          if (id.includes('react-router') || id.includes('react-dom') || id.includes('/react/')) {
            return 'vendor-react';
          }
          if (id.includes('lucide-react')) return 'vendor-icons';
          if (id.includes('sonner')) return 'vendor-ui';
        },
      },
    },
  },
});
