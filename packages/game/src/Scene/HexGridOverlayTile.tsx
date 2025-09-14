import { FC } from 'react'
import styled from 'styled-components'
import { HEX_WIDTH, HEX_HEIGHT } from '../../../shared/src/config'

interface HexGridOverlayTileProps {
  $top: number
  $left: number
  $isEmpty: boolean
  $isOcean: boolean
}

const HexGridOverlayTileWrapper = styled.div<HexGridOverlayTileProps>`
  position: absolute;
  width: ${HEX_WIDTH}px;
  height: ${HEX_HEIGHT}px;
  top: ${(props) => props.$top}px;
  left: ${(props) => props.$left}px;
  pointer-events: none;
  background-color: transparent;

  &::before {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
    transform: scale(1.1);
  }

  &::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    background-color: ${(props) =>
      props.$isEmpty ? '#3f683f ' : props.$isOcean ? '#004d66' : '#395e39'};
    clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  }
`

const HexGridOverlayTile: FC<HexGridOverlayTileProps> = ({
  $top,
  $left,
  $isEmpty,
  $isOcean,
}) => {
  return (
    <HexGridOverlayTileWrapper
      $top={$top}
      $left={$left}
      $isEmpty={$isEmpty}
      $isOcean={$isOcean}
    />
  )
}

export default HexGridOverlayTile
