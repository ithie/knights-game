import Tile from './Tile'
import { useUnits } from '../Context/UnitsContext'
import ContextMenu from '../ContextMenu/ContextMenu'
import { Unit } from '../IUnit'
import iterateOverScene from './utils/iterateOverScene'

const RenderScene = ({
  offsetX,
  offsetY,
  sceneMap,
}: {
  offsetX: number
  offsetY: number
  sceneMap: string[][]
}) => {
  const { units } = useUnits()

  return (
    <>
      {iterateOverScene(sceneMap, (tileValue, rowIndex, colIndex) => {
        const { id = `${rowIndex}-${colIndex}`, type = tileValue } =
          units.find(
            (unit) =>
              unit.position[0] === rowIndex && unit.position[1] === colIndex,
          ) || ({} as Unit)

        return (
          <Tile
            key={`${rowIndex}-${colIndex}`}
            type={type}
            id={id}
            rowIndex={rowIndex}
            colIndex={colIndex}
            offsetX={offsetX}
            offsetY={offsetY}
          />
        )
      })}
      <ContextMenu offsetX={offsetX} offsetY={offsetY} />
    </>
  )
}

export default RenderScene
