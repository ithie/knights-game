import { HEX_HEIGHT, HEX_WIDTH } from '../../../../shared/src/config'

export default (
  rowIndex: number,
  colIndex: number,
  offsetX: number,
  offsetY: number,
) => {
  const centerX =
    colIndex * HEX_WIDTH +
    offsetX +
    (rowIndex % 2 !== 0 ? HEX_WIDTH / 2 : 0) +
    HEX_WIDTH / 2
  const centerY = rowIndex * HEX_HEIGHT * 0.75 + offsetY + HEX_HEIGHT / 2

  const menuWidth = 100
  const menuHeight = 100
  const top = centerY - menuHeight / 2 - 10
  const left = centerX - menuWidth / 2

  return { top, left }
}
