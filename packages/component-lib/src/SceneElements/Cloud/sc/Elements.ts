import styled, { keyframes, css } from 'styled-components'
import { HEX_WIDTH, HEX_HEIGHT } from '../../../../../shared/src/config'

const float = keyframes`
  0% {
    transform: translateX(0);
    opacity: 0;
  }
  5% {
    transform: translateX(10%);
    opacity: 0.9;
  }
  95% {
    transform: translateX(90%);
    opacity: 0.9;
  }
  100% {
    transform: translateX(100%);
    opacity: 0;
  }
`

export const CloudWrapper = styled.div<{ $duration: number; $delay: number }>`
  position: absolute;
  width: ${HEX_WIDTH / 2}px;
  height: ${HEX_HEIGHT * 0.3}px;
  pointer-events: none;
  opacity: 0.9;
  animation: ${float} ${(props) => props.$duration}s linear infinite;
  animation-delay: ${(props) => props.$delay}s;
`

export const CloudCircle = styled.div<{
  $top: number
  $left: number
  $size: number
}>`
  position: absolute;
  top: ${(props) => props.$top}px;
  left: ${(props) => props.$left}px;
  width: ${(props) => props.$size}px;
  height: ${(props) => props.$size}px;
  background-color: #ffffff;
  border-radius: 50%;
  opacity: 1;
`
