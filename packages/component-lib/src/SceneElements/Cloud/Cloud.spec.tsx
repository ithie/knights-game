import { render } from '@testing-library/react'
import Cloud from './Cloud'
import { vi, describe, it, expect } from 'vitest'
import 'jest-styled-components'

const mockMathRandom = vi.spyOn(Math, 'random')

describe('Cloud', () => {
  it('renders', () => {
    mockMathRandom.mockReturnValue(0.5)

    const { asFragment } = render(<Cloud top={0} left={0} />)

    expect(asFragment()).toMatchSnapshot()

    mockMathRandom.mockRestore()
  })
})
