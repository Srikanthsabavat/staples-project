/* eslint-disable no-confusing-arrow */
import styled from 'styled-components'
import { colors, textColorByBackground as clrTextColorByBackground } from '../../styles/colors'
import { tokens, textColorByBackground } from '../../styles/tokens'

export const CardWrapper = styled.div`
  ${(props) =>
    (props.isBorder || props.isActive) && {
      border: `1px solid ${props.isActive ? tokens.brand_premium : tokens.color_border_primary}`,
    }}
  ${(props) =>
    props.isHover && '&:hover { box-shadow: 0px 0px 6px rgba(155, 155, 155, 0.7) }'}
  padding: ${(props) =>
    props.padding === 'lg' ? '24px' : props.padding === 'md' ? '16px' : '8px'};
  border-radius: ${(props) => (props.borderRadius === 'lg' ? '16px' : '8px')};
  cursor: ${props => props.isClickable ? 'pointer' : 'auto'};
  width: 100%;
  background-color: ${props => tokens[props.backgroundColor] || colors[props.backgroundColor] };
  color: ${props => textColorByBackground[props.backgroundColor] || clrTextColorByBackground[props.backgroundColor]};
  margin: ${props => props.margin}px;
  ${props => props.customCSS ? props.customCSS : ''};
`
