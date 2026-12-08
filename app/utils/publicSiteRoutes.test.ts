import { describe, expect, it } from 'vitest'
import { LIBRARY_MODULES } from './libraryModules'
import { getPublicSitePathsBr } from './publicSiteRoutes'
import { PROJECT_CASES } from './projectCases'

describe('publicSiteRoutes', () => {
  it('lists every public BR route derived from project and library catalogs', () => {
    const paths = getPublicSitePathsBr()
    expect(paths).toContain('/')
    expect(paths).toContain('/projetos')
    expect(paths).toContain('/bibliotecas')
    for (const project of PROJECT_CASES) {
      expect(paths).toContain(project.path)
    }
    for (const library of LIBRARY_MODULES) {
      expect(paths).toContain(library.path)
    }
    expect(paths).toHaveLength(3 + PROJECT_CASES.length + LIBRARY_MODULES.length)
  })
})
