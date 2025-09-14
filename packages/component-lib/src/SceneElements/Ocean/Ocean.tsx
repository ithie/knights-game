import { FC, useState, useEffect, useRef } from 'react'
import styled, { keyframes } from 'styled-components'
import { HEX_WIDTH, HEX_HEIGHT } from '../../../../shared/src/config'
import ITilePosition from '../../ITilePosition'

const animationLength = 4

const waveAnimation = keyframes`
  0% {
    transform: scaleX(0.1);
    opacity: 0;
  }
  20% {
    opacity: 0.8;
  }
  50% {
    transform: scaleX(1.0);
    translate: 0 4px;
    opacity: 0.8;
  }
  100% {
    transform: scaleX(0.9);
    translate: 0 6px;
    opacity: 0;
  }
`

const OceanWrapper = styled.div`
  position: absolute;
  width: ${HEX_WIDTH}px;
  height: ${HEX_HEIGHT}px;
`

const Wave = styled.div<{ $size: number }>`
  position: absolute;
  width: ${(props) => props.$size}px;
  height: 2px;
  background-color: #ffffff;
  border-radius: 0;
  animation: ${waveAnimation} 4s linear;
  animation-delay: 1s;
  will-change: transform, opacity;
`

const getNewWave = () => ({
  id: crypto.randomUUID(),
  top: (Math.random() * HEX_HEIGHT) / 2,
  left: Math.random() * HEX_WIDTH - 10,
  size: Math.random() * 10 + 5,
})

const OceanTile: FC<ITilePosition> = ({ top, left }) => {
  const maxWaves = Math.random() * 10 > 5 ? 2 : 1

  const [waves, setWaves] = useState(
    new Array(maxWaves).fill('').map(() => getNewWave()),
  )

  useEffect(() => {
    const timers: number[] = []

    for (let i = 0; i < maxWaves; i++) {
      const createTimer = () => {
        const timerId = window.setTimeout(() => {
          setWaves((prevWaves) => {
            const newWaves = [...prevWaves]
            newWaves[i] = getNewWave()
            return newWaves
          })

          clearTimeout(timerId)
          createTimer()
        }, animationLength * 1000)
        timers.push(timerId)
      }

      timers.push(window.setTimeout(createTimer, animationLength * 1000))
    }

    return () => {
      timers.forEach(clearTimeout)
    }
  }, [])

  return (
    <OceanWrapper style={{ top, left }}>
      {waves.map((wave) => (
        <Wave
          key={wave.id}
          $size={wave.size}
          style={{
            top: `${wave.top}px`,
            left: `${wave.left}px`,
          }}
        />
      ))}
    </OceanWrapper>
  )
}

export default OceanTile
