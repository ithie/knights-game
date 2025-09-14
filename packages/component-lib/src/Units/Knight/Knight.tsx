import { FC } from 'react'
import { HEX_WIDTH, HEX_HEIGHT } from '../../../../shared/src/config'
import { useSelectedUnit } from '../../../../game/src/Context/SelectedUnitContext'
import ITilePosition from '../../ITilePosition'
import {
  Hand,
  HitBox,
  LeftArm,
  LeftLeg,
  RightArm,
  RightLeg,
  TheArmor,
  TheFace,
  TheHelmet,
  TheKnight,
  TheVisier,
} from './sc/Elements'

interface KnightProps extends ITilePosition {
  id: string
}

const Knight: FC<KnightProps> = ({ top, left, id }) => {
  const { selectedUnitId, setSelectedUnitId } = useSelectedUnit()
  const isSelected = selectedUnitId === id

  const adjustedTop = top + (HEX_HEIGHT - 36) / 2 - 5
  const adjustedLeft = left + (HEX_WIDTH - 30) / 2

  const handleKnightClick = () => {
    setSelectedUnitId(isSelected ? null : id)
  }

  return (
    <TheKnight
      $facingRight={isSelected}
      $top={adjustedTop}
      $left={adjustedLeft}
    >
      <TheHelmet />
      <TheFace />
      <TheVisier />
      <TheArmor />
      <LeftArm $isSelected={isSelected} $breathing={!isSelected}>
        <Hand $isSelected={isSelected} />
      </LeftArm>
      <RightArm $breathing={!isSelected}>
        <Hand />
      </RightArm>
      <LeftLeg />
      <RightLeg />
      <HitBox onClick={handleKnightClick} />
    </TheKnight>
  )
}

Knight.displayName = 'Knight'

export default Knight
