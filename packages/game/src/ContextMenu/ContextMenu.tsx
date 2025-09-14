import { FC, useState } from 'react'
import { useSelectedUnit } from '../Context/SelectedUnitContext'
import { useUnits } from '../Context/UnitsContext'
import { Unit } from '../IUnit'
import { options } from './utils/config'
import calculatePosition from './utils/calculatePosition'
import { BackgroundWrapper, ContextMenuWrapper, MenuItem } from './sc/Elements'

const ContextMenu: FC<{ offsetX: number; offsetY: number }> = ({
  offsetX,
  offsetY,
}) => {
  const [state, setState] = useState<Unit | null>(null)
  const { units } = useUnits()
  const { selectedUnitId, setSelectedUnitId } = useSelectedUnit()

  const selectedUnit = units.find((unit) => unit.id === selectedUnitId)
  const isOpen = !!selectedUnit

  if (isOpen && state?.id !== selectedUnit.id) {
    setState(selectedUnit)
  }

  const { top, left } = calculatePosition(
    selectedUnit?.position[0] || state?.position[0] || 0,
    selectedUnit?.position[1] || state?.position[1] || 0,
    offsetX,
    offsetY,
  )

  return (
    <>
      <BackgroundWrapper
        $isMenuOpen={isOpen}
        onClick={() => setSelectedUnitId(null)}
      />
      <div style={{ top, left, position: 'absolute' }}>
        <ContextMenuWrapper $isMenuOpen={isOpen}>
          {options.map((option, index) => (
            <MenuItem key={index} $index={index} $isMenuOpen={isOpen}>
              {option}
            </MenuItem>
          ))}
        </ContextMenuWrapper>
      </div>
    </>
  )
}

export default ContextMenu
