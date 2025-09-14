import Ocean from './Ocean'
import type { StoryDefault } from '@ladle/react'
import styled from 'styled-components'
import { HEX_WIDTH, HEX_HEIGHT } from '../../../../shared/src/config'

const StoryWrapper = styled.div`
  background-color: #004d66;
  position: relative;
  overflow: hidden;
  display: flex;
`

const ElementWrapper = styled.div`
  outline: 1px solid black;
  padding: 2px;
  margin: 2px;
  position: relative;
  display: block;
  height: ${HEX_HEIGHT * 2}px;
  width: ${HEX_WIDTH}px;
`

export default {
  title: 'Components/Ocean',
} satisfies StoryDefault

export const Default = () => (
  <StoryWrapper>
    <ElementWrapper>
      <Ocean top={50} left={0} />
    </ElementWrapper>
  </StoryWrapper>
)
