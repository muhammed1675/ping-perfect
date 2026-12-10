import { seoPages } from './vite.seo-pages.js';
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), seoPages()],
})
