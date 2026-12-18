import { copyStorefront } from './photography.mjs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  publicDir: 'storefront', plugins: [react(), tailwindcss(), copyStorefront],
  build: { copyPublicDir: false, rollupOptions: { input: ['index.html', 'field-notes/index.html'] } },
})
