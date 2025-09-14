import getAmountOfTrees from './getAmountOfTrees'
import { vi, describe, it, expect } from 'vitest'

const mockMathRandom = vi.spyOn(Math, 'random')

describe('getAmountOfTrees', () => {
  it('returns 1', () => {
    mockMathRandom.mockReturnValue(0.02)

    expect(getAmountOfTrees()).toEqual(1)

    mockMathRandom.mockReturnValue(0.049)

    expect(getAmountOfTrees()).toEqual(1)
  })
  it('returns 2', () => {
    mockMathRandom.mockReturnValue(0.05)

    expect(getAmountOfTrees()).toEqual(2)

    mockMathRandom.mockReturnValue(0.24)

    expect(getAmountOfTrees()).toEqual(2)
  })
  it('returns 3', () => {
    mockMathRandom.mockReturnValue(0.25)

    expect(getAmountOfTrees()).toEqual(3)

    mockMathRandom.mockReturnValue(0.79)

    expect(getAmountOfTrees()).toEqual(3)
  })
  it('returns 4', () => {
    mockMathRandom.mockReturnValue(0.9)

    expect(getAmountOfTrees()).toEqual(4)

    mockMathRandom.mockReturnValue(1)

    expect(getAmountOfTrees()).toEqual(4)
  })
})
