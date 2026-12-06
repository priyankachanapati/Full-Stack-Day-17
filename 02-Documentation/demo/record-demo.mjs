// Day 17 demo recording: the running app (UI 5182 -> API 8062, real model, demo database), no captions.
// Usage (from 01-Code/frontend, copy as a local file): node record-demo.tmp.mjs <video-dir> <env-file>
import { chromium } from '@playwright/test'

const [videoDir, envFile] = process.argv.slice(2)
process.loadEnvFile(envFile) // DEMO_PASSWORD (throwaway); never printed
const UI = 'http://localhost:5182'
const browser = await chromium.launch()
const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, recordVideo: { dir: videoDir, size: { width: 1280, height: 800 } } })
const page = await context.newPage()
const pause = (s) => page.waitForTimeout(s * 1300) // a little slower than real time, for the viewer
const typeSlow = async (locator, text) => { await locator.click(); await locator.pressSequentially(text, { delay: 45 }) }
const show = async (locator, s = 3) => { await locator.scrollIntoViewIfNeeded(); await locator.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'smooth' })); await pause(s) }

async function signIn(email) {
  await page.goto(UI)
  await pause(1.5)
  await typeSlow(page.getByLabel('Email'), email)
  await page.getByLabel('Password').fill(process.env.DEMO_PASSWORD)
  await pause(0.8)
  await page.getByRole('button', { name: 'Sign in', exact: true }).click()
  await page.getByRole('heading', { name: 'Support tickets' }).waitFor()
}

// 1. Agent: ticket list and SLA dashboard
await signIn('chen@example.com')
await pause(4)
await show(page.getByRole('heading', { name: 'All tickets' }), 3)
// the priority filter (the bug fixed in the debugging lab) now filters by priority
await page.getByLabel('Priority filter').selectOption('high')
await pause(4)
await page.getByLabel('Priority filter').selectOption('')
await pause(2)

// 2. Open ticket -> similar resolved tickets with scores and resolutions
await page.getByRole('link', { name: 'VPN keeps dropping during calls' }).click()
await page.getByRole('heading', { level: 1, name: 'VPN keeps dropping during calls' }).waitFor()
await pause(3)
const similar = page.getByRole('region', { name: 'Similar resolved tickets' })
await similar.getByRole('listitem').first().waitFor()
await show(similar, 9)

// 3. Follow a suggestion: the resolved ticket and its resolution comment
await similar.getByRole('link').first().click()
await page.getByRole('heading', { level: 1 }).waitFor()
await pause(2)
await show(page.getByRole('region', { name: 'Comments' }), 5)
await page.goBack()
await pause(2)

// 4. Knowledge base search with different words
await page.getByRole('link', { name: 'Knowledge base' }).click()
await page.getByRole('heading', { name: 'Knowledge base' }).waitFor()
await pause(2)
const box = page.getByLabel('Describe the problem')
const results = page.getByRole('region', { name: 'Suggestions' })
for (const query of ['paper stuck in the copier again', 'people in the call cannot hear me speaking']) {
  await box.fill('')
  await typeSlow(box, query)
  await page.getByRole('button', { name: 'Search' }).click()
  await results.getByRole('listitem').first().waitFor()
  await show(results, 8)
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
  await pause(1.5)
}

// 5. Live indexing: resolve a ticket, then it is found in the knowledge base
await page.getByRole('link', { name: 'Tickets' }).click()
await page.getByRole('link', { name: 'Second screen stays black' }).click()
await page.getByRole('heading', { level: 1, name: 'Second screen stays black' }).waitFor()
await pause(2)
await show(page.getByRole('region', { name: 'Similar resolved tickets' }), 6)
for (const status of ['in_progress', 'resolved']) {
  const select = page.getByLabel('New status')
  await show(select, 1.5)
  await select.selectOption(status)
  await pause(1)
  await page.getByRole('button', { name: 'Update status' }).click()
  await page.getByText(/Status changed to/).waitFor()
  await pause(2.5)
}
await page.getByRole('link', { name: 'Knowledge base' }).click()
await typeSlow(page.getByLabel('Describe the problem'), 'monitor on my dock shows nothing')
await page.getByRole('button', { name: 'Search' }).click()
await results.getByRole('link', { name: 'Second screen stays black' }).waitFor()
await show(results, 8)

// 6. Employee: only her own resolved tickets are suggested
await page.getByRole('button', { name: 'Sign out' }).click()
await pause(1.5)
await signIn('asha@example.com')
await pause(2)
await page.getByRole('link', { name: 'Knowledge base' }).click()
await typeSlow(page.getByLabel('Describe the problem'), 'my vpn disconnects all the time')
await page.getByRole('button', { name: 'Search' }).click()
await results.getByRole('listitem').first().waitFor()
await show(results, 8)
await page.getByRole('link', { name: 'Tickets' }).click()
await pause(3)

await context.close()
await browser.close()
console.log('recorded')
