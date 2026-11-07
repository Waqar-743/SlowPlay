import http from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(fileURLToPath(new URL('../dist/', import.meta.url)))
const base = process.env.SITE_BASE || '/'
const port = Number(process.env.PORT || 4173)
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.json': 'application/json', '.glb': 'model/gltf-binary', '.zip': 'application/zip' }
http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost')
    if (base !== '/' && url.pathname === base.slice(0, -1)) {
      res.writeHead(308, { Location: base + url.search }); return res.end()
    }
    if (!url.pathname.startsWith(base)) throw new Error('Not found')
    let file = path.resolve(root, '.' + '/' + decodeURIComponent(url.pathname.slice(base.length)))
    if (file !== root && !file.startsWith(root + path.sep)) throw new Error('Not found')
    if ((await stat(file)).isDirectory()) {
      if (!url.pathname.endsWith('/')) {
        res.writeHead(308, { Location: url.pathname + '/' + url.search }); return res.end()
      }
      file = path.join(file, 'index.html')
    }
    const data = await readFile(file)
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' })
    res.end(data)
  } catch { res.writeHead(404); res.end('Not found') }
}).listen(port, '127.0.0.1', () => console.log(`Framefolio: http://127.0.0.1:${port}${base}`))
