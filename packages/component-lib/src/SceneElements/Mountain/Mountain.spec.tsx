import { render } from '@testing-library/react'
import Mountain from './Mountain'
import { vi, describe, it, expect } from 'vitest'
import 'jest-styled-components'

const mockMathRandom = vi.spyOn(Math, 'random')

describe('Mountain', () => {
  it('renders', () => {
    mockMathRandom.mockReturnValue(0.5)

    const { asFragment } = render(<Mountain top={0} left={0} />)

    expect(asFragment()).toMatchSnapshot()

    mockMathRandom.mockRestore()
  })
})
