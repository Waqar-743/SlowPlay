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
if (output !== path.join(root, 'dist') && (!cacheRoot || output !== path.join(cacheRoot, 'try-the-look'))) throw new Error('Unexpected Try the Look build output path')
const js = readFileSync(path.join(source, 'runway.js'), 'utf8')
new vm.Script(js)
rmSync(output, { recursive: true, force: true })
mkdirSync(output, { recursive: true })
cpSync(source, output, { recursive: true })
console.log('Built the standalone Try the Look runway experience.')
