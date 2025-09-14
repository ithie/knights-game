import { keyframes } from 'styled-components'

export default (strength: number) => keyframes`
  0% { transform: rotate(${1 * strength}deg); }
  50% { transform: rotate(${8 * strength}deg); }
  80% { transform: rotate(${5 * strength}deg); }
  100% { transform: rotate(${2 * strength}deg); }
`
