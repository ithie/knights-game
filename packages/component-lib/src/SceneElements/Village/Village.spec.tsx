import { render } from '@testing-library/react'
import Village from './Village'
import { vi, describe, it, expect } from 'vitest'
import 'jest-styled-components'

const mockMathRandom = vi.spyOn(Math, 'random')

describe('Village', () => {
  it('renders', () => {
    mockMathRandom.mockReturnValue(0.5)

    const { asFragment } = render(<Village top={0} left={0} />)

    expect(asFragment()).toMatchSnapshot()

    mockMathRandom.mockRestore()
  })
})
