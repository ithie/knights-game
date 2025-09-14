import { FC } from 'react'
import styled from 'styled-components'
import Tree from '../Tree/Tree'
import { HEX_WIDTH, HEX_HEIGHT } from '../../../../shared/src/config'
import ITilePosition from '../../ITilePosition'

const SingleTreeWrapper = styled.div`
  position: absolute;
  width: ${HEX_WIDTH}px;
  height: ${HEX_HEIGHT * 0.5}px;
  left: 0;
  pointer-events: none;
`

const SingleTree: FC<ITilePosition> = ({ top, left }) => {
  const treeWidth = 26
  const treeHeight = 39
  const effectiveForestHeight = HEX_HEIGHT * 0.5

  const centeredLeft = HEX_WIDTH / 2 - treeWidth / 2
  const finalTop = effectiveForestHeight / 2 - treeHeight / 2 - 15

  const pixelVariationX = Math.random() * 10 - 5
  const pixelVariationY = Math.random() * 10 - 5

  const treeLeft = centeredLeft + pixelVariationX
  const treeTop = finalTop + pixelVariationY

  const delay = Math.random() * 3
  const swayStrength = Math.random() * 1 + 0.5

  const forestTopOffset = HEX_HEIGHT * 0.25

  return (
    <SingleTreeWrapper style={{ top: top + forestTopOffset, left }}>
      <Tree
        top={treeTop}
        left={treeLeft}
        delay={delay}
        swayStrength={swayStrength}
      />
    </SingleTreeWrapper>
  )
}

export default SingleTree
