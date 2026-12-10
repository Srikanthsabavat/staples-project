import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

const variantColor = (type) => {
  switch (type) {
    case 'sale':
    case 'ars':
      return tokens.color_white
    case 'price':
      return tokens.color_pink_700
    case 'stock':
      return tokens.color_orange_500
    case 'primary':
      return tokens.color_green_600
    case 'premium':
      return tokens.brand_premium
    case 'select':
      return tokens.brand_select
    case 'product':
      return tokens.color_red_600
    case 'contract':
      return tokens.brand_contract
    case 'new':
      return tokens.ink_blue
    default:
      return tokens.color_red_600
  }
}

const variantBorderColor = (type) => {
  switch (type) {
    case 'sale':
      return tokens.color_red_600
    case 'ars':
      return tokens.brand_ars_blue
    case 'price':
      return tokens.color_pink_700
    case 'stock':
      return tokens.color_orange_500
    case 'primary':
      return tokens.color_green_600
    case 'premium':
      return tokens.brand_premium
    case 'select':
      return tokens.brand_select
    case 'product':
      return tokens.color_red_600
    case 'contract':
      return tokens.brand_contract
    case 'new':
      return tokens.ink_blue
    default:
      return tokens.color_red_600
  }
}

export const StyledBadge = styled.div`
  display: inline-block;
  font-family: ${typography.type.motiva_medium};
  line-height: ${(props) => (props.size === 'sm' ? '12px' : '18px')};
  border-radius: 3px;
  font-size: ${(props) => (props.size === 'sm' ? '10px' : '12px')};
  padding: ${(props) => (props.size === 'sm' ? '4px 6px' : '4px 8px')};
  margin: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  background-color: ${(props) =>
    props.type === 'sale' ? tokens.color_red_600 : props.type === 'ars' ? tokens.brand_ars_blue : tokens.color_white};
  color: ${(props) => variantColor(props.type)};
  border: 1px solid ${(props) => variantBorderColor(props.type)};
  ${(props) => (props.customCSS ? props.customCSS : '')};
`
