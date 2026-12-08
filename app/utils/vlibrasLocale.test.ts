import { describe, expect, it } from 'vitest'
import { shouldEnableVlibras } from './vlibrasLocale'

describe('shouldEnableVlibras', () => {
  it('habilita somente para locale br', () => {
    expect(shouldEnableVlibras('br')).toBe(true)
  })

  it('desabilita para locale us (inglês)', () => {
    expect(shouldEnableVlibras('us')).toBe(false)
  })

  it('desabilita para outros códigos', () => {
    expect(shouldEnableVlibras('en')).toBe(false)
    expect(shouldEnableVlibras('')).toBe(false)
  })
})
