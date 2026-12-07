import { describe, expect, it } from 'vitest'
import {
  getNextProjectCase,
  getProjectSlugFromPath,
  PROJECT_CASES,
  PROJECT_CASE_SLUGS
} from './projectCases'

describe('projectCases', () => {
  it('defines seven cases in listing order', () => {
    expect(PROJECT_CASES).toHaveLength(7)
    expect(PROJECT_CASE_SLUGS).toEqual([
      'crowsec',
      'hacking-club',
      'brasilcap',
      'rodobens',
      'bashapp',
      'seth',
      'resumepro'
    ])
  })

  it('returns the next case and wraps from the last to the first', () => {
    expect(getNextProjectCase('crowsec').slug).toBe('hacking-club')
    expect(getNextProjectCase('resumepro').slug).toBe('crowsec')
  })

  it('parses project slugs from localized paths', () => {
    expect(getProjectSlugFromPath('/projeto/crowsec')).toBe('crowsec')
    expect(getProjectSlugFromPath('/us/projeto/hacking-club')).toBe('hacking-club')
    expect(getProjectSlugFromPath('/us/project/resumepro')).toBe('resumepro')
    expect(getProjectSlugFromPath('/projetos')).toBeNull()
  })
})
