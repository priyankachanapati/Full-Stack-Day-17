// Day 17: Chrome DevTools session on the running app (planted React bug + network issue).
// The real DevTools front end is opened for the app tab through Chrome's remote-debugging port and driven
// like a person would (panels, Quick Open, gutter breakpoint, step buttons); every picture is a screenshot of it.
// Usage (from 01-Code/frontend): node ../../02-Documentation/debugging-lab/devtools-session.mjs <out-dir> <phase>
//   phase "bug": planted bug present; phase "fixed": after the fix.
import { chromium } from '@playwright/test'

const [out, phase] = process.argv.slice(2)
process.loadEnvFile('../backend/.env.debug') // SEED_PASSWORD (throwaway); never printed
const UI = 'http://localhost:5181'
const browser = await chromium.launch({ args: ['--remote-debugging-port=9334'] })
const app = await browser.newPage({ viewport: { width: 1100, height: 760 } })
await app.goto(UI)
await app.getByLabel('Email').fill('chen@example.com')
await app.getByLabel('Password').fill(process.env.SEED_PASSWORD)
await app.getByRole('button', { name: 'Sign in' }).click()
await app.getByRole('heading', { name: 'Support tickets' }).waitFor()

const targets = await (await fetch('http://127.0.0.1:9334/json/list')).json()
const target = targets.find((t) => t.type === 'page' && t.url.startsWith(UI))
const dt = await browser.newPage({ viewport: { width: 1680, height: 1000 } })
await dt.goto(`http://127.0.0.1:9334/devtools/inspector.html?ws=127.0.0.1:9334/devtools/page/${target.id}`)
await dt.waitForTimeout(2500)
await dt.getByRole('button', { name: 'Toggle screencast' }).click() // give DevTools the full window
await dt.waitForTimeout(500)
// The Authorization header value (bearer token) is masked in every picture.
const shot = async (name) => {
  await dt.waitForTimeout(700)
  await dt.screenshot({ path: `${out}/${name}.png`, mask: [dt.getByText(/^Bearer /)], maskColor: '#444' })
  console.log('saved', name)
}
const panel = async (name) => { // Command Menu (Cmd+Shift+P) -> "Show <panel>"
  await dt.keyboard.press('Meta+Shift+P')
  await dt.waitForTimeout(500)
  await dt.keyboard.type(`Show ${name}`)
  await dt.waitForTimeout(700)
  await dt.keyboard.press('Enter')
  await dt.waitForTimeout(1000)
}

// 1) Network: change the priority filter and look at the request it sends.
await panel('Network')
await dt.getByText('Fetch/XHR', { exact: true }).click() // hide CORS preflight requests
await app.getByLabel('Priority filter').selectOption('high')
await dt.waitForTimeout(1500)
await dt.getByText(/^tickets\?/).last().click()
await shot(`${phase}-01-network-request`)
await dt.getByRole('tab', { name: 'Response' }).click()
await shot(`${phase}-02-network-response`)
if (phase === 'bug') { // the SLA dashboard fails too: which request, and why does the browser say "cannot reach"?
  await app.getByRole('button', { name: 'Retry' }).first().click() // the SLA dashboard's Retry
  await dt.waitForTimeout(2000)
  await dt.getByText(/^dashboard/).last().click()
  await dt.getByRole('tab', { name: 'Headers' }).click()
  await shot(`${phase}-03-network-dashboard-failed`)
  await panel('Console')
  await shot(`${phase}-04-console-cors-error`)
}
if (phase === 'fixed') { await browser.close(); process.exit(0) }

// 2) Sources: breakpoint on the priority filter's change handler (no console.log).
await app.getByLabel('Priority filter').selectOption('')
await panel('Sources')
await dt.keyboard.press('Meta+P')
await dt.keyboard.type('TicketFilters.tsx')
await dt.waitForTimeout(1000)
await dt.keyboard.press('Enter')
await dt.waitForTimeout(1500)
const line = dt.locator('.cm-lineNumbers .cm-gutterElement', { hasText: /^33$/ })
await line.click()
await shot('bug-05-breakpoint-set')
const change = app.getByLabel('Priority filter').selectOption('medium').catch(() => {}) // pauses in the handler
await dt.getByText('Paused on breakpoint').waitFor({ timeout: 10000 })
await dt.getByText('Closure (TicketFilters)').click() // show the component's props in Scope
await shot('bug-06-paused-scope-call-stack')
await dt.getByRole('button', { name: 'Step into next function call' }).click() // into priorities.find
await dt.waitForTimeout(500)
await dt.getByRole('button', { name: 'Step out of current function' }).click()
await dt.waitForTimeout(500)
await dt.getByRole('button', { name: 'Step into next function call' }).click() // into onChange -> changeFilters
await shot('bug-07-stepped-into-changeFilters')
await dt.getByRole('button', { name: 'Resume script execution' }).click()
await change
await browser.close()
