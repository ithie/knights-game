import { FC } from 'react'
import ITilePosition from '../../ITilePosition'
import { LeafSegment, LeavesContainer, TreeWrapper, Trunk } from './sc/Elements'

interface TreeProps extends ITilePosition {
  delay?: number
  swayStrength?: number
}

const Tree: FC<TreeProps> = ({
  top,
  left,
  delay = Math.random(),
  swayStrength = 0.4,
}) => {
  return (
    <TreeWrapper $top={top} $left={left}>
      <Trunk />
      <LeavesContainer $delay={delay} $swayStrength={swayStrength}>
        <LeafSegment $level={0} $delay={delay} />
        <LeafSegment $level={1} $delay={delay} />
        <LeafSegment $level={2} $delay={delay} />
      </LeavesContainer>
    </TreeWrapper>
  )
}

export default Tree
