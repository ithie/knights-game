import WizardTower from './WizardTower'
import type { StoryDefault } from '@ladle/react'
import styled from 'styled-components'
import { HEX_WIDTH, HEX_HEIGHT } from '../../../../shared/src/config'

const StoryWrapper = styled.div`
  background-color: #3f683f;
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
  title: 'Components/WizardTower',
} satisfies StoryDefault

export const Default = () => (
  <StoryWrapper>
    <ElementWrapper>
      <WizardTower top={50} left={0} />
    </ElementWrapper>
  </StoryWrapper>
)

export const Multiple = () => (
  <>
    <StoryWrapper>
      {['1', '2', '3', '4', '5', '6'].map((key, index) => (
        <ElementWrapper key={`${key}-${index}`}>
          <WizardTower top={HEX_HEIGHT} left={0} />
        </ElementWrapper>
      ))}
    </StoryWrapper>
    <StoryWrapper>
      {['1', '2', '3', '4', '5', '6'].map((key, index) => (
        <ElementWrapper key={`${key}-${index}`}>
          <WizardTower top={HEX_HEIGHT} left={0} />
        </ElementWrapper>
      ))}
    </StoryWrapper>
  </>
)
