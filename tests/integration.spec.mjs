import { test, expect } from '@playwright/test'

const internalFailures = new WeakMap()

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

test('Framefolio shows the collection, searches projects and filters categories', async ({ page }) => {
  await page.goto('./')
  await expect(page).toHaveTitle(/Framefolio/i)
  const cards = page.getByRole('article')
  await expect(cards).toHaveCount(6)
  await decodedImages(page)
  const search = page.getByRole('searchbox', { name: 'Search projects' })
  await search.fill('Grotto')
  await expect(cards).toHaveCount(1)
  await expect(cards).toContainText(/Grotto/i)
  await search.fill('no-project-has-this-name')
  await expect(cards).toHaveCount(0)
  await search.fill('')
  await expect(cards).toHaveCount(6)
  const filters = page.getByRole('group', { name: 'Filter projects' })
  const category = filters.getByRole('button').nth(1)
  await category.click()
  await expect(category).toHaveAttribute('aria-pressed', 'true')
  await expect.poll(() => cards.count()).toBeGreaterThan(0)
  expect(await cards.count()).toBeLessThan(6)
  await filters.getByRole('button').first().click()
  await expect(cards).toHaveCount(6)
})

test('Framefolio fits desktop and narrow touch layouts with reachable project links', async ({ page }) => {
  await page.goto('./')
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
    await page.setViewportSize(viewport)
    await expect(page.getByRole('searchbox', { name: 'Search projects' })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
    const cards = page.getByRole('article')
    await expect(cards).toHaveCount(6)
    for (const card of await cards.all()) {
      const link = card.getByRole('link').first()
      await link.scrollIntoViewIfNeeded()
      await expect(link).toBeVisible()
      const box = await link.boundingBox()
      expect(box.width).toBeGreaterThanOrEqual(44)
      expect(box.height).toBeGreaterThanOrEqual(44)
    }
  }
})

for (const project of [
  { slug: 'aki', heading: /Let the world.*fall quiet/ },
  { slug: 'grotto', heading: /Sink into.*deep.*focus/ },
  { slug: 'skardu', heading: /Some places.*stay with you/ },
  { slug: 'arcade', heading: /A little play/ },
  { slug: 'kharpocho' },
  { slug: 'framefolio-original', heading: /Websites, templates,.*and 3D characters/ },
]) {
  test(`${project.slug} opens from the gallery, loads its real assets and returns home`, async ({ page, baseURL }) => {
    if (project.slug === 'kharpocho') await page.setViewportSize({ width: 640, height: 480 })
    await page.goto('./')
    const destination = new URL(`projects/${project.slug}/`, baseURL).href
    const link = page.locator(`a[href="${new URL(destination).pathname}"]`).first()
    await link.click()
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
    if (project.slug === 'framefolio-original') {
      const originalCards = page.locator('#project-grid article.project-card')
      await expect(originalCards).toHaveCount(8)
      await page.locator('#search').fill('Forma')
      await expect(originalCards).toHaveCount(1)
      await expect(originalCards).toContainText('Forma Studio')
      await page.locator('#search').fill('')
      await expect(originalCards).toHaveCount(8)
      const previousTheme = await page.locator('html').getAttribute('data-theme')
      await page.locator('[data-theme-toggle]').first().click()
      await expect(page.locator('html')).toHaveAttribute('data-theme', previousTheme === 'dark' ? 'light' : 'dark')
      const detailLink = page.locator('a[href="project.html?project=forma"]').first()
      expect(await detailLink.getAttribute('href')).toBe('project.html?project=forma')
      await page.goto(new URL(await detailLink.getAttribute('href'), page.url()).href)
      await expect(page).toHaveURL(new URL('project.html?project=forma', destination).href)
      await expect(page.locator('#project-title')).toHaveText('Forma Studio')
      await expect(page.locator('#preview .demo-forma')).toBeVisible()
      await expect(page.locator('#project-category')).toHaveText('WEBSITES / SAMPLE CONCEPT')
      await expect(page.getByLabel('Browse projects')).toBeVisible()
      await decodedImages(page)
    }
    await page.getByRole('link', { name: 'Back to Framefolio', exact: true }).click()
    await expect(page).toHaveURL(baseURL)
    await expect(page.getByRole('article')).toHaveCount(6)
  })
}
