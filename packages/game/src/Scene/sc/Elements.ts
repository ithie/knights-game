import styled from 'styled-components'
import { SCENE_WIDTH, SCENE_HEIGHT } from '../../../../shared/src/config'

export const SceneWrapper = styled.div`
  position: relative;
  width: ${SCENE_WIDTH}px;
  height: ${SCENE_HEIGHT}px;
  background-color: #3f683f;
  overflow: hidden;
`

export const FullScreenHexGridOverlayWrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-wrap: wrap;
  overflow: hidden;
  z-index: 0;
  pointer-events: none;
`
