import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const root = fileURLToPath(new URL('./', import.meta.url))

export default defineConfig({
  plugins: [react()],
  base: process.env.PROJECT_BASE || './',
  resolve: {
    alias: {
      '@': path.join(root, 'src'),
    },
  },
})
