import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Treat GLBs as static assets (URL imports) — not JS modules
  assetsInclude: ['**/*.glb', '**/*.gltf'],
})
