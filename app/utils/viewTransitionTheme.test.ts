import { describe, expect, it } from 'vitest'

import { getCircularRevealRadius } from './viewTransitionTheme'

describe('getCircularRevealRadius', () => {
  it('uses the farthest corner from the click point', () => {
    const width = 1440
    const height = 900

    expect(getCircularRevealRadius(0, 0, width, height)).toBeCloseTo(
      Math.hypot(width, height),
      5
    )

    expect(getCircularRevealRadius(width, height, width, height)).toBeCloseTo(
      Math.hypot(width, height),
      5
    )

    expect(getCircularRevealRadius(720, 450, width, height)).toBeCloseTo(
      Math.hypot(720, 450),
      5
    )
  })
})
