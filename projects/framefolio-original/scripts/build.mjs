import { build } from 'esbuild'
import { spawnSync } from 'node:child_process'
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(fileURLToPath(new URL('../', import.meta.url)))
const output = path.join(root, 'dist')
const base = process.env.SITE_BASE || '/'
if (!/^\/(?:[A-Za-z0-9_-]+\/)*$/.test(base)) throw new Error('SITE_BASE must be / or a path such as /SlowPlay/')
if (path.dirname(output) !== root || path.basename(output) !== 'dist') throw new Error('Unexpected build output path')
rmSync(output, { recursive: true, force: true })
cpSync(path.join(root, 'site'), output, { recursive: true })

await build({
  absWorkingDir: root,
  entryPoints: ['src/footer.tsx'],
  bundle: true,
  format: 'iife',
  target: ['es2020'],
  outfile: path.join(output, 'murmuration-footer.js'),
  minify: true,
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  legalComments: 'eof',
})

// Resolve the package through Node so hoisted workspace dependencies work too.
const require = createRequire(import.meta.url)
const cliPackagePath = require.resolve('@tailwindcss/cli/package.json')
const cliPackage = JSON.parse(readFileSync(cliPackagePath, 'utf8'))
const cliEntry = typeof cliPackage.bin === 'string' ? cliPackage.bin : cliPackage.bin.tailwindcss
const cli = path.resolve(path.dirname(cliPackagePath), cliEntry)
const result = spawnSync(process.execPath, [cli, '-i', 'src/styles/tailwind.css', '-o', 'dist/tailwind-utilities.css', '--minify'], { cwd: root, stdio: 'inherit' })
if (result.error) throw result.error
if (result.status !== 0) process.exit(result.status || 1)

// Keep authored archival files intact; host-specific metadata belongs to their original Site.
const originalHost = 'framefolio-atelier-1106.waqaruwaqar778.chatgpt.site'
const indexPath = path.join(output, 'index.html')
writeFileSync(indexPath, readFileSync(indexPath, 'utf8').replace(/<link\b[^>]*rel=["']canonical["'][^>]*>|<meta\b[^>]*property=["']og:image["'][^>]*>/gi, tag => tag.includes(originalHost) ? '' : tag))
const robotsPath = path.join(output, 'robots.txt')
writeFileSync(robotsPath, readFileSync(robotsPath, 'utf8').split('\n').filter(line => !line.includes(originalHost)).join('\n'))
const sitemapPath = path.join(output, 'sitemap.xml')
writeFileSync(sitemapPath, readFileSync(sitemapPath, 'utf8').replace(/\s*<url>\s*<loc>https:\/\/framefolio-atelier-1106\.waqaruwaqar778\.chatgpt\.site[^<]*<\/loc>\s*<\/url>/g, ''))

const previewPath = path.join(output, 'project.html')
const homeLink = `<a href="${base}" aria-label="Back to Framefolio" title="Back to Framefolio" style="position:fixed;top:4px;left:50%;transform:translateX(-50%);z-index:9999;display:grid;place-items:center;width:32px;height:32px;box-sizing:border-box;border:1px solid #777;background:#f7f6f3;color:#222;font:18px/1 system-ui,sans-serif;border-radius:4px;text-decoration:none">←</a>`
writeFileSync(previewPath, readFileSync(previewPath, 'utf8').replace('</body>', `${homeLink}</body>`))
console.log('Built the preserved Framefolio Studio gallery, footer, and preview pages.')
