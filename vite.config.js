import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Vite's default only supports Safari 16.4+ / Chrome 111+, which leaves the
    // page blank on older phones. Compile down so older iOS and Android work.
    target: ['es2019', 'chrome70', 'safari13', 'firefox68', 'edge79'],
    cssTarget: ['chrome70', 'safari13', 'firefox68', 'edge79'],
  },
  server: {
    // Forward API calls to the Express server during development
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
})
