export const PROJECT_CASE_SLUGS = [
  'crowsec',
  'hacking-club',
  'brasilcap',
  'rodobens',
  'bashapp',
  'seth',
  'resumepro'
] as const

export type ProjectCaseSlug = (typeof PROJECT_CASE_SLUGS)[number]

export interface ProjectCase {
  slug: ProjectCaseSlug
  /** Canonical BR path; pass through `localePath` for localized URLs. */
  path: `/${string}`
  title: string
}

/** Same order as `app/pages/projetos.vue` (case studies only). */
export const PROJECT_CASES = [
  { slug: 'crowsec', path: '/projeto/crowsec', title: 'Crowsec' },
  { slug: 'hacking-club', path: '/projeto/hacking-club', title: 'Hacking Club' },
  { slug: 'brasilcap', path: '/projeto/brasilcap', title: 'Brasilcap' },
  { slug: 'rodobens', path: '/projeto/rodobens', title: 'Rodobens' },
  { slug: 'bashapp', path: '/projeto/bashapp', title: 'BashApp' },
  { slug: 'seth', path: '/projeto/seth', title: 'Seth' },
  { slug: 'resumepro', path: '/projeto/resumepro', title: 'ResumePro' }
] as const satisfies readonly ProjectCase[]

const SLUG_SET = new Set<string>(PROJECT_CASE_SLUGS)

export function isProjectCaseSlug(value: string): value is ProjectCaseSlug {
  return SLUG_SET.has(value)
}

export function getProjectCaseBySlug(slug: ProjectCaseSlug): ProjectCase {
  const found = PROJECT_CASES.find(entry => entry.slug === slug)
  if (!found) {
    throw new Error(`Unknown project case slug: ${slug}`)
  }
  return found
}

export function getNextProjectCase(slug: ProjectCaseSlug): ProjectCase {
  const index = PROJECT_CASES.findIndex(entry => entry.slug === slug)
  if (index === -1) {
    throw new Error(`Unknown project case slug: ${slug}`)
  }
  const nextIndex = (index + 1) % PROJECT_CASES.length
  return PROJECT_CASES[nextIndex]!
}

/** Matches `/projeto/...`, `/project/...`, with optional `/us` prefix. */
const PROJECT_ROUTE_SLUG_RE = /\/(?:us\/)?(?:projeto|project)\/([^/?#]+)/

export function getProjectSlugFromPath(path: string): ProjectCaseSlug | null {
  const normalized = path.split('?')[0]?.split('#')[0] ?? path
  const match = normalized.match(PROJECT_ROUTE_SLUG_RE)
  const segment = match?.[1]
  if (!segment || !isProjectCaseSlug(segment)) {
    return null
  }
  return segment
}
