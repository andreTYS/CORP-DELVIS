import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' para que funcione en GitHub Pages (subcarpeta) o cualquier hosting.
export default defineConfig({
  base: './',
  plugins: [react()],
})
