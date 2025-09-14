import { FC, useState } from 'react'
import ITilePosition from '../../ITilePosition'
import { CloudCircle, CloudWrapper } from './sc/Elements'

const Cloud: FC<ITilePosition> = ({ top, left }) => {
  const circles = [
    {
      top: 3 + Math.random() * 3,
      left: 0,
      size: 6 + Math.random() * 2,
    },
    {
      top: 1 + Math.random() * 2,
      left: 2 + Math.random() * 3,
      size: 6 + Math.random() * 5,
    },
    {
      top: 2 + Math.random() * 3,
      left: 4,
      size: 5,
    },
  ]

  const [animationProps] = useState(() => {
    const duration = 10 + Math.random() * 10
    const delay = -Math.random() * duration
    return { duration, delay }
  })

  return (
    <CloudWrapper
      style={{ top, left }}
      $duration={animationProps.duration}
      $delay={animationProps.delay}
    >
      {circles.map((circle, index) => (
        <CloudCircle
          key={index}
          $top={circle.top}
          $left={circle.left}
          $size={circle.size}
        />
      ))}
    </CloudWrapper>
  )
}

export default Cloud
