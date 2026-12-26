import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // `allowedHosts: true` lets the dev server and the preview server answer
  // behind a tunnel / sandbox proxy hostname (e.g. the GenTeam preview link).
  server: { host: true, port: 5173, allowedHosts: true },
  preview: { host: true, port: 4173, allowedHosts: true },
  build: { chunkSizeWarningLimit: 1200 },
})
