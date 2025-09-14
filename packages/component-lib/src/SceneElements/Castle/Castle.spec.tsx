import { render } from '@testing-library/react'
import Castle from './Castle'
import { vi, describe, it, expect } from 'vitest'
import 'jest-styled-components'

const mockMathRandom = vi.spyOn(Math, 'random')

describe('Castle', () => {
  it('renders', () => {
    mockMathRandom.mockReturnValue(0.5)

    const { asFragment } = render(<Castle top={0} left={0} />)

    expect(asFragment()).toMatchSnapshot()

    mockMathRandom.mockRestore()
  })
})
