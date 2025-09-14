import React, { useEffect } from 'react'
import type { StoryDefault } from '@ladle/react'
import Knight from '../Knight/Knight'
import {
  SelectedUnitProvider,
  useSelectedUnit,
} from '../../../../game/src/Context/SelectedUnitContext'

const SetSelected: React.FC<{
  initialSelectedId?: string
}> = ({ initialSelectedId }) => {
  const { setSelectedUnitId } = useSelectedUnit()

  useEffect(() => {
    setSelectedUnitId(initialSelectedId || null)
  }, [initialSelectedId, setSelectedUnitId])

  return <></>
}

export default {
  title: 'Components/Knight',
  decorators: [
    (Story: React.ComponentType) => (
      <SelectedUnitProvider>
        <Story />
      </SelectedUnitProvider>
    ),
  ],
} satisfies StoryDefault

export const Default = () => (
  <>
    <Knight top={0} left={0} id="knight-1" />
    <SetSelected />
  </>
)

export const Selected = () => (
  <>
    <Knight top={0} left={0} id="knight-1" />
    <SetSelected initialSelectedId="knight-1" />
  </>
)
