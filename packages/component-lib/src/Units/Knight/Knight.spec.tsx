import { render, cleanup, fireEvent } from '@testing-library/react'
import { describe, it, expect, afterEach, vi } from 'vitest'
import Knight from './Knight'
import * as SelectedUnitContext from '../../../../game/src/Context/SelectedUnitContext'
import 'jest-styled-components'

const mockSelectedUnitId = vi.fn()
vi.mock('../../../../game/src/Context/SelectedUnitContext', () => ({
  useSelectedUnit: () => ({
    selectedUnitId: mockSelectedUnitId(),
    setSelectedUnitId: vi.fn(),
  }),
}))

describe('Knight', () => {
  afterEach(cleanup)

  it('render default', () => {
    mockSelectedUnitId.mockReturnValue(null)
    const { asFragment } = render(<Knight id="knight-1" top={0} left={0} />)

    expect(asFragment()).toMatchSnapshot()
  })

  it('render select-state', () => {
    mockSelectedUnitId.mockReturnValue('knight-1')
    const { asFragment } = render(<Knight id="knight-1" top={0} left={0} />)

    expect(asFragment()).toMatchSnapshot()
  })
})
