import { FC } from 'react'
import ITilePosition from '../../ITilePosition'
import Cloud from '../Cloud/Cloud'
import {
  MountainWrapper,
  LargeMountainContainer,
  SmallMountainContainer,
  LargeSnowCap,
  SmallSnowCap,
} from './sc/Elements'

const Mountain: FC<ITilePosition> = ({ top, left }) => {
  return (
    <MountainWrapper style={{ top, left }}>
      <LargeMountainContainer>
        <LargeSnowCap />
      </LargeMountainContainer>
      <SmallMountainContainer>
        <SmallSnowCap />
      </SmallMountainContainer>
      <Cloud top={-20 - Math.random() * 6} left={0} />
      <Cloud top={-10 - Math.random() * 10} left={0} />
    </MountainWrapper>
  )
}

export default Mountain
