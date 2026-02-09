import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    allowedHosts: [
      'unifyagency.in',
      'localhost',
      '127.0.0.1'
    ],
    host: '0.0.0.0',  // Important for Docker
    port: 5173
  }
})