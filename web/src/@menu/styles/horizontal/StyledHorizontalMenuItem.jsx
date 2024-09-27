
import styled from '@emotion/styled'


import { menuClasses } from '../../utils/menuClasses'


import { menuButtonStyles } from '../../components/horizontal-menu/MenuButton'

const StyledHorizontalMenuItem = styled.li`
  position: relative;
  ${({ level }) => level === 0 && { borderRadius: '6px', overflow: 'hidden' }}
  ${({ menuItemStyles }) => menuItemStyles};
  ${({ rootStyles }) => rootStyles};

  > .${menuClasses.button} {
    ${({ level, disabled }) =>
      menuButtonStyles({
        level,
        disabled
      })};
    ${({ buttonStyles }) => buttonStyles};
  }
`

export default StyledHorizontalMenuItem
