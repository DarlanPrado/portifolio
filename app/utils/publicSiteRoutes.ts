import { LIBRARY_MODULES } from './libraryModules'
import { PROJECT_CASES } from './projectCases'

const PUBLIC_LIST_PATHS = ['/', '/projetos', '/bibliotecas'] as const

/** Canonical BR paths for every public HTML page (used by sitemap and llms.txt). */
export function getPublicSitePathsBr(): string[] {
  return [
    ...PUBLIC_LIST_PATHS,
    ...PROJECT_CASES.map(entry => entry.path),
    ...LIBRARY_MODULES.map(entry => entry.path)
  ]
}
