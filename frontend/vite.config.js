import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/c': { target: 'http://localhost:8080', changeOrigin: true },
      '/jpa': { target: 'http://localhost:8080', changeOrigin: true },
      '/Student': { target: 'http://localhost:8080', changeOrigin: true },
    },
  },
})

