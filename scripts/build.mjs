import { spawnSync } from 'node:child_process'
import { cpSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const base = process.env.SITE_BASE || '/'
if (!/^\/(?:[A-Za-z0-9_-]+\/)*$/.test(base)) throw new Error('SITE_BASE must be / or a path such as /SlowPlay/')
function build(workspace, extraEnv = {}) {
  const result = spawnSync(process.execPath, [process.env.npm_execpath, 'run', 'build', '--workspace', workspace], {
    cwd: root, stdio: 'inherit', env: { ...process.env, ...extraEnv },
  })
  if (result.status !== 0) process.exit(result.status || 1)
}
build('@framefolio/home', { SITE_BASE: base })
const { projects } = JSON.parse(readFileSync(path.join(root, 'projects/manifest.json'), 'utf8'))
for (const { slug } of projects) {
  const projectBase = `${base}projects/${slug}/`
  build(`@framefolio/${slug}`, { PROJECT_BASE: projectBase })
  const output = path.join(root, 'dist/projects', slug)
  cpSync(path.join(root, 'projects', slug, 'dist'), output, { recursive: true })
  const htmlPath = path.join(output, 'index.html')
  const homeLink = `<a href="${base}" aria-label="Back to Framefolio" title="Back to Framefolio" style="position:fixed;top:4px;left:50%;transform:translateX(-50%);z-index:9999;display:grid;place-items:center;width:32px;height:32px;box-sizing:border-box;border:1px solid #777;background:#f7f6f3;color:#222;font:18px/1 system-ui,sans-serif;border-radius:4px;text-decoration:none">←</a>`
  writeFileSync(htmlPath, readFileSync(htmlPath, 'utf8').replace('</body>', `${homeLink}</body>`))
}
writeFileSync(path.join(root, 'dist/.nojekyll'), '')
console.log(`Built Framefolio and ${projects.length} projects for ${base}`)
