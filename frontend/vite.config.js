import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Use root-relative asset URLs so nested React Router routes load correctly
// when opened directly or refreshed on the production host.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
