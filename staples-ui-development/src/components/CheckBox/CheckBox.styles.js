import styled, { css } from 'styled-components'
import { tokens } from '../../styles/tokens'

export const CheckBoxWrpper = styled.div`
  display: flex;
  margin: 2px;
  flex-direction: row;
  align-items: center;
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

export const CustomCheckBox = styled.div`
  width: 100%;
  display: flex;
  margin: 2px;
  ${(props) =>
    props.disabled && {
      pointerEvents: 'none',
    }}
  ${(props) => (props.customCSS ? props.customCSS : '')};
`
export const IconWrapper = styled.div`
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
  font-weight: 400;
  padding: 2px 0 0 10px;
  word-wrap: break-word;
  width: 100%;
  color: ${(props) => (props.disabled ? tokens.color_gray_400 : props.variant === 'dark' ? tokens.color_white : tokens.color_black)};
  position: relative;
  
  ${(props) => props.customLabelCSS && css`${props.customLabelCSS}`};
  
  span {
    color: ${tokens.color_red_600};
    width: 9px;
    height: 8px;
    font-size: 20px;
    letter-spacing: 0;
    line-height: 14px;
    position: absolute;
    background: none;
    left: 1px;
    top: 5px;
  }
`
export const IconGroup = styled.div`
  display: inline-flex;
  position: relative;
  width: fit-content;
  > span {
    height: 16px;
    width: 16px;
    display: flex;
  }
`

export const SecondIcon = styled.span`
  position: absolute;
  top: 0;
  left: 0;
`

export const UnCheckedIcon = styled.span`
  height: 16px;
  width: 16px;
  background: ${(props) => (props.disabled ? tokens.color_gray_100 : tokens.color_white)};
  display: flex;
  border-radius: 4px;
`
