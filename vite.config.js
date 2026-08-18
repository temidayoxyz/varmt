import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/varmt/',
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        rituals: resolve(__dirname, 'rituals.html'),
        visit: resolve(__dirname, 'visit.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
})
