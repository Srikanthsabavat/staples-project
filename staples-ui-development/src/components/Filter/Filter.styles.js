import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

export const FilterWrapper = styled.div`
  display: inline-block;
  position: relative;
  width: ${(props) => (props.fillWidth ? '100%' : 'max-content')};
  ${(props) => (props.customCSS ? props.customCSS : '')};
`

export const FilterContainer = styled.div`
  background: ${(props) => (props.disabled ? tokens.color_gray_200 : tokens.color_white)};
  color: ${(props) => (props.disabled ? tokens.ink_gray : tokens.color_black)};
  border-radius: 4px;
  border: 1px solid ${(props) =>
    props.errorMsg
      ? tokens.color_red_600
      : (props.isOpen ? tokens.color_blue_500 : tokens.ink_gray)};
  padding: ${(props) => (props.size === 'md' ? '7px 16px' : '8px 12px')};
  margin-right: 10px;
  font-size: ${(props) => (props.size === 'md' ? '16px' : '14px')};
  position: relative;
  width: ${(props) => (props.fillWidth ? '100%' : 'max-content')};
  outline: none !important;
  cursor: ${(props) => (props.disabled ? 'none' : 'pointer')};
  height: ${(props) => (props.size === 'sm' ? '38px' : '40px')};
  &:focus {
    border: 1px solid ${tokens.color_blue_500};
  }
`

export const Label = styled.label`
  font-family : ${typography.type.motiva_light}
  font-size: 14px;
  line-height: 14px;
  font-weight: 300;
  position: absolute;
  top: -8px;
  z-index: 99;
  padding: 1px 6px 1px 4px;
  left: 5px;
  text-transform: inherit;
  margin: 0;
  &::after {
    position: absolute;
    content: '';
    width: 100%;
    height: 2px;
    transform: translate(-50%, -50%);
    left: 50%;
    top: 50%;
    background: ${tokens.color_white};
    z-index: -1;
  }
`
export const TitleWrapper = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
`

export const IconWrapper = styled.span`
  padding-left: 10px;
  margin-left: auto;
`

export const IconWrapper2 = styled.span`
  padding-right: 10px;
`

export const FilterToggle = styled.div`
  position: absolute;
  z-index: 9995;
  ${(props) => (props.filterAlign === 'right' ? 'right: 0' : 'left: 0')};
  bottom: ${(props) => (props.filterPosition === 'top' ? '100%' : 'initial')};
`

export const FilterContent = styled.div`
  background: ${tokens.color_white};
  box-shadow: 0 0 6px rgba(155, 155, 155, 0.7);
  border-radius: 4px;
  max-height: 488px;
  overflow-y: auto;
  padding: 16px 20px 16px 12px;
  min-width: ${(props) =>
    props.dropdownWidth === 'trigger' && props.menuWidth
      ? `${Math.max(252, props.menuWidth)}px`
      : '252px'};
  width: max-content;
  margin: 8px 0;
  & div:focus {
    background: ${tokens.color_blue_100};
  }
`

export const FilterSpace = styled.div`
  padding: 3px;
`

export const Required = styled.span`
  color: ${tokens.color_red_600};
  position: absolute;
  top: 0;
  transform: translateX(-1px);
  font-size: 14px;
  line-height: 14px;
  pointer-events: none;
`