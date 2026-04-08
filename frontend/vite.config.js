import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  server: {
    port: 5173,
    open: true,
    hmr: false, // 🔥 hot reload band (lag kam)
  },

  optimizeDeps: {
    include: ['react', 'react-dom'], // fast load
  },

  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1000,
  },
})