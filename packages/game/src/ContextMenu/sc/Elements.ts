import styled, { css } from 'styled-components'
import { options } from '../utils/config'
import menuItemAnimation from '../utils/menuItemAnimation'

export const BackgroundWrapper = styled.div<{ $isMenuOpen: boolean }>`
  background-color: #ffffff;
  opacity: 0.5;
  top: 0;
  left: 0;
  position: absolute;
  display: ${(props) => (props.$isMenuOpen ? 'block' : 'none')};
  width: 100%;
  height: 100%;
  border: 3px solid black;
`

export const ContextMenuWrapper = styled.div<{ $isMenuOpen: boolean }>`
  position: absolute;
  width: 100px;
  height: 100px;
  top: 0;
  left: 0;
  pointer-events: none;
`

export const MenuItem = styled.div<{ $index: number; $isMenuOpen: boolean }>`
  position: absolute;
  width: 25px;
  height: 25px;
  border-radius: 50%;
  background-color: #f0f0f0;
  border: 2px solid #333;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 10px;
  cursor: pointer;
  top: 50%;
  left: 50%;
  opacity: ${(props) => (props.$isMenuOpen ? 1 : 0)};
  transition: transform 0.3s cubic-bezier(0.68, -0.55, 0.27, 1.55),
    opacity 0.3s ease;
  pointer-events: auto;

  ${(props) =>
    props.$isMenuOpen &&
    css`
      ${menuItemAnimation(props.$index)}
    `}

  transition-delay: ${(props) =>
    props.$isMenuOpen
      ? props.$index * 0.05
      : (options.length - 1 - props.$index) * 0.05}s;

  &:hover {
    background-color: #e0e0e0;
  }
`
