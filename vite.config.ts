import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// debreeze20.github.io is a GitHub Pages *user site*, served from the domain root,
// so the base path is "/". For a project repository (e.g. /portfolio/), set
// VITE_BASE=/portfolio/ when building.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    // Three.js is only loaded on demand (desktop Home planet), so its chunk never blocks first paint.
    chunkSizeWarningLimit: 600,
  },
})
