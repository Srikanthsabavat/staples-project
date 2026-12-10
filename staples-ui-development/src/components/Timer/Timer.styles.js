import styled from 'styled-components'
import { tokens } from '../../styles/tokens'

export const StyledTimer = styled.svg`
  height: ${props => props.size}px;
  width: ${props => props.size}px;
  stroke: ${(props) => (props.theme.components ? props.theme.components?.timer?.color : tokens.color_black)};
  fill: transparent;
  ${props => props.customCSS}
`
