import { describe, expect, it } from 'vitest'
import { findMissingInstalledIcons } from './iconifyInstalled'
import { TECH_STACK_META, TECH_STACK_SLUGS } from './techStack'

describe('techStack icons', () => {
  it('usa apenas ícones presentes nas coleções Iconify instaladas', () => {
    const icons = TECH_STACK_SLUGS.map(slug => TECH_STACK_META[slug].icon).filter(
      (icon): icon is string => Boolean(icon)
    )
    const missing = findMissingInstalledIcons(icons)

    expect(
      missing,
      missing.map(m => `${m.icon} (${m.reason})`).join('\n')
    ).toEqual([])
  })
})
