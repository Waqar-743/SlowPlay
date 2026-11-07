import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'
const collectionProjects = JSON.parse(readFileSync(new URL('../apps/framefolio/site/collection.json', import.meta.url), 'utf8')).projects
const galleryCount = collectionProjects.length
const templateCount = collectionProjects.filter(project => project.category === 'Templates').length

const internalFailures = new WeakMap()
const galleryCards = page => page.locator('#project-grid article.project-card')

test.beforeEach(async ({ page, baseURL }) => {
  const failures = []
  const origin = new URL(baseURL).origin
  internalFailures.set(page, failures)
  page.on('pageerror', error => failures.push(error.message))
  page.on('response', response => {
    if (new URL(response.url()).origin === origin && response.status() >= 400) {
      failures.push(`${response.status()} ${response.url()}`)
    }
  })
  page.on('requestfailed', request => {
    if (new URL(request.url()).origin === origin && request.failure()?.errorText !== 'net::ERR_ABORTED') {
      failures.push(`${request.failure()?.errorText} ${request.url()}`)
    }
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

async function expectFramefolioHome(page) {
  await expect(page).toHaveTitle(/Framefolio/i)
  await expect(page.locator('#hero-title')).toHaveText(/Websites, templates,.*and 3D characters/)
  await expect(page.locator('.hero')).toHaveCount(0)
  await expect(galleryCards(page)).toHaveCount(galleryCount)
}

test('original Framefolio is the homepage, searches all projects and includes AKI under Templates', async ({ page, baseURL }) => {
  await page.goto('./')
  await expectFramefolioHome(page)
  await decodedImages(page)
  const cards = galleryCards(page)
  const search = page.getByRole('searchbox', { name: 'Search the collection' })
  await search.fill('Grotto')
  await expect(cards).toHaveCount(1)
  await expect(cards).toContainText('Grotto')
  await search.fill('no-project-has-this-name')
  await expect(cards).toHaveCount(0)
  await expect(page.locator('#empty-state')).toBeVisible()
  await search.fill('')
  await expect(cards).toHaveCount(galleryCount)
  const templatesFilter = page.locator('#category-navigation').getByRole('button', { name: 'Show Templates', exact: true })
  await templatesFilter.click()
  await expect(templatesFilter).toHaveAttribute('aria-pressed', 'true')
  await expect(cards).toHaveCount(templateCount)
  const akiCard = cards.filter({ has: page.getByRole('heading', { name: 'AKI', exact: true }) })
  await expect(akiCard).toHaveCount(1)
  await expect(akiCard.locator('.project-category')).toHaveText('Templates')
  const akiURL = new URL('projects/aki/', baseURL).href
  expect(new URL(await akiCard.getByRole('link').getAttribute('href'), page.url()).href).toBe(akiURL)
  await page.locator('#category-navigation').getByRole('button', { name: 'Show All work', exact: true }).click()
  await expect(cards).toHaveCount(galleryCount)
  const akiTemplate = page.locator('#templates #aki-template')
  await akiTemplate.scrollIntoViewIfNeeded()
  await expect(akiTemplate).toBeVisible()
  await expect(akiTemplate).toContainText('AKI')
  const templateLink = akiTemplate.getByRole('link', { name: 'Open AKI template in a new tab', exact: true })
  await expect(templateLink).toBeVisible()
  expect(new URL(await templateLink.getAttribute('href'), page.url()).href).toBe(akiURL)
})

test('the original homepage and collection fit desktop and narrow touch layouts', async ({ page }) => {
  await page.goto('./')
  await expectFramefolioHome(page)
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
    await page.setViewportSize(viewport)
    await expect(page.getByRole('searchbox', { name: 'Search the collection' })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
    const cards = galleryCards(page)
    await expect(cards).toHaveCount(galleryCount)
    for (const card of await cards.all()) {
      const link = card.getByRole('link')
      await link.scrollIntoViewIfNeeded()
      await expect(link).toBeVisible()
      const box = await link.boundingBox()
      expect(box.width).toBeGreaterThanOrEqual(44)
      expect(box.height).toBeGreaterThanOrEqual(44)
    }
    const akiTemplate = page.locator('#templates #aki-template')
    await akiTemplate.scrollIntoViewIfNeeded()
    const templateAction = akiTemplate.locator('.v3-inline-link')
    await expect(templateAction).toHaveAccessibleName(/Open AKI template/)
    await expect(templateAction).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
  }
})

test('original sample previews retain theme controls and relative query routing at the main root', async ({ page, baseURL }) => {
  await page.goto('./')
  await expectFramefolioHome(page)
  const previousTheme = await page.locator('html').getAttribute('data-theme')
  const nextTheme = previousTheme === 'dark' ? 'light' : 'dark'
  await page.locator('[data-theme-toggle]').first().click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', nextTheme)
  const detailLink = page.locator('a[href="project.html?project=forma"]').first()
  expect(await detailLink.getAttribute('href')).toBe('project.html?project=forma')
  // Native gallery links open new tabs; resolve their actual relative destination here.
  await page.goto(new URL(await detailLink.getAttribute('href'), page.url()).href)
  await expect(page).toHaveURL(new URL('project.html?project=forma', baseURL).href)
  await expect(page.locator('#project-title')).toHaveText('Forma Studio')
  await expect(page.locator('#preview .demo-forma')).toBeVisible()
  await expect(page.locator('#project-category')).toHaveText('WEBSITES / SAMPLE CONCEPT')
  await expect(page.locator('html')).toHaveAttribute('data-theme', nextTheme)
  await expect(page.getByLabel('Browse projects')).toBeVisible()
  await decodedImages(page)
  await page.locator('.viewer-header .wordmark').click()
  await expect(page).toHaveURL(baseURL)
  await expectFramefolioHome(page)
})

test('MEHR is available in Templates and opens only its runway hero and product rail', async ({ page, baseURL }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./')
  await expectFramefolioHome(page)
  await page.locator('#category-navigation').getByRole('button', { name: 'Show Templates', exact: true }).click()
  const mehrCard = galleryCards(page).filter({ has: page.locator('a[href="projects/mehr/"]') })
  await expect(mehrCard).toHaveCount(1)
  await expect(mehrCard.locator('.project-category')).toHaveText('Templates')
  const destination = new URL('projects/mehr/', baseURL).href
  expect(new URL(await mehrCard.getByRole('link').getAttribute('href'), page.url()).href).toBe(destination)
  const shelf = page.locator('#templates #mehr-template')
  await shelf.scrollIntoViewIfNeeded()
  await expect(shelf).toBeVisible()
  const previewLink = shelf.getByRole('link', { name: 'Open MEHR template in a new tab', exact: true })
  await expect(previewLink).toBeVisible()
  await expect(previewLink).toHaveAttribute('target', '_blank')
  expect(new URL(await previewLink.getAttribute('href'), page.url()).href).toBe(destination)

  await page.goto(destination)
  await expect(page).toHaveTitle(/MEHR/)
  await expect(page.locator('#wait')).toBeHidden()
  await expect(page.locator('header, nav, footer')).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Back to Framefolio', exact: true })).toHaveCount(0)
  await expect(page.locator('#stage')).toBeVisible()
  await expect(page.locator('#rail')).toBeVisible()
  await expect(page.locator('#line .m')).toHaveCount(6)
  await expect(page.locator('#rail .card')).toHaveCount(12)
  await expect(page.locator('#lookStatus')).toContainText(/Look 1 of 6: Noor/)
  await page.locator('#shopLook').click()
  const panel = page.locator('#panel')
  await expect(panel).toBeVisible()
  await expect(panel).toContainText('Noor Lawn Kurta')
  await expect(panel).toContainText('Noor Organza Dupatta')
  await page.keyboard.press('Escape')
  await expect(panel).toBeHidden()
  await page.locator('#next').click()
  await expect(page.locator('#lookStatus')).toContainText(/Look 2 of 6: Saba/)
  await page.locator('#shopLook').click()
  await expect(panel).toContainText('Saba Silk Kurta')
  await expect(panel).toContainText('Saba Organza Dupatta')
  await expect(panel).not.toContainText('Noor Lawn Kurta')
  await page.keyboard.press('Escape')
  for (const number of [3, 4, 5, 6, 1]) {
    await page.locator('#next').click()
    await expect(page.locator('#lookStatus')).toContainText(`Look ${number} of 6:`)
  }
  await page.locator('#stage').focus()
  await page.keyboard.press('ArrowLeft')
  await expect(page.locator('#lookStatus')).toContainText(/Look 6 of 6: Surkh/)
})

test('MEHR fills desktop, narrow mobile and short landscape viewports without extra sections', async ({ page, baseURL }) => {
  await page.goto(new URL('projects/mehr/', baseURL).href)
  await expect(page.locator('#wait')).toBeHidden()
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }, { width: 820, height: 390 }]) {
    await page.setViewportSize(viewport)
    await expect(page.locator('#stage')).toBeVisible()
    await expect(page.locator('#rail')).toBeVisible()
    await expect.poll(() => page.evaluate(() => {
      const main = document.querySelector('main').getBoundingClientRect()
      return Math.abs(main.top) <= 1 && Math.abs(main.bottom - innerHeight) <= 1 &&
        document.documentElement.scrollWidth <= innerWidth + 1 &&
        document.documentElement.scrollHeight <= innerHeight + 1
    })).toBe(true)
    const stage = await page.locator('#stage').boundingBox()
    const rail = await page.locator('#rail').boundingBox()
    if (viewport.width > 820) {
      expect(Math.abs(stage.x + stage.width - rail.x)).toBeLessThanOrEqual(1)
      expect(Math.abs(stage.y - rail.y)).toBeLessThanOrEqual(1)
    } else {
      expect(Math.abs(stage.y + stage.height - rail.y)).toBeLessThanOrEqual(1)
      expect(Math.abs(rail.x)).toBeLessThanOrEqual(1)
      expect(Math.abs(rail.width - viewport.width)).toBeLessThanOrEqual(1)
    }
  }
})

for (const project of [
  { slug: 'aki', heading: /Let the world.*fall quiet/ },
  { slug: 'raah', heading: /Rooted here.*Made for everywhere/ },
  { slug: 'grotto', heading: /Sink into.*deep.*focus/ },
  { slug: 'skardu', heading: /Some places.*stay with you/ },
  { slug: 'arcade', heading: /A little play/ },
  { slug: 'kharpocho' },
]) {
  test(`${project.slug} has a direct gallery destination, loads real assets and returns to Framefolio`, async ({ page, baseURL }) => {
    if (project.slug === 'kharpocho') await page.setViewportSize({ width: 640, height: 480 })
    await page.goto('./')
    await expectFramefolioHome(page)
    const destination = new URL(`projects/${project.slug}/`, baseURL).href
    const link = page.locator(`#project-grid a[href="projects/${project.slug}/"]`)
    await expect(link).toHaveCount(1)
    const actualURL = new URL(await link.getAttribute('href'), page.url()).href
    expect(actualURL).toBe(destination)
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
    await page.getByRole('link', { name: 'Back to Framefolio', exact: true }).click()
    await expect(page).toHaveURL(baseURL)
    await expectFramefolioHome(page)
  })
}

test('RAAH is a visitable Templates entry with a single-screen interactive hero', async ({ page, baseURL }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./?category=templates#collection')
  const card = galleryCards(page).filter({ has: page.getByRole('heading', { name: 'RAAH — Spatial Fitting Room', exact: true }) })
  await expect(card).toHaveCount(1)
  await expect(card.locator('.project-category')).toHaveText('Templates')
  const destination = new URL('projects/raah/', baseURL).href
  expect(new URL(await card.getByRole('link').getAttribute('href'), page.url()).href).toBe(destination)
  const feature = page.locator('#templates #raah-template')
  await feature.scrollIntoViewIfNeeded()
  await expect(feature).toBeVisible()
  await expect(feature.getByRole('link', { name: 'Open RAAH hero template in a new tab', exact: true })).toHaveAttribute('href', 'projects/raah/')
  await page.goto(destination)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Rooted here.*Made for everywhere/)
  await expect(page.getByRole('complementary', { name: 'Fitting room tools' })).toBeVisible()
  await expect(page.getByRole('button', { name: /\b(bag|checkout)\b/i })).toHaveCount(0)
  await expect(page.locator('dialog')).toHaveCount(0)
  const tabs = page.getByRole('navigation', { name: 'Explore menswear categories' })
  await tabs.getByRole('button', { name: 'Western', exact: true }).click()
  await expect(page.locator('#itemName')).toHaveText('Dune Linen Shirt')
  await page.getByRole('button', { name: 'Next look', exact: true }).click()
  await expect(page.locator('#itemName')).toHaveText('Everyday Heavy Tee')
  await expect(page.locator('#modelCurrent')).toHaveAttribute('src', 'assets/model-4.webp')
  await tabs.getByRole('button', { name: 'Footwear', exact: true }).click()
  await page.getByRole('button', { name: 'Size 44', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Size 44', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'Black', exact: true }).click()
  await expect(page.locator('#colorLabel')).toHaveText('Colour · Black')
  for (const viewport of [{ width: 1440, height: 900 }, { width: 768, height: 900 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
    await page.setViewportSize(viewport)
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1 && document.documentElement.scrollHeight <= innerHeight + 1)).toBe(true)
    const dock = await page.locator('.buy').boundingBox()
    expect(dock.x).toBeGreaterThanOrEqual(0)
    expect(dock.x + dock.width).toBeLessThanOrEqual(viewport.width + 1)
    expect(dock.y + dock.height).toBeLessThanOrEqual(viewport.height + 1)
    await expect(page.getByRole('button', { name: 'Next look', exact: true })).toBeVisible()
    await expect(page.getByRole('group', { name: 'Garment colour', exact: true })).toBeVisible()
  }
  await page.getByRole('button', { name: 'How this preview works', exact: true }).click()
  await expect(page.locator('#miniPopover')).toBeVisible()
  await expect(page.locator('#miniPopover')).toContainText('related fixed outfits')
  await page.keyboard.press('Escape')
  await expect(page.locator('#miniPopover')).toBeHidden()
  await decodedImages(page, '#modelCurrent')
})
