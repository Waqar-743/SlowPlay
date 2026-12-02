import { test, expect } from '@playwright/test'

const internalFailures = new WeakMap()
const galleryCards = page => page.locator('#project-grid article.project-card')
const previewFor = (page, slug) => page.locator(`#project-grid [data-project-slug="${slug}"] .live-preview`)
const visibleCategory = (page, category) => page.locator(`button[data-category="${category}"]:visible`).first()
const authoredSlugs = ['aki', 'grotto', 'skardu', 'arcade', 'kharpocho', 'raah', 'mehr', 'offcut', 'try-the-look', 'tarrow', 'butterly']

test.beforeEach(async ({ page, baseURL }) => {
  const failures = []
  const origin = new URL(baseURL).origin
  internalFailures.set(page, failures)
  page.on('pageerror', error => failures.push(error.message))
  page.on('response', response => {
    if (new URL(response.url()).origin === origin && response.status() >= 400) failures.push(`${response.status()} ${response.url()}`)
  })
  page.on('requestfailed', request => {
    if (new URL(request.url()).origin === origin && request.failure()?.errorText !== 'net::ERR_ABORTED') failures.push(`${request.failure()?.errorText} ${request.url()}`)
  })
})

test.afterEach(async ({ page }) => { expect(internalFailures.get(page)).toEqual([]) })

async function decodedImages(page, selector = 'img') {
  await page.locator(selector).evaluateAll(images => Promise.all(images.map(async image => {
    if (image.loading === 'lazy') image.loading = 'eager'
    await image.decode()
  })))
  expect(await page.locator(selector).evaluateAll(images => images.every(image => image.complete && image.naturalWidth > 0))).toBe(true)
}

async function expectFidgetryHome(page) {
  await expect(page).toHaveTitle(/Fidgetry/i)
  await expect(page.locator('#hero-title')).toBeVisible()
  await expect(page.locator('#pixel-wordmark')).toBeVisible()
  await expect(page.locator('main iframe, main .project-card, main .live-preview')).toHaveCount(0)
  await expect(page.getByRole('link', { name: /^Templates\b/ }).first()).toBeVisible()
}

function gifFrameCount(bytes) {
  expect(bytes.subarray(0, 6).toString()).toMatch(/^GIF8[79]a$/)
  let cursor = 13
  const packed = bytes[10]
  if (packed & 0x80) cursor += 3 * (1 << ((packed & 7) + 1))
  let frames = 0
  const skipBlocks = () => {
    while (cursor < bytes.length) {
      const size = bytes[cursor++]
      if (!size) return
      cursor += size
    }
  }
  while (cursor < bytes.length) {
    const block = bytes[cursor++]
    if (block === 0x3b) break
    if (block === 0x21) { cursor++; skipBlocks(); continue }
    if (block !== 0x2c) throw new Error('Invalid GIF block')
    const imagePacked = bytes[cursor + 8]
    cursor += 9
    if (imagePacked & 0x80) cursor += 3 * (1 << ((imagePacked & 7) + 1))
    cursor++
    skipBlocks()
    frames++
  }
  return frames
}

test('the illustrated homepage and templates gallery keep their own content', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./')
  await expectFidgetryHome(page)
  await expect(page.locator('#collection a.fx-card[href^="projects/"]')).toHaveCount(authoredSlugs.length)
  await decodedImages(page)
  const gif = page.locator('#hero-gif')
  await expect(gif).toHaveCount(1)
  const animation = await page.request.get(await gif.getAttribute('data-animation-src') || await gif.getAttribute('src'))
  expect(animation.ok()).toBe(true)
  expect(gifFrameCount(await animation.body())).toBeGreaterThan(1)
  await page.getByRole('link', { name: /^Templates\b/ }).first().click()
  await expect(page).toHaveURL(/templates\.html/)
  await expect(page.locator('#template-title')).toBeVisible()
  await expect(page.locator('aside, #about, #featured, .closing-section, .home-playground, .library-sidebar')).toHaveCount(0)
  await expect(galleryCards(page)).toHaveCount(authoredSlugs.length)
  expect(await galleryCards(page).evaluateAll(cards => cards.map(card => card.dataset.projectSlug))).toEqual(authoredSlugs)
  for (const slug of authoredSlugs) await expect(previewFor(page, slug)).toHaveCount(1)
  await expect(page.locator('#project-grid')).not.toContainText(/Forma Studio|Meet Morrow|Quiet Folio|Pebble|Fieldnotes|Mono Portfolio/)
  await decodedImages(page, '#project-grid img')
  expect(await page.locator('#project-grid img').evaluateAll(images => images.every(image => getComputedStyle(image).objectFit === 'contain' && image.naturalWidth / image.naturalHeight === 1440 / 900))).toBe(true)
})

