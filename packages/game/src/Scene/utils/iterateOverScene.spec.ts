import { describe, expect, it } from 'vitest'
import iterateOverScene from './iterateOverScene'
import { ReactElement } from 'react'

describe('iterateOverScene', () => {
  it('should return mapped scene', () => {
    expect(
      iterateOverScene([['F', 'M', 'C']], (tileValue, rowIndex, colIndex) => {
        return `${tileValue}+${rowIndex}+${colIndex}` as unknown as ReactElement
      }),
    ).toEqual(['F+0+0', 'M+0+1', 'C+0+2'])

    expect(
      iterateOverScene(
        [
          ['A', 'B', 'C'],
          ['E', 'W'],
        ],
        (tileValue, rowIndex, colIndex) => {
          return `${tileValue}+${rowIndex}+${colIndex}` as unknown as ReactElement
        },
      ),
    ).toEqual(['A+0+0', 'B+0+1', 'C+0+2', 'E+1+0', 'W+1+1'])
  })
})
