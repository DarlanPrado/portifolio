import * as chromeLauncher from 'chrome-launcher'
import * as lighthouseMod from 'lighthouse'
import fs from 'node:fs'
import path from 'node:path'

const lighthouse = lighthouseMod.default ?? lighthouseMod

const BASE = process.env.LH_BASE_URL || 'http://127.0.0.1:3000'
const OUT_DIR = process.env.LH_OUT_DIR || path.join(process.cwd(), 'lighthouse-reports')

const PAGES = [
  '/',
  '/us',
  '/projetos',
  '/projeto/crowsec',
  '/biblioteca/nuxt-zod'
]

const FORM_FACTORS = [
  { name: 'mobile', config: { formFactor: 'mobile', screenEmulation: { mobile: true } } },
  { name: 'desktop', config: { formFactor: 'desktop', screenEmulation: { mobile: false } } }
]

function slug(p) {
  return p === '/' ? 'home' : p.replace(/^\//, '').replace(/\//g, '_')
}

async function run() {
  fs.mkdirSync(OUT_DIR, { recursive: true })
  const chrome = await chromeLauncher.launch({
    chromeFlags: ['--headless', '--no-sandbox', '--disable-gpu']
  })

  const summary = []

  try {
    for (const page of PAGES) {
      const url = `${BASE}${page}`
      for (const { name, config: ff } of FORM_FACTORS) {
        const options = {
          logLevel: 'error',
          output: 'json',
          port: chrome.port,
          onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
          formFactor: ff.formFactor,
          screenEmulation: ff.screenEmulation
        }
        const result = await lighthouse(url, options)
        const file = path.join(OUT_DIR, `${slug(page)}-${name}.json`)
        fs.writeFileSync(file, JSON.stringify(result.lhr))
        const c = result.lhr.categories
        const row = {
          page,
          device: name,
          performance: Math.round(c.performance.score * 100),
          accessibility: Math.round(c.accessibility.score * 100),
          bestPractices: Math.round(c['best-practices'].score * 100),
          seo: Math.round(c.seo.score * 100)
        }
        summary.push(row)
        console.log(JSON.stringify(row))
      }
    }
    fs.writeFileSync(path.join(OUT_DIR, 'summary.json'), JSON.stringify(summary, null, 2))
  } finally {
    await chrome.kill()
  }
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
