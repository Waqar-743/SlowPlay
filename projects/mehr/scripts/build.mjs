import { cpSync, mkdirSync, readFileSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import vm from 'node:vm'

const root = fileURLToPath(new URL('../', import.meta.url))
const output = path.join(root, 'dist')
const source = path.join(root, 'site')
if (path.dirname(output) !== path.resolve(root)) throw new Error('Unexpected MEHR output path')
const html = readFileSync(path.join(source, 'index.html'), 'utf8')
new vm.Script(html.match(/<script>([\s\S]*?)<\/script>/)[1])
if (/<(?:header|nav|footer)\b/i.test(html)) throw new Error('MEHR must remain a hero-only template')
rmSync(output, { recursive: true, force: true })
mkdirSync(output, { recursive: true })
cpSync(source, output, { recursive: true })
console.log('Built the standalone MEHR runway hero and product sidebar.')
