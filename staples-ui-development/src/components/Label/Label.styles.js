import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

export const StyledLabel = styled.div`
  background-color: ${(props) => props.variant === 'danger' ? tokens.color_red_600 : props.variant === 'rewards' ? tokens.brand_easy_rewards_primary_blue : tokens.color_white};
  border: 1px solid
    ${(props) => (props.variant === 'info'
      ? tokens.color_black
      : props.variant === 'danger'
        ? tokens.color_red_600
        : tokens.color_white
    )};
  border-radius: ${(props) => props.variant === 'rewards' ? '8px' : '4px'};
  color: ${(props) =>
    props.variant === 'info'
      ? tokens.color_black
      : props.variant === 'danger'
        ? tokens.color_white
        : props.variant === 'rewards'
          ? tokens.color_white
          : tokens.color_red_600};
  cursor: default;
  display: inline-flex;
  font-family: ${typography.type.motiva_bold};
  font-size: 9px;
  font-style: normal;
  letter-spacing: .05em;
  line-height: 10px;
  margin: 0;
  padding: 2px 6px;
  text-align: center;
  ${props => props.customCSS ? props.customCSS : ''};
`
