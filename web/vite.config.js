import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' para que funcione en GitHub Pages (subcarpeta), dominio propio o cualquier hosting.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Librerías pesadas en archivos aparte: se descargan en paralelo y se cachean entre versiones.
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (id.includes('framer-motion') || id.includes('motion-dom') || id.includes('motion-utils')) return 'motion'
          if (id.includes('@phosphor-icons')) return 'icons'
          if (id.includes('react-icons')) return 'icons'
        },
      },
    },
  },
})
