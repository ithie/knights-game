import styled from 'styled-components'
import { HEX_WIDTH, HEX_HEIGHT } from '../../../../../shared/src/config'

export const CastleWrapper = styled.div`
  position: absolute;
  width: ${HEX_WIDTH}px;
  height: ${HEX_HEIGHT}px;
  background-color: transparent;
  pointer-events: none;
`

export const CastleBody = styled.div`
  position: absolute;
  width: 20px;
  height: 25px;
  background-color: #555;
  top: 5px;
  left: 50%;
  transform: translateX(-50%);
  box-shadow: inset 0 0 0 1px #777, 0 2px 0 0 #444;

  &::after {
    content: '';
    position: absolute;
    width: 2px;
    height: 2px;
    background-color: #555;
    top: -2px;
    left: 2px;
    box-shadow: 4px 0 0 0 #555, 8px 0 0 0 #555, 12px 0 0 0 #555, 16px 0 0 0 #555;
  }
`

export const Tower = styled.div`
  position: absolute;
  width: 12px;
  height: 30px;
  background-color: #555;
  top: 0px;
  box-shadow: inset 0 0 0 1px #777, 0 2px 0 0 #444;

  &::before {
    content: '';
    position: absolute;
    width: 2px;
    height: 2px;
    background-color: #555;
    top: -2px;
    box-shadow: 4px 0 0 0 #555, 8px 0 0 0 #555;
  }
`

export const LeftTower = styled(Tower)`
  left: calc(50% - 10px - 12px);
`

export const RightTower = styled(Tower)`
  right: calc(50% - 10px - 12px);
`

export const Gate = styled.div`
  position: absolute;
  width: 15px;
  height: 15px;
  background-color: #654321;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  border-top-left-radius: 50%;
  border-top-right-radius: 50%;
`
