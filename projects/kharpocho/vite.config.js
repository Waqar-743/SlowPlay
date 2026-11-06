import process from 'node:process'
import { defineConfig } from 'vite'
export default defineConfig({
  build: { target: 'es2022', chunkSizeWarningLimit: 1000 },
  base: process.env.PROJECT_BASE || './',
})