test('the original homepage playground responds without embedding collection projects', async ({ page }) => {
  await page.goto('./')
  const stage = page.locator('#motion-stage')
  await stage.scrollIntoViewIfNeeded()
  await page.locator('[data-scene-mode="dusk"]').click()
  await expect(stage).toHaveAttribute('data-mode', 'dusk')
  await expect(page.locator('[data-scene-mode="dusk"]')).toHaveAttribute('aria-pressed', 'true')
  const paused = await stage.getAttribute('data-paused')
  await page.locator('[data-motion-toggle]').click()
  await expect(stage).toHaveAttribute('data-paused', paused === 'true' ? 'false' : 'true')
  await page.locator('[data-burst]').click()
  await expect(page.locator('.pixel-particle').first()).toBeVisible()
  await expect(page.locator('main iframe, main .project-card')).toHaveCount(0)
})

test('the former collection address redirects with its filters intact', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./components.html?category=templates&q=AKI#aki')
  await expect(page).toHaveURL(/templates\.html\?category=templates&q=AKI#aki/)
  await expect(galleryCards(page)).toHaveCount(1)
  await expect(page.locator('#search')).toHaveValue('AKI')
})

test('search, categories, sorting, reset and browser Back preserve browsing state', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./templates.html')
  const cards = galleryCards(page)
  const search = page.locator('#search')
  await search.fill('Mahr')
  await expect(cards).toHaveCount(1)
  await expect(cards).toHaveAttribute('data-project-slug', 'mehr')
  await search.fill('Grotto')
  await expect(cards).toHaveCount(1)
  await expect(cards).toContainText('Grotto')
  await expect(page).toHaveURL(/q=Grotto/)
  await search.fill('no-project-has-this-name')
  await expect(cards).toHaveCount(0)
  await expect(page.locator('#empty-state')).toBeVisible()
  await search.fill('')
  await visibleCategory(page, 'Templates').click()
  await expect(cards).toHaveCount(5)
  expect(await cards.evaluateAll(items => items.map(item => item.dataset.projectSlug))).toEqual(['aki', 'raah', 'mehr', 'try-the-look', 'tarrow'])
  await expect(visibleCategory(page, 'Templates')).toHaveAttribute('aria-pressed', 'true')
  await visibleCategory(page, 'Hero Sections').click()
  await expect(cards).toHaveCount(4)
  expect(await cards.evaluateAll(items => items.map(item => item.dataset.projectSlug))).toEqual(['grotto', 'skardu', 'arcade', 'offcut'])
  await expect(page.locator('button[data-category="Websites"]')).toHaveCount(0)
  await expect(page).toHaveURL(/category=hero-sections/)
  await page.goBack()
  await expect(cards).toHaveCount(5)
  await expect(previewFor(page, 'aki')).toHaveCount(1)
  await page.locator('#reset-filters').click()
  await expect(cards).toHaveCount(authoredSlugs.length)
  await page.locator('#sort').selectOption('az')
  expect(await cards.evaluateAll(items => items.map(item => item.dataset.projectSlug))).toEqual(['aki', 'butterly', 'grotto', 'kharpocho', 'mehr', 'offcut', 'raah', 'skardu', 'arcade', 'tarrow', 'try-the-look'])
  await expect(page.locator('#result-count')).toContainText('11')
  await page.reload()
  await expect(page.locator('#sort')).toHaveValue('az')
})

