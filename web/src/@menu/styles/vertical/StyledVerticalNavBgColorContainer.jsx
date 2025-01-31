import styled from '@emotion/styled'

const StyledVerticalNavBgColorContainer = styled.div`
  position: relative;
  block-size: 100%;
  z-index: 3;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
  border-bottom-right-radius: 22px;
  box-shadow: 0 0 3px -1px var(--mui-palette-text-secondary);
  border-top-right-radius: 22px;
  ${({ backgroundColor }) => backgroundColor && `background-color:${backgroundColor};`}
`

export default StyledVerticalNavBgColorContainer
