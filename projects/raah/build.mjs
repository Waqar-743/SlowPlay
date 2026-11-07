import { cpSync, readFileSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const source = fileURLToPath(new URL('./site/', import.meta.url))
const output = fileURLToPath(new URL('./dist/', import.meta.url))
// The only removed directory is this project's generated build output.
readFileSync(new URL('./site/index.html', import.meta.url), 'utf8')
rmSync(output, { recursive: true, force: true })
cpSync(source, output, { recursive: true })
console.log('Built RAAH: single-screen hero template and local assets.')