test('the complete live design fits its preview and actual controls work in place', async ({ page, context }) => {
  await page.goto('./templates.html?category=templates')
  const preview = previewFor(page, 'aki')
  await preview.scrollIntoViewIfNeeded()
  const iframe = preview.locator('iframe')
  await expect(iframe).toHaveCount(1)
  const scene = iframe.contentFrame()
  await expect(scene.getByRole('heading', { level: 1 })).toHaveText(/Let the world.*fall quiet/)
  const desktop = await iframe.evaluate(element => ({
    width: element.contentWindow.innerWidth,
    height: element.contentWindow.innerHeight,
    rect: { width: element.getBoundingClientRect().width, height: element.getBoundingClientRect().height },
    stage: { width: element.parentElement.getBoundingClientRect().width, height: element.parentElement.getBoundingClientRect().height },
  }))
  expect(desktop.width).toBe(1440)
  expect(desktop.height).toBe(900)
  expect(desktop.rect.width / desktop.rect.height).toBeCloseTo(1440 / 900, 2)
  expect(Math.abs(desktop.rect.width - desktop.stage.width)).toBeLessThanOrEqual(1)
  expect(Math.abs(desktop.rect.height - desktop.stage.height)).toBeLessThanOrEqual(1)
  await scene.getByRole('button', { name: 'Switch to dusk', exact: true }).click()
  await expect(scene.locator('.hero')).toHaveAttribute('data-mode', 'dusk')
  await page.screenshot({ path: 'test-results/pixel-v2/components-live-1440.png' })
  await preview.getByRole('button', { name: 'Enlarge AKI preview', exact: true }).click()
  await expect(preview).toHaveClass(/is-expanded/)
  await page.keyboard.press('Escape')
  await expect(preview).not.toHaveClass(/is-expanded/)
  await expect(preview.getByRole('button', { name: 'Enlarge AKI preview', exact: true })).toBeFocused()
  await preview.getByRole('button', { name: 'Show AKI mobile preview', exact: true }).click()
  await expect.poll(() => preview.locator('iframe').evaluate(element => element.contentWindow.innerWidth)).toBe(390)
  await expect.poll(() => preview.locator('iframe').evaluate(element => element.contentWindow.innerHeight)).toBe(844)
  const mobileBox = await preview.locator('iframe').boundingBox()
  expect(mobileBox.width / mobileBox.height).toBeCloseTo(390 / 844, 2)
  expect(context.pages()).toHaveLength(1)
  await preview.locator('.lp-play').click()
  await expect(preview.locator('iframe')).toHaveCount(0)
  await expect(preview.locator('img')).toBeVisible()
})

test('gallery selection and the still mode keep at most one live scene mounted', async ({ page }) => {
  await page.goto('./templates.html')
  const aki = previewFor(page, 'aki')
  await aki.scrollIntoViewIfNeeded()
  await expect(aki.locator('iframe')).toHaveCount(1)
  const grotto = previewFor(page, 'grotto')
  await grotto.locator('.lp-play').click()
  await expect(grotto.locator('iframe')).toHaveCount(1)
  await expect(aki.locator('iframe')).toHaveCount(0)
  await expect(page.locator('.live-preview iframe')).toHaveCount(1)
  await page.locator('button[data-preview-mode="still"]').click()
  await expect(page.locator('button[data-preview-mode="still"]')).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.live-preview iframe')).toHaveCount(0)
  await expect(grotto.locator('img')).toBeVisible()
  await page.locator('button[data-preview-mode="live"]').click()
  await expect(page.locator('button[data-preview-mode="live"]')).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.live-preview iframe')).toHaveCount(1)
  await page.locator('button[data-preview-mode="still"]').click()
  await aki.getByRole('button', { name: 'Show AKI mobile preview', exact: true }).click()
  await expect(page.locator('button[data-preview-mode="live"]')).toHaveAttribute('aria-pressed', 'true')
  await expect.poll(() => aki.locator('iframe').evaluate(element => element.contentWindow.innerWidth)).toBe(390)
})

test('reduced motion keeps a complete still until the visitor chooses to play', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./templates.html?category=templates')
  const preview = previewFor(page, 'aki')
  await preview.scrollIntoViewIfNeeded()
  await decodedImages(page, '#project-grid img')
  await expect(preview.locator('iframe')).toHaveCount(0)
  await expect(preview.locator('img')).toBeVisible()
  expect(await preview.locator('img').evaluate(image => getComputedStyle(image).objectFit)).toBe('contain')
  await preview.locator('.lp-play').click()
  await expect(preview.locator('iframe')).toHaveCount(1)
  await expect(preview.locator('iframe').contentFrame().getByRole('heading', { level: 1 })).toHaveText(/Let the world.*fall quiet/)
})

