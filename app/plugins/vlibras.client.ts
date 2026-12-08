import { shouldEnableVlibras } from '~/utils/vlibrasLocale'

const VLIBRAS_SCRIPT = 'https://vlibras.gov.br/app/vlibras-plugin.js'
const VLIBRAS_APP = 'https://vlibras.gov.br/app'

function visitVlibrasRoots(visitor: (root: Document | ShadowRoot) => void) {
  function walk(root: Document | ShadowRoot) {
    visitor(root)
    root.querySelectorAll('*').forEach((el) => {
      if (el.shadowRoot) {
        walk(el.shadowRoot)
      }
    })
  }
  walk(document)
}

function setMarkupHostsVisible(visible: boolean) {
  document.querySelectorAll<HTMLElement>('[vw]').forEach((host) => {
    host.style.display = visible ? '' : 'none'
  })
}

function setFloatingAccessVisible(visible: boolean) {
  visitVlibrasRoots((root) => {
    const access = root.getElementById('vlibras-access')
    if (access instanceof HTMLElement) {
      access.style.setProperty('display', visible ? '' : 'none', 'important')
    }
  })
}

export default defineNuxtPlugin((nuxtApp) => {
  if (!import.meta.client) {
    return
  }

  const i18n = nuxtApp.$i18n
  const compactMq = window.matchMedia('(max-width: 639px)')
  const styledAccess = new WeakSet<HTMLElement>()

  let widget: unknown
  let scriptPromise: Promise<void> | null

  function styleAccess(access: HTMLElement) {
    const compact = compactMq.matches
    access.style.setProperty('top', 'auto', 'important')
    if (compact) {
      access.style.setProperty('right', 'auto', 'important')
      access.style.setProperty('left', '0.75rem', 'important')
      access.style.setProperty('bottom', '1rem', 'important')
    } else {
      access.style.setProperty('left', 'auto', 'important')
      access.style.setProperty('right', '1rem', 'important')
      access.style.setProperty('bottom', '1.25rem', 'important')
    }
    if (!styledAccess.has(access)) {
      styledAccess.add(access)
      const attrObs = new MutationObserver(() => {
        if (shouldEnableVlibras(i18n.locale.value)) {
          styleAccess(access)
        }
      })
      attrObs.observe(access, { attributes: true, attributeFilter: ['style'] })
    }
  }

  function applyPosition() {
    if (!shouldEnableVlibras(i18n.locale.value)) {
      return
    }
    visitVlibrasRoots((root) => {
      const access = root.getElementById('vlibras-access')
      if (access instanceof HTMLElement) {
        styleAccess(access)
      }
    })
  }

  function ensureScript(): Promise<void> {
    if (typeof window.VLibras !== 'undefined') {
      return Promise.resolve()
    }
    if (scriptPromise) {
      return scriptPromise
    }
    scriptPromise = new Promise((resolve, reject) => {
      const existing = document.querySelector<HTMLScriptElement>(
        `script[src="${VLIBRAS_SCRIPT}"]`
      )
      if (existing) {
        if (typeof window.VLibras !== 'undefined') {
          resolve()
          return
        }
        existing.addEventListener('load', () => resolve(), { once: true })
        existing.addEventListener('error', () => reject(), { once: true })
        return
      }
      const script = document.createElement('script')
      script.src = VLIBRAS_SCRIPT
      script.defer = true
      script.onload = () => resolve()
      script.onerror = () => reject(new Error('vlibras script failed'))
      document.head.appendChild(script)
    })
    return scriptPromise
  }

  async function enable() {
    await ensureScript()
    if (window.VLibras && !widget) {
      widget = new window.VLibras.Widget(VLIBRAS_APP)
    }
    setMarkupHostsVisible(true)
    setFloatingAccessVisible(true)
    applyPosition()
    window.setTimeout(applyPosition, 400)
    window.setTimeout(applyPosition, 1200)
  }

  function disable() {
    setMarkupHostsVisible(false)
    setFloatingAccessVisible(false)
  }

  async function syncLocale() {
    if (shouldEnableVlibras(i18n.locale.value)) {
      await enable()
    } else {
      disable()
    }
  }

  watch(() => i18n.locale.value, () => {
    void syncLocale()
  }, { immediate: true })

  compactMq.addEventListener('change', applyPosition)

  const domObserver = new MutationObserver(() => {
    if (shouldEnableVlibras(i18n.locale.value)) {
      applyPosition()
    }
  })
  domObserver.observe(document.documentElement, { childList: true, subtree: true })
})

declare global {
  interface Window {
    VLibras?: {
      Widget: new (baseUrl: string) => unknown
    }
  }
}
