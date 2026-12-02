import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const root = fileURLToPath(new URL('./', import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: process.env.PROJECT_BASE || './',
  resolve: {
    alias: [
      { find: 'next/image', replacement: path.join(root, 'src/components/NextImageShim.tsx') },
      { find: '@/src', replacement: path.join(root, 'src') },
      { find: '@', replacement: path.join(root, 'src') },
    ],
  },
})