test('appearance persists between pages and keyboard search can be cleared', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./')
  const previousTheme = await page.locator('html').getAttribute('data-theme')
  const nextTheme = previousTheme === 'dark' ? 'light' : 'dark'
  await page.locator('[data-theme-toggle]').first().click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', nextTheme)
  await page.goto('./templates.html')
  await expect(page.locator('html')).toHaveAttribute('data-theme', nextTheme)
  await page.keyboard.press('/')
  await expect(page.locator('#search')).toBeFocused()
  await page.keyboard.type('AKI')
  await expect(galleryCards(page)).toHaveCount(1)
  await page.keyboard.press('Escape')
  await expect(page.locator('#search')).toHaveValue('')
  await expect(galleryCards(page)).toHaveCount(authoredSlugs.length)
})

test('the landing page and complete previews fit desktop and narrow touch layouts', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
    await page.setViewportSize(viewport)
    await page.goto('./')
    await expect(page.locator('#hero-title')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
    await decodedImages(page)
    await page.evaluate(() => scrollTo(0, 0))
    await page.screenshot({ path: `test-results/pixel-v2/home-${viewport.width}.png` })
    await page.goto('./templates.html')
    await expect(page.locator('#search')).toBeVisible()
    await expect(galleryCards(page)).toHaveCount(authoredSlugs.length)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
    const preview = previewFor(page, 'aki')
    await preview.scrollIntoViewIfNeeded()
    await decodedImages(page, '#project-grid img')
    await expect(preview.locator('img')).toBeVisible()
    const image = await preview.locator('img').boundingBox()
    expect(image.x).toBeGreaterThanOrEqual(0)
    expect(image.x + image.width).toBeLessThanOrEqual(viewport.width + 1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
    await page.screenshot({ path: `test-results/pixel-v2/components-${viewport.width}.png` })
  }
})

test('SlowPlay keeps only its original hero at every former game route', async ({ page, baseURL }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const destination = new URL('projects/arcade/', baseURL)
  for (const hash of ['', '#/island-drift', '#/rock-paper-scissors']) {
    await page.goto(destination.href + hash)
    const hero = page.locator('main.slowplay-hero-page > section.intro.slowplay-hero')
    await expect(hero).toHaveCount(1)
    await expect(page.locator('main > section')).toHaveCount(1)
    await expect(hero.getByRole('heading', { level: 1 })).toHaveText(/A little play\.\s*A little escape\./)
    await expect(page.locator('header, footer, nav, aside, dialog, .featured, .library-section, .closing-note, .game-grid, .game-card, .about-dialog')).toHaveCount(0)
    await expect(page.locator('main button')).toHaveCount(2)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
  }
  const hero = page.locator('.slowplay-hero')
  await hero.getByRole('button', { name: 'Pause atmosphere', exact: true }).click()
  await expect(hero).toHaveAttribute('data-paused', 'true')
  await hero.getByRole('button', { name: 'Play atmosphere', exact: true }).click()
  await expect(hero).toHaveAttribute('data-paused', 'false')
  await hero.getByRole('button', { name: 'Replay atmosphere', exact: true }).click()
  await expect(hero).toHaveAttribute('data-paused', 'false')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(destination.href)
  await expect(page.locator('main > section')).toHaveCount(1)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.slowplay-hero')).toHaveAttribute('data-paused', 'true')
})

