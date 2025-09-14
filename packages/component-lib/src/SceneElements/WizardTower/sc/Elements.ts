import styled from 'styled-components'
import { HEX_WIDTH, HEX_HEIGHT } from '../../../../../shared/src/config'

export const TowerWrapper = styled.div`
  position: absolute;
  width: ${HEX_WIDTH}px;
  height: ${HEX_HEIGHT}px;
  background-color: transparent;
  pointer-events: none;
`

export const TowerBase = styled.div<{
  $randomWidth: number
  $randomHeight: number
  $randomRadius: number
  $randomHorizontalOffset: number
}>`
  position: absolute;
  width: ${(props) => props.$randomWidth}px;
  height: ${(props) => props.$randomHeight}px;
  background-color: #f0f0f0;
  top: -10px;
  left: calc(50% + ${(props) => props.$randomHorizontalOffset}px);
  transform: translateX(-50%);
  border-bottom-left-radius: ${(props) => props.$randomRadius}px;
  border-bottom-right-radius: ${(props) => props.$randomRadius}px;
  box-shadow: 0 0 0 1px #d3d3d3;
`

export const TowerSpire = styled.div`
  position: absolute;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-bottom: 20px solid #a9a9a9;
  top: -20px;
  left: 50%;
  transform: translateX(-50%);
`

export const Window = styled.div`
  position: absolute;
  width: 5px;
  height: 8px;
  background-color: #555;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 1px;
`
