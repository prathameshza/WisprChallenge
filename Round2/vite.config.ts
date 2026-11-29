import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative asset URLs keep the built site working from any path,
// including a GitHub Pages project subpath (and nginx at the root).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
})