for (const project of [
  { slug: 'aki', heading: /Let the world.*fall quiet/ },
  { slug: 'grotto', heading: /Sink into.*deep.*focus/ },
  { slug: 'skardu', heading: /Some places.*stay with you/ },
  { slug: 'arcade', heading: /A little play/ },
  { slug: 'kharpocho' },
  { slug: 'raah', heading: /Rooted here\.\s*Made for everywhere\./ },
  { slug: 'mehr', heading: /Spring Summer 2027/ },
  { slug: 'offcut' },
  { slug: 'try-the-look' },
  { slug: 'tarrow', heading: /Work ’26 Men/ },
  { slug: 'butterly', heading: /Not just\s*butter cookies/i },
]) {
  test(`${project.slug} has a direct gallery destination, loads real assets and returns to Fidgetry`, async ({ page, baseURL }) => {
    if (project.slug === 'kharpocho') await page.setViewportSize({ width: 640, height: 480 })
    if (['raah', 'mehr', 'offcut', 'try-the-look', 'tarrow'].includes(project.slug)) await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('./templates.html')
    const destination = new URL(`projects/${project.slug}/`, baseURL).href
    const link = previewFor(page, project.slug)
    await expect(link).toHaveCount(1)
    const actualURL = new URL(await link.getAttribute('data-live-preview'), page.url()).href
    expect(actualURL).toBe(destination)
    if (['raah', 'mehr', 'offcut', 'try-the-look', 'tarrow'].includes(project.slug)) {
      await link.scrollIntoViewIfNeeded()
      await link.locator('.lp-play').click()
      const iframe = link.locator('iframe')
      await expect(iframe).toHaveCount(1)
      const scene = iframe.contentFrame()
      if (project.heading) await expect(scene.getByRole('heading', { level: 1 })).toHaveText(project.heading)
      const geometry = await iframe.evaluate(element => ({
        width: element.contentWindow.innerWidth,
        height: element.contentWindow.innerHeight,
        frameWidth: element.getBoundingClientRect().width,
        frameHeight: element.getBoundingClientRect().height,
        stageWidth: element.parentElement.getBoundingClientRect().width,
        stageHeight: element.parentElement.getBoundingClientRect().height,
      }))
      expect(geometry.width).toBe(1440)
      expect(geometry.height).toBe(900)
      expect(Math.abs(geometry.frameWidth - geometry.stageWidth)).toBeLessThanOrEqual(1)
      expect(Math.abs(geometry.frameHeight - geometry.stageHeight)).toBeLessThanOrEqual(1)
      if (project.slug === 'raah') {
        const originalGarment = await scene.locator('#itemName').innerText()
        await scene.getByRole('button', { name: 'Next garment', exact: true }).click()
        await expect(scene.locator('#itemName')).not.toHaveText(originalGarment)
        await expect(scene.locator('#selectionStatus')).toContainText(await scene.locator('#itemName').innerText())
      } else if (project.slug === 'mehr') {
        await expect(scene.locator('#wait')).toBeHidden({ timeout: 30_000 })
        await scene.getByRole('button', { name: 'Next look', exact: true }).click()
        await expect(scene.locator('#lookStatus')).toContainText('Look 2 of 6: Saba')
      } else if (project.slug === 'offcut') {
        await expect(scene.locator('#logo')).toHaveText('Offcut')
        await expect(scene.locator('.g')).toHaveCount(10)
        await scene.locator('.g').last().dispatchEvent('click')
        await expect(scene.locator('body')).toHaveClass(/open/)
        await expect(scene.locator('#num')).toHaveText('10 / 10')
        await scene.getByRole('button', { name: 'Next', exact: true }).dispatchEvent('click')
        await expect(scene.locator('#num')).toHaveText('01 / 10')
        await scene.getByRole('button', { name: 'Close', exact: true }).dispatchEvent('click')
        await expect(scene.locator('body')).not.toHaveClass(/open/)
      } else if (project.slug === 'try-the-look') {
        await expect(scene.getByRole('heading', { name: /Try the Look/ })).toBeVisible()
        await expect(scene.locator('[data-rw-pieces]')).toBeVisible()
        await scene.getByRole('button', { name: 'Next look', exact: true }).click()
        await expect(scene.locator('[data-rw-pieces]')).toBeVisible()
      } else {
        await expect(scene.locator('.tarrow-wordmark')).toHaveText('TARROW')
        await expect(scene.locator('.tarrow-look')).toHaveCount(6)
      }
      await expect(page.locator('.live-preview iframe')).toHaveCount(1)
      await expect(scene.getByRole('link', { name: 'Back to Fidgetry', exact: true })).toHaveCount(0)
    }
    await page.goto(actualURL)
    await expect(page).toHaveURL(destination)
    if (project.heading) await expect(page.getByRole('heading', { level: 1 })).toHaveText(project.heading)
    if (project.slug === 'kharpocho') {
      await expect(page.locator('#scene')).toBeVisible()
      await expect.poll(() => page.evaluate(() => Boolean(window.kharpocho?.state.ready)), { timeout: 60_000 }).toBe(true)
      await expect(page.locator('#loading')).toBeHidden()
      await expect(page.locator('#error')).toBeHidden()
      await page.getByRole('button', { name: 'Controls', exact: true }).click()
      await page.getByRole('button', { name: 'Free flight', exact: true }).click()
      await expect(page.getByRole('button', { name: 'Free flight', exact: true })).toHaveAttribute('aria-pressed', 'true')
      await page.getByRole('button', { name: 'Reconstruction & downloads', exact: true }).click()
      await expect(page.locator('#about-dialog')).toBeVisible()
      await decodedImages(page, '#about-dialog img')
      const download = page.getByRole('link', { name: /Complete 3D scene/ })
      expect(new URL(await download.getAttribute('href'), page.url()).pathname)
        .toBe(new URL('assets/kharpocho-complete.glb', destination).pathname)
      await page.keyboard.press('Escape')
      await page.keyboard.press('Escape')
    } else {
      await decodedImages(page)
    }
    if (project.slug === 'skardu') {
      await page.getByRole('button', { name: 'Set the mood', exact: true }).click()
      await expect(page.getByRole('dialog')).toBeVisible()
      await page.getByRole('button', { name: 'Dusk', exact: true }).click()
      await expect(page.locator('.hero')).toHaveAttribute('data-mode', 'dusk')
      await page.keyboard.press('Escape')
      await page.getByRole('button', { name: 'Enter the scenery', exact: true }).click()
      await expect(page.locator('.hero')).toHaveClass(/is-immersive/)
      await page.keyboard.press('Escape')
      await expect(page.getByRole('button', { name: 'Enter the scenery', exact: true })).toBeFocused()
    }
    if (project.slug === 'raah') {
      await expect(page.getByRole('main', { name: 'RAAH spatial fitting room' })).toBeAttached()
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    }
    if (project.slug === 'mehr') {
      await expect(page.getByRole('main', { name: 'MEHR summer runway' })).toBeVisible()
      await expect(page.locator('#wait')).toBeHidden({ timeout: 30_000 })
    }
    if (project.slug === 'offcut') {
      await expect(page.locator('#logo')).toHaveText('Offcut')
      await expect(page.locator('.g')).toHaveCount(10)
      await page.locator('.g').last().click()
      await expect(page.locator('body')).toHaveClass(/open/)
      await expect(page.locator('#num')).toHaveText('10 / 10')
      await page.getByRole('button', { name: 'Next', exact: true }).click()
      await expect(page.locator('#num')).toHaveText('01 / 10')
      await page.getByRole('button', { name: 'Close', exact: true }).click()
      await expect(page.locator('body')).not.toHaveClass(/open/)
    }
    if (project.slug === 'try-the-look') {
      await expect(page.getByRole('heading', { name: /Try the Look/ })).toBeVisible()
      await expect(page.locator('[data-rw-pieces]')).toBeVisible()
    }
    if (project.slug === 'tarrow') {
      await expect(page.locator('.tarrow-wordmark')).toHaveText('TARROW')
      await expect(page.locator('.tarrow-look')).toHaveCount(6)
    }
    if (project.slug === 'butterly') {
      await expect(page.locator('canvas').first()).toBeVisible()
      await page.getByRole('button', { name: '500g', exact: true }).click()
      await expect(page.getByRole('button', { name: '500g', exact: true })).toHaveAttribute('aria-pressed', 'true')
    }
    if (['arcade', 'raah', 'mehr', 'offcut', 'try-the-look', 'tarrow', 'butterly'].includes(project.slug)) {
      await expect(page.getByRole('link', { name: 'Back to Fidgetry', exact: true })).toHaveCount(0)
      await page.goBack()
      await expect(page).toHaveURL(new URL('templates.html', baseURL).href)
      await expect(galleryCards(page)).toHaveCount(authoredSlugs.length)
      return
    }
    await page.getByRole('link', { name: 'Back to Fidgetry', exact: true }).click()
    await expect(page).toHaveURL(baseURL)
    await expectFidgetryHome(page)
  })
}

test('every template card includes a link button that opens the template in a new tab', async ({ page, context, baseURL }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./templates.html')
  for (const slug of authoredSlugs) {
    const openLink = page.locator(`#project-grid [data-project-slug="${slug}"] a.template-open-link`)
    await expect(openLink).toHaveCount(1)
    await expect(openLink).toBeVisible()
    await expect(openLink).toHaveAttribute('target', '_blank')
    await expect(openLink).toHaveAttribute('rel', /noopener/)
    expect(new URL(await openLink.getAttribute('href'), page.url()).href).toBe(new URL(`projects/${slug}/`, baseURL).href)
  }
  const [newTab] = await Promise.all([
    context.waitForEvent('page'),
    page.locator('#project-grid [data-project-slug="aki"] a.template-open-link').click(),
  ])
  await newTab.waitForLoadState('domcontentloaded')
  await expect(newTab).toHaveURL(new URL('projects/aki/', baseURL).href)
  await expect(newTab.getByRole('heading', { level: 1 })).toHaveText(/Let the world.*fall quiet/)
  await newTab.close()
})
