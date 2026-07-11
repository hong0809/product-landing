import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path matches the GitHub repo name, since GitHub Pages project sites
// are served at https://<username>.github.io/<repo-name>/
export default defineConfig({
  base: '/product-landing/',
  plugins: [react()],
})
