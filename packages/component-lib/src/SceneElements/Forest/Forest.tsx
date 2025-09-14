import { FC } from 'react'
import Tree from '../Tree/Tree'
import { HEX_WIDTH, HEX_HEIGHT } from '../../../../shared/src/config'
import ITilePosition from '../../ITilePosition'
import getAmountOfTrees from './utils/getAmountOfTrees'
import { ForestWrapper } from './sc/Elements'

interface ForestTreeData extends ITilePosition {
  delay: number
  swayStrength: number
  key: number
}

const Forest: FC<ITilePosition> = ({ top, left }) => {
  const numTrees = getAmountOfTrees()

  const treeData: ForestTreeData[] = []

  const treeWidth = 26
  const treeHeight = 39

  const effectiveForestHeight = HEX_HEIGHT * 0.5

  const horizontalPositions = Array.from({ length: numTrees }, (_, i) => {
    const positionStep = HEX_WIDTH / (numTrees + 1)
    return positionStep * (i + 1) - treeWidth / 2 + (Math.random() * 10 - 5)
  })

  const verticalPositions = Array.from({ length: numTrees }, (_, i) => {
    const yPositionBase = (i / numTrees) * effectiveForestHeight
    return yPositionBase + Math.random() * (effectiveForestHeight * 0.1)
  })

  horizontalPositions.sort(() => Math.random() - 0.5)
  verticalPositions.sort(() => Math.random() - 0.5)

  for (let i = 0; i < numTrees; i++) {
    const treeX = horizontalPositions[i]
    const treeY = verticalPositions[i]

    const treeTop = treeY - treeHeight
    const delay = Math.random() * 3
    const swayStrength = Math.random() * 1 + 0.5

    treeData.push({
      top: treeTop,
      left: treeX,
      delay,
      swayStrength,
      key: i,
    })
  }

  treeData.sort((a, b) => a.top - b.top)

  const trees = treeData.map((data) => (
    <Tree
      key={data.key}
      top={data.top}
      left={data.left}
      delay={data.delay}
      swayStrength={data.swayStrength}
    />
  ))

  const forestTopOffset = HEX_HEIGHT * 0.25

  return (
    <ForestWrapper style={{ top: top + forestTopOffset, left }}>
      {trees}
    </ForestWrapper>
  )
}

export default Forest
