import { describe, expect, it } from 'vitest'
import menuItemAnimation from './menuItemAnimation'

describe('menuItemAnimation', () => {
  it('should return adapted css', () => {
    expect(menuItemAnimation(1)).toMatchSnapshot()
    expect(menuItemAnimation(0)).toMatchSnapshot()
    expect(menuItemAnimation(3)).toMatchSnapshot()
  })
})
