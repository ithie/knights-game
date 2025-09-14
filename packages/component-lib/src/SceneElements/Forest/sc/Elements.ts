import styled from 'styled-components'
import { HEX_HEIGHT } from '../../../../../shared/src/config'

export const ForestWrapper = styled.div`
  position: absolute;
  width: ${HEX_HEIGHT}px;
  height: ${HEX_HEIGHT * 0.5}px;
  left: 0;
  pointer-events: none;
`
