import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'framer-motion', 'lucide-react'],
          reasons: ['./src/data/reasons.ts'],
          album: ['./src/data/sharedAlbum.ts', './src/data/vscoPhotos.ts'],
        },
      },
    },
  },
});
