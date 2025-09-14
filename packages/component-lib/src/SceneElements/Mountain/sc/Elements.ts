import styled from 'styled-components'
import { HEX_WIDTH, HEX_HEIGHT } from '../../../../../shared/src/config'

export const MountainWrapper = styled.div`
  position: absolute;
  width: ${HEX_WIDTH}px;
  height: ${HEX_HEIGHT}px;
  pointer-events: none;
`
export const LargeMountainContainer = styled.div`
  position: absolute;
  bottom: ${HEX_HEIGHT * 0.4}px;
  left: calc(50% - 2px);
  transform: translateX(-50%);
  width: ${HEX_WIDTH * 0.9 - 2}px;
  height: ${HEX_HEIGHT * 0.9}px;
  background-color: #3f3f3f;
  clip-path: polygon(0% 100%, 50% 0%, 100% 100%);
  position: relative;
`

export const SmallMountainContainer = styled.div`
  position: absolute;
  bottom: ${HEX_HEIGHT}px;
  left: calc(50% + 8px);
  transform: translateX(-50%);
  width: ${HEX_WIDTH * 0.4 + 7}px;
  height: ${HEX_HEIGHT * 0.7}px;
  background-color: #5a5a5a;
  clip-path: polygon(0% 100%, 50% 0%, 100% 100%);
  position: relative;
`

export const LargeSnowCap = styled.div`
  position: absolute;
  bottom: 80%;
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  height: 20%;
  background-color: #ffffff;
  clip-path: polygon(0% 100%, 50% 0%, 100% 100%);
`

export const SmallSnowCap = styled.div`
  position: absolute;
  bottom: 80%;
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  height: 20%;
  background-color: #ffffff;
  clip-path: polygon(0% 100%, 50% 0%, 100% 100%);
`
