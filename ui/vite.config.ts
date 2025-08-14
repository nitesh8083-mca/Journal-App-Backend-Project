import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 4200,
    proxy: {
      '/public': 'http://localhost:8080',
      '/users': 'http://localhost:8080',
      '/journal': 'http://localhost:8080',
      '/admin': 'http://localhost:8080',
    }
  }
})
