import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('home archive renders its identity and core sections', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/MK Momentos/)
  await expect(page.getByRole('heading', { name: /Where molecules meet midnights/ })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Questions worth following.' })).toBeVisible()
})

test('global search can jump to a sequence tool', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Search the archive' }).click()
  await page.getByRole('textbox', { name: 'Search topics' }).fill('DNA')
  const result = page.getByRole('dialog', { name: 'Search the archive' }).getByRole('link', { name: /DNA Explorer/ })
  await expect(result).toBeVisible()
  await result.click()
  await expect(page).toHaveURL(/#dna-explorer$/)
  await expect(page.getByLabel('DNA sequence')).toBeVisible()
})

test('sequence input rejects invalid symbols', async ({ page }) => {
  await page.goto('/#curious-lab')
  await page.getByLabel('DNA sequence').fill('ACGN')
  await expect(page.getByRole('alert')).toContainText('not a DNA nucleotide')
})

test('destination map opens an attributed landmark photograph', async ({ page }) => {
  await page.goto('/#atlas')
  await page.getByRole('button', { name: 'Select Germany on the map' }).click()
  await expect(page.getByRole('heading', { name: 'Germany', exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'View photograph: Brandenburg Gate' }).click()
  const lightbox = page.getByRole('dialog', { name: 'Brandenburg Gate' })
  await expect(lightbox).toBeVisible()
  await expect(lightbox.getByRole('link', { name: 'CC BY 3.0' })).toBeVisible()
  await lightbox.getByRole('button', { name: 'Close photograph' }).click()
  await expect(lightbox).not.toBeVisible()
})

test('theme toggle changes theme tokens without losing the page', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch to dark mode' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.waitForFunction(() => Array.from(document.getAnimations()).every((animation) => animation.playState !== 'running'))
  await page.getByRole('button', { name: 'Switch to light mode' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.waitForFunction(() => Array.from(document.getAnimations()).every((animation) => animation.playState !== 'running'))
  await expect(page.getByRole('heading', { name: /Where molecules meet midnights/ })).toBeVisible()
})

test('home page has no WCAG 2.1 A/AA axe violations', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Where molecules meet midnights/ })).toBeVisible()
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  const summary = violations.map(({ id, impact, help, nodes }) => ({
    id,
    impact,
    help,
    nodes: nodes.map((node) => ({ target: node.target, failureSummary: node.failureSummary })),
  }))
  expect(summary, JSON.stringify(summary, null, 2)).toEqual([])
})

test('dark theme has no WCAG 2.1 A/AA axe violations', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch to dark mode' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.waitForFunction(() => Array.from(document.getAnimations()).every((animation) => animation.playState !== 'running'))
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  const summary = violations.map(({ id, impact, help, nodes }) => ({
    id,
    impact,
    help,
    nodes: nodes.map((node) => ({ target: node.target, failureSummary: node.failureSummary })),
  }))
  expect(summary, JSON.stringify(summary, null, 2)).toEqual([])
})

test('archive fits a narrow mobile viewport without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeVisible()
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }))
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport)
})
