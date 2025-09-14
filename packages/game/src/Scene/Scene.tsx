import HexGridOverlayTile from './HexGridOverlayTile'
import { SelectedUnitProvider } from '../Context/SelectedUnitContext'
import { UnitsProvider } from '../Context/UnitsContext'
import {
  HEX_WIDTH,
  HEX_HEIGHT,
  SCENE_WIDTH,
  SCENE_HEIGHT,
} from '../../../shared/src/config'
import iterateOverScene from './utils/iterateOverScene'
import { FullScreenHexGridOverlayWrapper, SceneWrapper } from './sc/Elements'
import RenderScene from './RenderScene'

const sceneMap = [
  ['E', 'O', 'O', 'O', 'O', 'O', 'O', 'O'],
  ['O', 'F', 'M', 'M', 'E', 'M', 'F', 'O'],
  ['O', 'E', 'M', 'E', 'F', 'F', 'F', 'O'],
  ['O', 'F', 'E', 'F', 'E', 'F', 'F', 'O'],
  ['O', 'T', 'E', 'M', 'E', 'T', 'F', 'O'],
  ['O', 'T', 'C', 'V', 'F', 'W', 'F', 'O'],
  ['O', 'T', 'F', 'E', 'O', 'F', 'F', 'O'],
  ['O', 'O', 'O', 'O', 'O', 'O', 'O', 'O'],
]

const Scene = () => {
  const sceneMapWidth = sceneMap[0].length * HEX_WIDTH
  const sceneMapHeight = sceneMap.length * HEX_HEIGHT
  const offsetX = (SCENE_WIDTH - sceneMapWidth) / 2
  const offsetY = (SCENE_HEIGHT - sceneMapHeight) / 2

  return (
    <UnitsProvider>
      <SelectedUnitProvider>
        <SceneWrapper>
          <FullScreenHexGridOverlayWrapper
            style={{ top: offsetY, left: offsetX }}
          >
            {iterateOverScene(sceneMap, (tileValue, rowIndex, colIndex) => {
              const top = rowIndex * (HEX_HEIGHT * 0.75)
              let left =
                colIndex * HEX_WIDTH + (rowIndex % 2 !== 0 ? HEX_WIDTH / 2 : 0)

              return (
                <HexGridOverlayTile
                  key={`${rowIndex}-${colIndex}`}
                  $top={top}
                  $left={left}
                  $isEmpty={tileValue === 'E'}
                  $isOcean={tileValue === 'O'}
                />
              )
            })}
          </FullScreenHexGridOverlayWrapper>
          <RenderScene
            offsetX={offsetX}
            offsetY={offsetY}
            sceneMap={sceneMap}
          />
        </SceneWrapper>
      </SelectedUnitProvider>
    </UnitsProvider>
  )
}

export default Scene
