import { FC } from 'react'
import { HEX_WIDTH, HEX_HEIGHT } from '../../../../shared/src/config'
import ITilePosition from '../../ITilePosition'
import {
  Door,
  Fountain,
  FountainBase,
  FountainBeam,
  FountainSupport,
  House,
  HouseBody,
  HouseRoof,
  VillageWrapper,
} from './sc/Elements'

interface ItemData extends ITilePosition {
  width: number
  height: number
  key: string
  type: 'house' | 'fountain'
}

const VillageTile: FC<ITilePosition> = ({ top, left }) => {
  const itemsData: ItemData[] = []
  const numHouses = Math.floor(Math.random() * 4) + 2

  const centerX = HEX_WIDTH / 2
  const centerY = HEX_HEIGHT * 0.4

  const radiusX = HEX_WIDTH * 0.25
  const radiusY = HEX_HEIGHT * 0.15

  for (let i = 0; i < numHouses; i++) {
    const houseWidth = Math.floor(Math.random() * 4) + 6
    const houseHeight = Math.floor(Math.random() * 3) + 6

    const angle = Math.random() * 2 * Math.PI
    const randomX = centerX + radiusX * Math.cos(angle) - houseWidth / 2

    const randomY =
      centerY +
      radiusY * Math.sin(angle) -
      houseHeight / 2 +
      (Math.random() * (HEX_HEIGHT * 0.1) - HEX_HEIGHT * 0.05)

    itemsData.push({
      top: randomY,
      left: randomX,
      width: houseWidth,
      height: houseHeight,
      key: `house-${i}`,
      type: 'house',
    })
  }

  const fountainWidth = 10
  const fountainHeight = 10
  itemsData.push({
    top: centerY - fountainHeight / 2,
    left: centerX - fountainWidth / 2,
    width: fountainWidth,
    height: fountainHeight,
    key: 'fountain',
    type: 'fountain',
  })

  itemsData.sort((a, b) => a.top + a.height - (b.top + b.height))

  return (
    <VillageWrapper style={{ top, left }}>
      {itemsData.map((item) => {
        if (item.type === 'house') {
          return (
            <House
              key={item.key}
              $top={item.top}
              $left={item.left}
              $width={item.width}
              $height={item.height}
            >
              <HouseRoof $width={item.width} />
              <HouseBody $width={item.width} $height={item.height}>
                <Door $width={item.width} $height={item.height} />
              </HouseBody>
            </House>
          )
        } else if (item.type === 'fountain') {
          return (
            <Fountain key={item.key} style={{ top: item.top, left: item.left }}>
              <FountainBase />
              <FountainSupport style={{ left: 0, top: 2 }} />
              <FountainSupport style={{ right: 0, top: 2 }} />
              <FountainBeam style={{ top: 8 }} />
            </Fountain>
          )
        }
        return null
      })}
    </VillageWrapper>
  )
}

export default VillageTile
