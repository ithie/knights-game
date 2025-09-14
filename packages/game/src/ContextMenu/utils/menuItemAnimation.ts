import { css } from 'styled-components'
import { HEX_WIDTH } from '../../../../shared/src/config'

export default (index: number) => css`
  transform: translate(-50%, -50%)
    translate(
      ${Math.cos((index * 45 - 90) * (Math.PI / 180)) * HEX_WIDTH * 0.75}px,
      ${Math.sin((index * 45 - 90) * (Math.PI / 180)) * HEX_WIDTH * 0.75}px
    );
`
