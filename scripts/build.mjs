import { spawnSync } from 'node:child_process'
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const base = process.env.SITE_BASE || '/'
const buildCache = process.env.FRAMEFOLIO_BUILD_CACHE ? path.resolve(process.env.FRAMEFOLIO_BUILD_CACHE) : null
if (!/^\/(?:[A-Za-z0-9_-]+\/)*$/.test(base)) throw new Error('SITE_BASE must be / or a path such as /SlowPlay/')
function build(workspace, extraEnv = {}, extraArgs = []) {
  const result = spawnSync(process.execPath, [process.env.npm_execpath, 'run', 'build', '--workspace', workspace, ...(extraArgs.length ? ['--', ...extraArgs] : [])], {
    cwd: root, stdio: 'inherit', env: { ...process.env, ...extraEnv },
  })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status || 1)
}
build('@framefolio/home', { SITE_BASE: base })
const siteOutput = path.join(root, 'dist')
if (path.dirname(siteOutput) !== path.resolve(root)) throw new Error('Unexpected site output path')
rmSync(siteOutput, { recursive: true, force: true })
cpSync(path.join(root, 'apps/framefolio/dist'), siteOutput, { recursive: true })
const { projects } = JSON.parse(readFileSync(path.join(root, 'projects/manifest.json'), 'utf8'))
for (const { slug, showHomeLink = true } of projects) {
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('Unexpected project slug')
  const projectBase = `${base}projects/${slug}/`
  const projectOutput = buildCache ? path.join(buildCache, slug) : path.join(root, 'projects', slug, 'dist')
  if (buildCache && !projectOutput.startsWith(buildCache + path.sep)) throw new Error('Unexpected project cache path')
  build(`@framefolio/${slug}`, { PROJECT_BASE: projectBase }, buildCache ? ['--outDir', projectOutput, '--emptyOutDir'] : [])
  const output = path.join(root, 'dist/projects', slug)
  cpSync(projectOutput, output, { recursive: true })
  const htmlPath = path.join(output, 'index.html')
  const homeLink = `<a href="${base}" aria-label="Back to Framefolio" title="Back to Framefolio" style="position:fixed;top:4px;left:50%;transform:translateX(-50%);z-index:9999;display:grid;place-items:center;width:32px;height:32px;box-sizing:border-box;border:1px solid #777;background:#f7f6f3;color:#222;font:18px/1 system-ui,sans-serif;border-radius:4px;text-decoration:none">←</a>`
  const embedCleanup = `<script>if(window.self!==window.top){document.querySelector('a[aria-label="Back to Framefolio"]')?.remove()}</script>`
  writeFileSync(htmlPath, readFileSync(htmlPath, 'utf8').replace('</body>', `${showHomeLink ? homeLink : ''}${embedCleanup}</body>`))
}
// Preserve the former nested gallery URLs while making Framefolio the only homepage.
const formerHome = path.join(siteOutput, 'projects/framefolio-original')
mkdirSync(formerHome, { recursive: true })
for (const [file, destination] of [['index.html', base], ['project.html', `${base}project.html`]]) {
  writeFileSync(path.join(formerHome, file), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Framefolio</title><meta http-equiv="refresh" content="0;url=${destination}"><script>location.replace(${JSON.stringify(destination)}+location.search+location.hash)</script><a href="${destination}">Open Framefolio</a></html>`)
}
writeFileSync(path.join(root, 'dist/.nojekyll'), '')
console.log(`Built Framefolio and ${projects.length} projects for ${base}`)
