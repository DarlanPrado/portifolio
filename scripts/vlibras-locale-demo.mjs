import * as chromeLauncher from 'chrome-launcher'
import fs from 'node:fs'
import path from 'node:path'

const { launch } = chromeLauncher
const BASE = process.env.DEMO_BASE || 'http://127.0.0.1:3000'
const OUT = '/opt/cursor/artifacts'

async function pageHasVlibras(page) {
  return page.evaluate(() => {
    function walk(root) {
      const access = root.getElementById?.('vlibras-access')
      if (access) {
        const r = access.getBoundingClientRect()
        const style = getComputedStyle(access)
        if (style.display !== 'none' && r.width > 0 && r.height > 0) {
          return true
        }
      }
      for (const el of root.querySelectorAll('*')) {
        if (el.shadowRoot && walk(el.shadowRoot)) {
          return true
        }
      }
      return false
    }
    return walk(document)
  })
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true })
  const chrome = await launch({
    chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu', '--window-size=390,844']
  })
  const version = await (await fetch(`http://127.0.0.1:${chrome.port}/json/version`)).json()
  const puppeteer = await import('puppeteer-core')
  const browser = await puppeteer.default.connect({ browserWSEndpoint: version.webSocketDebuggerUrl })
  const page = await browser.newPage()
  await page.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, 'language', { get: () => 'pt-BR' })
    Object.defineProperty(navigator, 'languages', { get: () => ['pt-BR', 'pt'] })
  })
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 })
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }])

  await page.setCookie({
    name: 'i18n_redirected',
    value: 'br',
    domain: '127.0.0.1',
    path: '/'
  })
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle2', timeout: 60000 })
  await page.evaluate(() => {
    document.documentElement.classList.add('dark')
  })
  await new Promise(r => setTimeout(r, 6000))
  const ptVisible = await pageHasVlibras(page)
  await page.screenshot({ path: path.join(OUT, 'vlibras-locale-pt-home.png') })

  await page.goto(`${BASE}/us`, { waitUntil: 'networkidle2', timeout: 60000 })
  await new Promise(r => setTimeout(r, 5000))
  const usHidden = !(await pageHasVlibras(page))
  await page.screenshot({ path: path.join(OUT, 'vlibras-locale-us-home.png') })

  await page.goto(`${BASE}/`, { waitUntil: 'networkidle2', timeout: 60000 })
  await new Promise(r => setTimeout(r, 4000))
  await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find(b => b.textContent?.includes('PT'))
    btn?.click()
  })
  await new Promise(r => setTimeout(r, 800))
  await page.evaluate(() => {
    const item = [...document.querySelectorAll('[role="menuitemcheckbox"], [role="menuitem"]')].find(el => /english/i.test(el.textContent || ''))
    item?.click()
  })
  await new Promise(r => setTimeout(r, 3000))
  const afterEn = !(await pageHasVlibras(page))
  await page.screenshot({ path: path.join(OUT, 'vlibras-locale-after-switch-en.png') })

  await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find(b => b.textContent?.includes('EN'))
    btn?.click()
  })
  await new Promise(r => setTimeout(r, 800))
  await page.evaluate(() => {
    const item = [...document.querySelectorAll('[role="menuitemcheckbox"], [role="menuitem"]')].find(el => /português/i.test(el.textContent || ''))
    item?.click()
  })
  await new Promise(r => setTimeout(r, 6000))
  const afterPt = await pageHasVlibras(page)
  await page.screenshot({ path: path.join(OUT, 'vlibras-locale-after-switch-pt.png') })

  const frames = [
    'vlibras-locale-pt-home.png',
    'vlibras-locale-us-home.png',
    'vlibras-locale-after-switch-en.png',
    'vlibras-locale-after-switch-pt.png'
  ]
  console.log(JSON.stringify({
    ptVisible,
    usHidden,
    afterEn,
    afterPt,
    frames: frames.map(f => path.join(OUT, f))
  }))

  await browser.close()
  await chrome.kill()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
