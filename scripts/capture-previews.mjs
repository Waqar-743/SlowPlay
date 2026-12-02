import { chromium } from '@playwright/test'
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const output = process.env.PREVIEW_OUTPUT || path.join(root, 'apps/framefolio/site/assets/previews')
const origin = process.env.PREVIEW_ORIGIN || process.env.QA_ORIGIN || 'http://127.0.0.1:4173'
const captureWebGL = process.env.CAPTURE_WEBGL === '1'
const captureSlugs = process.env.PREVIEW_SLUGS
  ? process.env.PREVIEW_SLUGS.split(',').map(slug => slug.trim()).filter(Boolean)
  : ['aki', 'grotto', 'skardu', 'arcade', 'raah', 'mehr', 'offcut', 'try-the-look', 'tarrow', 'butterly', ...(captureWebGL ? ['kharpocho'] : [])]
if (captureSlugs.some(slug => !/^[a-z0-9-]+$/.test(slug))) throw new Error('Invalid preview slug')
await mkdir(output, { recursive: true })
const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
  args: ['--use-angle=swiftshader', '--enable-webgl'],
})
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' })
  context.setDefaultTimeout(20_000)
  context.setDefaultNavigationTimeout(30_000)
  for (const slug of captureSlugs) {
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(`${origin}/projects/${slug}/?preview=1`, { waitUntil: 'networkidle' })
    await page.evaluate(() => Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 5000))]))
    await page.locator('body').waitFor({ state: 'visible' })
    await page.evaluate(async () => {
      await Promise.race([
        Promise.all([...document.images].map(image => image.decode().catch(() => {}))),
        new Promise(resolve => setTimeout(resolve, 5000)),
      ])
    })
    if (slug === 'kharpocho') {
      await page.waitForFunction(() => Boolean(window.kharpocho?.state.ready), undefined, { timeout: 60_000 })
      await page.locator('#loading').waitFor({ state: 'hidden' })
    }
    // Let authored introductory transitions finish. The projects remain unchanged.
    await page.waitForTimeout(slug === 'kharpocho' ? 1500 : 2500)
    // This navigation link belongs to the collection wrapper, not the design.
    await page.locator('a[aria-label="Back to Fidgetry"]').evaluateAll(links => links.forEach(link => link.remove()))
    const screenshot = await page.screenshot({ type: 'png', fullPage: false, animations: 'disabled', timeout: 60_000 })
    await sharp(screenshot).webp({ quality: 88, effort: 6 }).toFile(path.join(output, `${slug}.webp`))
    console.log(`${slug}: ${1440}×${900}, ${errors.length} page errors${errors.length ? ` (${errors.join('; ')})` : ''}`)
    await page.close()
  }
  await context.close()
} finally {
  await browser.close()
}
if (!captureWebGL && !process.env.PREVIEW_SLUGS) {
  // The existing project render remains complete on hosts with limited WebGL memory.
  await sharp(path.join(root, 'projects/kharpocho/public/presentation/01-complete-mountain.png'))
    .resize(1440, 900, { fit: 'contain', background: '#eee9df' })
    .webp({ quality: 88, effort: 6 })
    .toFile(path.join(output, 'kharpocho.webp'))
  console.log('kharpocho: original project render, contained at 1440×900 (CAPTURE_WEBGL=1 for a live screenshot)')
}
