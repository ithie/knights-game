import { FC } from 'react'
import ITilePosition from '../../ITilePosition'
import {
  CastleWrapper,
  CastleBody,
  Gate,
  LeftTower,
  RightTower,
} from './sc/Elements'

const CastleTile: FC<ITilePosition> = ({ top, left }) => {
  return (
    <CastleWrapper style={{ top, left }}>
      <LeftTower />
      <RightTower />
      <CastleBody>
        <Gate />
      </CastleBody>
    </CastleWrapper>
  )
}

export default CastleTile
