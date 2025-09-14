import { keyframes } from 'styled-components'

export const breath = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  20% {
    transform: translateY(1px);
  }
  80% {
    transform: translateY(1px);
  }
  90% {
    transform: translateY(0);
  }
`

export const raiseArm = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(160deg);
  }
`

export const lowerArm = keyframes`
  from {
    transform: rotate(160deg);
  }
  to {
    transform: rotate(0deg);
  }
`

export const waving = keyframes`
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(-30deg);
  }
`
