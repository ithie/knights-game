import { render } from '@testing-library/react'
import SingleTree from './SingleTree'
import { vi, describe, it, expect } from 'vitest'
import 'jest-styled-components'

const mockMathRandom = vi.spyOn(Math, 'random')

describe('SingleTree', () => {
  it('renders', () => {
    mockMathRandom.mockReturnValue(0.5)

    const { asFragment } = render(<SingleTree top={0} left={0} />)

    expect(asFragment()).toMatchSnapshot()

    mockMathRandom.mockRestore()
  })
})
