import Scene from './Scene'
import type { StoryDefault } from '@ladle/react'
import styled from 'styled-components'

const PlaneField = styled.div`
  position: relative;
  height: 500px;
  width: 800px;
  background-color: #3f683f;
`

export default {
  title: 'game/Scene',
} satisfies StoryDefault

export const Primary = () => (
  <PlaneField>
    <Scene />
  </PlaneField>
)
