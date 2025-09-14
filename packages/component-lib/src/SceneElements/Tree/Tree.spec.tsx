import { render } from '@testing-library/react'
import Tree from './Tree'
import { vi, describe, it, expect } from 'vitest'
import 'jest-styled-components'

const mockMathRandom = vi.spyOn(Math, 'random')

describe('Tree', () => {
  it('renders', () => {
    mockMathRandom.mockReturnValue(0.5)

    const { asFragment } = render(<Tree top={0} left={0} />)

    expect(asFragment()).toMatchSnapshot()

    mockMathRandom.mockRestore()
  })
  it('renders with given both sway and delay', () => {
    mockMathRandom.mockReturnValue(0.5)

    const { asFragment } = render(
      <Tree top={0} left={0} swayStrength={1.4} delay={4} />,
    )

    expect(asFragment()).toMatchSnapshot()

    mockMathRandom.mockRestore()
  })
})
