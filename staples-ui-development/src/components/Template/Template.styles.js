import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens, textColorByBackground } from '../../styles/tokens'

export const StyledTemplate = styled.div`
  background-color: ${props => props.active ? tokens.color_black : tokens.color_green_200};
  color: ${props => props.active ? textColorByBackground.color_black : textColorByBackground.color_green_200};
  font-family: ${typography.type.motiva};
  padding: 40px;
  ${props => props.customCSS}
`