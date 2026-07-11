import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: './' keeps all asset URLs relative, so the build works whether it's
// served from a user page (user.github.io) OR a project page (user.github.io/Portfolio/).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
