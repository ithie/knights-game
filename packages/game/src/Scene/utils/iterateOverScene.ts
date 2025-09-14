import { ReactElement } from 'react'

export default (
  scene: string[][],
  cb: (tileValue: string, rowIndex: number, colIndex: number) => ReactElement,
) =>
  scene
    .map((row, rowIndex) =>
      row.map((tileValue, colIndex) => cb(tileValue, rowIndex, colIndex)),
    )
    .flat()
