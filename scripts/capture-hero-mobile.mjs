import * as chromeLauncher from 'chrome-launcher'
import fs from 'node:fs'

const { launch } = chromeLauncher

const url = process.env.CAPTURE_URL || 'http://127.0.0.1:3000/'
const out = process.env.CAPTURE_OUT || '/opt/cursor/artifacts/hero-390-dark.png'

async function main() {
  const chrome = await launch({
    chromeFlags: [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--window-size=390,844'
    ]
  })

  const targetsRes = await fetch(`http://127.0.0.1:${chrome.port}/json/version`)
  const version = await targetsRes.json()
  const puppeteer = await import('puppeteer-core')
  const browser = await puppeteer.default.connect({
    browserWSEndpoint: version.webSocketDebuggerUrl
  })
  const page = await browser.newPage()
  await page.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, 'language', { get: () => 'pt-BR' })
    Object.defineProperty(navigator, 'languages', { get: () => ['pt-BR', 'pt'] })
  })
  await page.deleteCookie(...(await page.cookies()))
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 })
  await page.setExtraHTTPHeaders({ 'Accept-Language': 'pt-BR,pt;q=0.9' })
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }])
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 })
  await page.evaluate(() => {
    document.documentElement.classList.add('dark')
    document.documentElement.style.colorScheme = 'dark'
  })
  await new Promise(r => setTimeout(r, 5000))
  fs.mkdirSync('/opt/cursor/artifacts', { recursive: true })
  await page.screenshot({ path: out, fullPage: false })
  await browser.close()
  await chrome.kill()
  console.log(out)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
