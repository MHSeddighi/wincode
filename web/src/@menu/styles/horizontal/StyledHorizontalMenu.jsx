
import styled from '@emotion/styled'


import { menuClasses } from '../../utils/menuClasses'

const StyledHorizontalMenu = styled.nav`
  &.${menuClasses.root} {
    ${({ rootStyles }) => rootStyles}
  }
`

export default StyledHorizontalMenu
