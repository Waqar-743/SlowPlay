import { cpSync, readFileSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = fileURLToPath(new URL('./', import.meta.url))
const source = fileURLToPath(new URL('./site/', import.meta.url))
const outDirIndex = process.argv.indexOf('--outDir')
if (outDirIndex >= 0 && !process.argv[outDirIndex + 1]) throw new Error('--outDir requires a directory')
const output = outDirIndex >= 0 ? path.resolve(process.argv[outDirIndex + 1]) : path.join(root, 'dist')
const cacheRoot = process.env.FRAMEFOLIO_BUILD_CACHE ? path.resolve(root, '../..', process.env.FRAMEFOLIO_BUILD_CACHE) : null
if (output !== path.join(root, 'dist') && (!cacheRoot || output !== path.join(cacheRoot, 'raah'))) throw new Error('Unexpected RAAH build output path')
// The only removed directory is this project's generated build output.
readFileSync(new URL('./site/index.html', import.meta.url), 'utf8')
rmSync(output, { recursive: true, force: true })
cpSync(source, output, { recursive: true })
console.log('Built RAAH: single-screen hero template and local assets.')
