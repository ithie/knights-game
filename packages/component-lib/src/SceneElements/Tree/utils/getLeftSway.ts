import { keyframes } from 'styled-components'

export default (level: number) => keyframes`
  0% { transform: skewX(0deg); }
  50% { transform: skewX(-${(2 - level) * 1.5}deg); }
  100% { transform: skewX(0deg); }
`
