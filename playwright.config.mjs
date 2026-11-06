import { defineConfig } from '@playwright/test'

const siteBase = process.env.SITE_BASE || '/'
const origin = process.env.QA_ORIGIN || 'http://127.0.0.1:4173'
const homeURL = new URL(siteBase, origin).href
const projectURL = slug => new URL(`projects/${slug}/`, homeURL).href

// Keep browser evidence inside the repository even when a historical suite is run.
process.env.HERO_QA_DIR ||= 'test-results/hero'
process.env.ISLAND_QA_OUTPUT_DIR ||= 'test-results/arcade'
process.env.RPS_QA_OUTPUT_DIR ||= 'test-results/rps'

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  maxFailures: process.env.CI ? 3 : 0,
  timeout: 180_000,
  expect: { timeout: 15_000 },
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: homeURL,
    channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    screenshot: 'only-on-failure',
    trace: process.env.CI ? 'off' : 'retain-on-failure',
    launchOptions: { args: ['--use-angle=swiftshader', '--enable-webgl'] },
  },
  projects: [
    { name: 'framefolio', testDir: './tests', use: { baseURL: homeURL } },
    { name: 'aki', testDir: './projects/aki/tests', use: { baseURL: projectURL('aki') } },
    { name: 'grotto', testDir: './projects/grotto/tests', use: { baseURL: projectURL('grotto') } },
    { name: 'arcade', testDir: './projects/arcade/tests/e2e', use: { baseURL: projectURL('arcade') } },
  ],
  webServer: process.env.QA_ORIGIN ? undefined : {
    command: 'node scripts/serve.mjs',
    url: homeURL,
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
})
