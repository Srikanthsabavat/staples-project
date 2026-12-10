import styled from 'styled-components'
import { colors } from '../../styles/colors'
import { tokens } from '../../styles/tokens'
import { brandColor } from './Icon.styles'

export const Circle = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${(props) => brandColor(props.color, props.theme)};
  border: ${(props) => props.border ? `2px solid ${tokens[props.iconColor] || colors[props.iconColor]}` : 'none'};
  border-radius: 50%;
  height: ${(props) => setCircleSize(props.size, props.name)}px;
  width: ${(props) => setCircleSize(props.size, props.name)}px;
  ${(props) => props.shadow ? 'box-shadow: 0 0 6px rgba(155, 155, 155, 0.7);' : ''};
  ${(props) => (props.customCSS ? props.customCSS : '')};

  &:focus {
    outline: 2px dashed ${tokens.color_border_focus};
  }
`

/** Constants **/

export const loyaltyIcons = [
  'technology',
  'print-services',
  'shipping-supplies',
  'paper-supplies',
  'office-supplies-tool',
  'chairs-furniture',
  'ink-toner',
  'food-breakroom',
  'cleaning-supplies-tool',
]

const CIRCLE_SIZE_FACTOR = 2
const LOYALTY_SIZE_FACTOR = 1.05

const setCircleSize = (size, name) => {
  return loyaltyIcons.includes(name) ? size * LOYALTY_SIZE_FACTOR : size * CIRCLE_SIZE_FACTOR
}
