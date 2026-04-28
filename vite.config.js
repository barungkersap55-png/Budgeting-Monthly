import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// vite-plugin-pwa dihapus karena menyebabkan error Rollup di Vercel.
// PWA manifest & service worker sekarang dikelola secara manual di folder public/.

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      external: ['xlsx'],
      output: {
        globals: {
          xlsx: 'XLSX',
        },
      },
    },
  },
})
