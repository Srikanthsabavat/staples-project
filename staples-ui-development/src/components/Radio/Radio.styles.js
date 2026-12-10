import styled from 'styled-components'
import { tokens } from '../../styles/tokens'

export const RadioGroupWrapper = styled.div`
  display: flex;
  margin: 2px;
  flex-direction: ${(props) => (props.orientation === 'vertical' ? 'column' : 'row')};
  ${(props) => (props.customCSS ? props.customCSS : '')};
`
export const Input = styled.input`
  display: block;
  width: 100%;
  max-width: 100%;
  border: 1px solid ${tokens.color_gray_100};
  padding: 8px 10px;
  margin: 3px 0;
  font-size: 16px;
  line-height: 1em;
  color: ${tokens.color_gray_600};
  background: ${tokens.color_white};
  transition: border-color 0.5s;
  box-shadow: none;
  border-radius: 3px;
`

export const CustomRadio = styled.div`
  width: auto;
  display: flex;
  padding: 6px 6px 6px 0px;
  ${(props) =>
    props.disabled && {
      pointerEvents: 'none',
    }};
  &:focus {
    outline: ${(props) => (props.disableOutline ? 'none' : undefined)};
  }

  &:focus-visible {
    outline: ${(props) => (props.disableOutline ? 'none' : `1px dashed ${tokens.color_black}`)};
  }
`
export const RadioContentWrapper = styled.div`
  width: 100%;
  display: flex;
  padding: ${(props) => (props.variant === 'gray' ? '8px' : '6px')};
  ${(props) =>
    props.variant === 'gray' &&
    `background-color: ${tokens.color_gray_100};
    border-radius: 12px;
    `}
`

export const RadioWrapper = styled.div`
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 28px;
  width: 16px;
  z-index: 1;
  min-width: 16px;
`

export const LabelWrapper = styled.div`
  margin-top: auto;
  margin-bottom: auto;
  font-size: ${(props) => (props.size === 'lg' ? '16px' : '14px')};
  font-weight: ${(props) => props.fontWeight};
  padding: 2px 0 0 10px;
  word-wrap: break-word;
  width: 100%;
  color: ${(props) => (props.disabled ? tokens.color_gray_400 : props.variant === 'dark' ? tokens.color_white : tokens.color_black)};
`
const radioColors = (props) => {
  let background = props.disabled ? tokens.color_gray_100 : tokens.color_white
  let border = props.disabled ? tokens.color_gray_400 : props.error ? tokens.color_red_600 : tokens.color_gray_600
  if (props.selected) {
    border = props.error ? tokens.color_red_600 : tokens.color_blue_500
    if (props.variant === 'dark') {
      background = border
      border = tokens.color_white
    }
  } else {
    if (props.variant === 'dark') {
      border = tokens.color_gray_600
    }
  }
  return `background-color: ${background}; border-color: ${border};`
}

export const RadioIcon = styled.div`
  height: 16px;
  width: 16px;
  border-style: solid;
  border-radius: 50%;
  border-width: ${(props) => (props.selected ? 4 : 1)}px;
  ${(props) => radioColors(props)}
`
