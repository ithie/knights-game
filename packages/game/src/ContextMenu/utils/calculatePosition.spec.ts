import { describe, expect, it } from 'vitest'
import calculatePosition from './calculatePosition'

describe('calculatePosition', () => {
  it('should return calculated position', () => {
    expect(calculatePosition(2, 1, 100, 150)).toEqual({
      left: 125,
      top: 176.60254037844388,
    })
    expect(calculatePosition(0, 0, 20, 110)).toEqual({
      left: -5,
      top: 71.65063509461098,
    })
    expect(calculatePosition(0, 0, 0, 0)).toEqual({
      left: -25,
      top: -38.34936490538904,
    })
  })
})
