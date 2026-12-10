import styled from 'styled-components'
import { fadeIn } from '../../styles/animation'
import { colors } from '../../styles/colors'
import { tokens } from '../../styles/tokens'
import { BREAKPOINTS } from '../../utility/helpers'

const variantBorderColor = (variant) => {
  switch (variant) {
    case 'success':
      return tokens.color_border_success
    case 'warning':
      return tokens.color_border_warning
    case 'failure':
      return tokens.color_border_danger
    default:
      return tokens.color_border_info
  }
}

const variantBackgroundColor = (variant) => {
  switch (variant) {
    case 'success':
      return tokens.background_success
    case 'info':
      return tokens.color_blue_100
    case 'warning':
      return tokens.background_warning
    case 'failure':
      return tokens.background_danger
    default:
      return tokens.background_primary
  }
}

export const StyledWrapper = styled.div`
${(props) =>
    props.isAnimate && {
      transition: 'max-height 1s',
      overflow: 'hidden',
    }}
  animation: ${(props) => (props.isAnimate ? fadeIn : 'auto')} 1s 1s ease-out forwards;
`

export const StyledNotificationBubble = styled.div`
  line-height: 24px;
  color: ${(props) => (props.variant === 'failure' && props.noBorder ? tokens.color_text_danger : tokens[props.color] || colors[props.color])};
  border-radius: 4px;
  padding: ${(props) => (props.textSize === 'lg' ? '15px 12px 15px 12px' : '9px 12px 9px 12px')};
  display: inline-flex;
  position: relative;
  border: ${(props) => (props.noBorder ? '0' : `1px solid ${variantBorderColor(props.variant)}`)};
  border-left-width: 12px;
  align-items: baseline;
  background-color: ${(props) => (props.noBorder ? '' : variantBackgroundColor(props.variant))};
  width: ${(props) => (props.maxWidth ? '100%' : '')};
  @media all and (max-width: ${BREAKPOINTS.sm}px) {
    line-height: 20px;
    padding: ${(props) => (props.textSize === 'lg' ? '17px 12px 17px 12px' : '11px 12px 11px 12px')};
  }
  ${(props) => (props.customCSS ? props.customCSS : '')};
`
export const StyledBtn = styled.button`
  display: flex;
  align-items: center;
  height: 20px;
  background: transparent;
  border: 0;
  min-width: 40px;
  padding-left: 15px;
  margin-left: auto;
  cursor: pointer;
`
export const StyledIconWrapper = styled.div`
  display: block;
  min-width: 21px;
`
export const StyledContent = styled.div`
  padding-left: 12px;
  width: 100%;
  font-size: ${(props) => (props.textSize === 'md' ? '14px' : '16px')};
  @media all and (max-width: ${BREAKPOINTS.sm}px) {
   font-size : 14px;
  }
`
