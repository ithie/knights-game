import styled from 'styled-components'
import getSway from '../utils/getSway'
import getLeftSway from '../utils/getLeftSway'

interface TreeWrapperProps {
  $top: number
  $left: number
}

export const TreeWrapper = styled.div<TreeWrapperProps>`
  position: absolute;
  width: 26px;
  height: 39px;
  top: ${(props) => props.$top}px;
  left: ${(props) => props.$left}px;
  transform-origin: bottom center;
`

export const LeavesContainer = styled.div<{
  $delay: number
  $swayStrength: number
}>`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  transform-origin: bottom center;
  animation: ${(props) => getSway(props.$swayStrength)} 4s ease-in-out infinite
    alternate;
  animation-delay: ${(props) => props.$delay}s;
`

export const Trunk = styled.div`
  position: absolute;
  width: 4px;
  height: 7px;
  background-color: #8b4513;
  bottom: 0px;
  left: 50%;
  transform: translateX(-50%);
  box-shadow: -1px 0 0 #000, 1px 0 0 #000, 0 1px 0 #000;
`

export const LeafSegment = styled.div<{ $level: number; $delay: number }>`
  position: absolute;
  height: 0;
  background-color: transparent;
  z-index: ${(props) => 3 - props.$level};
  left: calc(50% - (var(--segment-width) / 2));
  transform-origin: 50% 100%;
  animation: ${(props) => getLeftSway(props.$level)} 2s ease-in-out infinite
    alternate;
  animation-delay: ${(props) => props.$delay}s;

  --segment-width: ${(props) => 10 + props.$level * 5}px;

  border-left: calc(var(--segment-width) / 2) solid transparent;
  border-right: calc(var(--segment-width) / 2) solid transparent;
  border-bottom: ${(props) => 8 + props.$level * 1.5}px solid #228b22;

  box-shadow: 0 2px 0 #000;

  ${(props) => props.$level === 0 && `bottom: 26px;`}
  ${(props) => props.$level === 1 && `bottom: 17px;`}
  ${(props) => props.$level === 2 && `bottom: 7px;`}
`
