import styled, { css } from 'styled-components'
import { breath, lowerArm, raiseArm, waving } from './animations'

export const TheKnight = styled.div<{
  $facingRight?: boolean
  $top: number
  $left: number
}>`
  position: absolute;
  width: 30px;
  height: 36px;
  top: ${(props) => props.$top}px;
  left: ${(props) => props.$left}px;
  background-color: transparent;
  transform-origin: top left;
  cursor: default;
`

export const TheHelmet = styled.div`
  position: absolute;
  width: 18px;
  height: 9px;
  background-color: #888;
  top: 0px;
  left: 6px;
`

export const TheFace = styled.div`
  position: absolute;
  width: 6px;
  height: 6px;
  background-color: #f7d294;
  top: 6px;
  left: 12px;
`

export const TheVisier = styled.div`
  position: absolute;
  width: 12px;
  height: 3px;
  background-color: #444;
  top: 9px;
  left: 9px;
`

export const TheArmor = styled.div`
  position: absolute;
  width: 24px;
  height: 12px;
  background-color: #555;
  top: 12px;
  left: 3px;
`

export const ArmBase = styled.div<{
  $isSelected?: boolean
  $breathing?: boolean
}>`
  position: absolute;
  width: 6px;
  height: 9px;
  background-color: #666;
  top: 12px;
  transform-origin: top left;
  ${(props) =>
    props.$breathing &&
    css`
      animation: ${breath} 5s ease-in-out infinite;
    `}
`

export const LeftArm = styled(ArmBase)`
  left: 0px;
  transform-origin: top center;
  ${(props) =>
    props.$isSelected
      ? css`
          animation: ${raiseArm} 0.5s forwards;
          animation-delay: 0s;
        `
      : css`
          animation: ${lowerArm} 0.5s forwards;
        `}
`

export const RightArm = styled(ArmBase)`
  left: 24px;
`

export const LegBase = styled.div`
  position: absolute;
  width: 9px;
  height: 9px;
  background-color: #333;
  top: 24px;
`

export const LeftLeg = styled(LegBase)`
  left: 6px;
`

export const RightLeg = styled(LegBase)`
  left: 18px;
`

export const Hand = styled.div<{ $isSelected?: boolean }>`
  position: absolute;
  width: 6px;
  height: 6px;
  background-color: #b8b8b8;
  top: 6px;
  left: 0px;

  ${(props) =>
    props.$isSelected &&
    css`
      animation: ${waving} 0.8s ease-in-out infinite alternate;
      animation-delay: 0.5s;
    `}
`

export const HitBox = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  cursor: pointer;
  pointer-events: all;
`
