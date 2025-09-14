import styled from 'styled-components'
import { HEX_WIDTH, HEX_HEIGHT } from '../../../../../shared/src/config'

export const VillageWrapper = styled.div`
  position: absolute;
  width: ${HEX_WIDTH}px;
  height: ${HEX_HEIGHT}px;
  background-color: transparent;
  pointer-events: none;
`

export const House = styled.div<{
  $top: number
  $left: number
  $width: number
  $height: number
}>`
  position: absolute;
  top: ${(props) => props.$top}px;
  left: ${(props) => props.$left}px;
`

export const HouseBody = styled.div<{ $width: number; $height: number }>`
  width: ${(props) => props.$width}px;
  height: ${(props) => props.$height}px;
  background-color: #8b4513;
  border: 1px solid #5d2e0f;
  position: relative;
`

export const HouseRoof = styled.div<{ $width: number }>`
  width: 0;
  height: 0;
  border-left: ${(props) => props.$width / 2}px solid transparent;
  border-right: ${(props) => props.$width / 2 + 1}px solid transparent;
  border-bottom: ${(props) => props.$width / 4.5 + 5}px solid #a52a2a;
  position: absolute;
  top: calc(-${(props) => props.$width / 4.5}px + -3px);
  left: 1px;
`

export const Door = styled.div<{ $width: number; $height: number }>`
  position: absolute;
  width: ${(props) => props.$width / 3 + 2}px;
  height: ${(props) => props.$height / 2.5 + 3}px;
  background-color: #5d2e0f;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  border-top-left-radius: 2px;
  border-top-right-radius: 2px;
`

export const Fountain = styled.div`
  position: absolute;
  width: 10px;
  height: 10px;
  background-color: transparent;
`

export const FountainBase = styled.div`
  position: absolute;
  width: 10px;
  height: 2px;
  background-color: #5d2e0f;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
`

export const FountainSupport = styled.div`
  position: absolute;
  width: 2px;
  height: 6px;
  background-color: #5d2e0f;
`

export const FountainBeam = styled.div`
  position: absolute;
  width: 7px;
  height: 2px;
  background-color: #a9a9a9;
  top: 6px;
  left: 50%;
  transform: translateX(-50%);
`
