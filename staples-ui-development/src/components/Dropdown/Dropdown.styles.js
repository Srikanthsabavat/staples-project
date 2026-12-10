import styled from 'styled-components'
import { colors } from '../../styles/colors'
import { typography } from '../../styles/fonts'
import { tokens, getLabelBGColors } from '../../styles/tokens'
import { BREAKPOINTS } from '../../utility/helpers'

export const StyledDropdownContainer = styled.div`
  position: relative;
  display: inline-block;
  width: max-content;
  ${(props) =>
    props.dropDownType === 'delivery' &&
    `
   @media all and (max-width: ${BREAKPOINTS.xs}px) {
    width:auto;
  }`}
  ${(props) => (props.customCSS ? props.customCSS : '')};
`

const borderColor = (props, hover) => {
  if (props.withoutContainer) {
    return 0
  }
  if (props.errorMsg) {
    return `1px solid ${tokens.color_red_600}`
  }
  if (!props.disabled && hover) {
    return `2px solid ${tokens.ink_blue}`
  }
  return `1px solid ${tokens.color_gray_400}`
}

export const StyledDropdownButton = styled.div`
  font-family: ${(props) =>
    props.labelFontfamily === 'motiva' ? typography.type.motiva : typography.type.motiva_light};
  position: relative;
  display: inline-flex;
  justify-content: right;
  width: 100%;
  & > div {
    width: 100%;
  & > span {
    display: inline-flex;
    padding-right: 5px;
    font-size:  ${(props) => (props.labelFontsize ? props.labelFontsize : '14px')};
  }
  & div[role='button'],
  & div[data-dropdown-control='true'] {
    cursor: ${(props) => (!props.disabled ? 'pointer' : 'default')};
    height: ${(props) => (props.size === 'sm' ? '38px' : props.height)};
    width: ${(props) => props.width};
    font-family: inherit;
    color: ${(props) => (!props.disabled ? tokens.color_black : tokens.color_gray_400)};
    border-radius: 3px;
    padding: ${(props) =>
      props.size === 'sm'
        ? '3px 4px 3px 8px'
        : props.dropDownType === 'typeAhead'
        ? '0 4px 0 0'
        : '12px 4px 12px 12px'};
    border: ${(props) => borderColor(props)};
    font-size: ${(props) => (props.labelFontsize ? props.labelFontsize : props.size === 'sm' ? '14px' : '16px')};
    background: ${(props) => (!props.disabled ? tokens.color_white : tokens.color_gray_100)};
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    &:hover,
    &:focus {
      border: ${(props) => borderColor(props, true)};
      outline: ${(props) => (props.withoutContainer ? `1px dashed ${tokens.color_black} ` : 'none')};
    }
    & span {
      padding-right: 6px;
    }
  }
  label {
    font-family: inherit;
    font-size:  ${(props) => (props.labelFontsize ? props.labelFontsize : '14px')};
    line-height: ${(props) => (props.multilineLabel === true ? '18px' : '14px')};
    font-weight: 300;
    background: ${(props) =>
      props.disabled
        ? tokens[props.labelBGColor] || colors[props.labelBGColor]
        : 'transparent'};
    position: ${(props) => (props.multilineLabel === true ? 'static' : 'absolute')};
    top: -12px;
    display: block;
    padding: 0 4px;
    left: ${(props) => (props.multilineLabel === true ? '0' : '5px')};
    margin: 0px;
    width: ${(props) => (props.multilineLabel === true ? props.width : 'max-content')};
    min-height: auto;
    max-width: 97%;
    overflow: ${(props) => (props.multilineLabel === true ? 'unset' : 'hidden')};
    text-overflow: ellipsis;
    text-transform: initial;
    white-space: ${(props) => (props.multilineLabel === true ? 'unset' : 'nowrap')};
    margin-bottom: ${(props) => (props.multilineLabel === true ? '0.5rem' : 0)};
    z-index: 0;
    &::after {
      content: '';
      position: absolute;
      left: 50%;
      top: 78%;
      width: 100%;
      height: 6px;
      background: ${(props) =>
      getLabelBGColors(props.disabled, props.labelBGColor)};
      z-index: -1;
      transform: translate(-50%, -50%);
    }
  }
`

export const TextWrapper = styled.div`
  flex: 1 1 auto;
  width: 1%;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
  &[data-dropdown-placeholder='true'] {
    color: ${tokens.color_gray_600};
  }
`

export const Input = styled.input`
  background: transparent;
  border: 0;
  padding: 12px 0 12px 12px;
  flex: 1 1 auto;
  width: 1%;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
  cursor: ${(props) => (props.dropDownType !== 'typeAhead' ? (!props.disabled ? 'pointer' : 'default') : 'text')};
  &:focus {
    outline: 0;
  }
  &:placeholder-shown {
    text-overflow: ellipsis;
  }
`

export const Required = styled.span`
  color: ${tokens.color_red_600};
  width: 9px;
  height: 20px;
  font-size: 20px;
  letter-spacing: 0;
  line-height: 14px;
  ${(props) => props.multilineLabel === 'true' && 'position: absolute'};
  background: none;
  right: -2px;
  top: 2px;
`
