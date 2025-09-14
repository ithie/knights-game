import { FC } from 'react'
import ITilePosition from '../../ITilePosition'
import { TowerWrapper, TowerBase, TowerSpire, Window } from './sc/Elements'

const WizardTower: FC<ITilePosition> = ({ top, left }) => {
  const randomWidth = 15 + Math.random() * 5
  const randomHeight = 40 + Math.random() * 5
  const randomRadius = 5 + Math.random() * 2
  const randomHorizontalOffset = Math.random() * 10 - 5

  return (
    <TowerWrapper style={{ top, left }}>
      <TowerBase
        $randomWidth={randomWidth}
        $randomHeight={randomHeight}
        $randomRadius={randomRadius}
        $randomHorizontalOffset={randomHorizontalOffset}
      >
        <TowerSpire />
        <Window />
      </TowerBase>
    </TowerWrapper>
  )
}

export default WizardTower
