import { FC } from 'react'
import styled from 'styled-components'
import { HEX_WIDTH, HEX_HEIGHT } from '../../../shared/src/config'
import tileComponents from '../../../component-lib/src'

interface TileProps {
  id: string
  type: string
  rowIndex: number
  colIndex: number
  offsetX: number
  offsetY: number
}

const TileWrapper = styled.div`
  position: absolute;
`

const Tile: FC<TileProps> = ({
  type,
  id,
  rowIndex,
  colIndex,
  offsetX,
  offsetY,
}) => {
  const Component = tileComponents[type]

  const top = rowIndex * (HEX_HEIGHT * 0.75) + offsetY
  let left = colIndex * HEX_WIDTH + offsetX
  if (rowIndex % 2 !== 0) {
    left += HEX_WIDTH / 2
  }

  return (
    <TileWrapper style={{ top, left }}>
      {Component && <Component top={0} left={0} id={id} />}
    </TileWrapper>
  )
}

export default Tile
