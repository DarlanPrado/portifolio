/** Reposiciona o botão do VLibras (shadow DOM) para não cobrir CTAs do hero no mobile. */
export default defineNuxtPlugin(() => {
  if (!import.meta.client) {
    return
  }

  const compactMq = window.matchMedia('(max-width: 639px)')
  const styled = new WeakSet<HTMLElement>()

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
    if (!styled.has(access)) {
      styled.add(access)
      const attrObs = new MutationObserver(() => styleAccess(access))
      attrObs.observe(access, { attributes: true, attributeFilter: ['style'] })
    }
  }

  function visitRoot(root: Document | ShadowRoot) {
    const access = root.getElementById('vlibras-access')
    if (access instanceof HTMLElement) {
      styleAccess(access)
    }
    root.querySelectorAll('*').forEach((el) => {
      if (el.shadowRoot) {
        visitRoot(el.shadowRoot)
      }
    })
  }

  function apply() {
    visitRoot(document)
  }

  compactMq.addEventListener('change', apply)
  window.addEventListener('load', apply)

  const observer = new MutationObserver(() => apply())
  observer.observe(document.documentElement, { childList: true, subtree: true })

  apply()
  const interval = window.setInterval(apply, 400)
  window.setTimeout(() => window.clearInterval(interval), 15_000)
})
