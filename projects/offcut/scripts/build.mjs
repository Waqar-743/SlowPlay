import { cpSync, mkdirSync, readFileSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import vm from 'node:vm'

const root = fileURLToPath(new URL('../', import.meta.url))
const outDirIndex = process.argv.indexOf('--outDir')
if (outDirIndex >= 0 && !process.argv[outDirIndex + 1]) throw new Error('--outDir requires a directory')
const output = outDirIndex >= 0 ? path.resolve(process.argv[outDirIndex + 1]) : path.join(root, 'dist')
const source = path.join(root, 'site')
const cacheRoot = process.env.FRAMEFOLIO_BUILD_CACHE ? path.resolve(root, '../..', process.env.FRAMEFOLIO_BUILD_CACHE) : null
if (output !== path.join(root, 'dist') && (!cacheRoot || output !== path.join(cacheRoot, 'offcut'))) throw new Error('Unexpected Offcut build output path')
const html = readFileSync(path.join(source, 'index.html'), 'utf8')
new vm.Script(html.match(/<script>([\s\S]*?)<\/script>/)[1])
if (/<(?:header|nav|footer)\b/i.test(html)) throw new Error('Offcut must remain a hero-only template')
rmSync(output, { recursive: true, force: true })
mkdirSync(output, { recursive: true })
cpSync(source, output, { recursive: true })
console.log('Built the standalone Offcut streetwear clothing-rail hero.')
