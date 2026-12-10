import styled, { css } from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens, getLabelBGColors } from '../../styles/tokens'

export const TextAreaWrapper = styled.div`
  display: inline-block;
  flex-flow: column nowrap;
  align-items: flex-start;
  position: relative;
  max-width: 100%;
  ${(props) => (props.customCSS ? props.customCSS : '')}
`
export const CountTextBox = styled.div`
  font-family: ${typography.type.motiva};
  font-style: normal;
  font-weight: 300;
  font-size: 12px;
  line-height: 12px;
  text-align: right;
  color: ${tokens.color_text_primary};
`

export const ButtonWrapper = styled.div`
  position: absolute;
  right: ${(props) => props.rightPadding};
  top: 3px;
`

export const Button = styled.button`
  border: 0;
  background: transparent;
  cursor: pointer;
  padding: 1px 8px;
`
export const TextAreaComp = styled.textarea`
  height: 68px;
  margin: 0 0 3px;
  background: ${(props) => (props.disabled ? tokens.color_gray_100 : tokens.background_primary)};
  border: 1px solid ${tokens.color_gray_300};
  max-width: 100%;
  width: 100%;
  color: ${(props) => (props.disabled ? tokens.color_gray_300 : tokens.color_text_primary)};
  font-size: 16px;
  font-weight: 300;
  letter-spacing: 0;
  line-height: 24px;
  border-radius: 4px;
  padding-right: 40px;
  display: flex;
  ${(props) =>
    props.height &&
    `
   min-height: ${props.height}px;
  `};
  resize: none;

  &label && ${(props) => props.disabled} {
    background: linear-gradient(
      to bottom,
      transparent 0%,
      transparent 58%,
      ${tokens.color_gray_100} 58%,
      ${tokens.color_gray_100} 100%
    );
  }

  &::placeholder {
    color: ${tokens.color_gray_300};
  }
  ${(props) =>
    !props.disabled &&
    css`
      &:hover {
        border: 1px solid ${tokens.brand_staples_blue};
      }

      &:active,
      &:focus {
        border: 2px solid ${tokens.brand_staples_blue};
        outline: none;
      }
    `}
  ${(props) =>
    props.error &&
    css`
      background: ${tokens.background_primary};
      border: 1px solid ${tokens.color_border_danger};
    `}
`
export const TextAreaLabel = styled.label`
  font-family: ${typography.type.motiva_light};
  font-size: 14px;
  line-height: 14px;
  font-weight: 300;
  position: absolute;
  top: -12px;
  z-index: 99;
  padding: 2px 4px;
  left: 5px;
  text-transform: inherit;
  margin: 0;
  background: transparent;
  color: ${(props) => (props.disabled ? tokens.color_gray_300 : tokens.color_text_primary)};
  &::after {
    position: absolute;
    content: '';
    width: 100%;
    height: 3px;
    transform: translate(-50%, -50%);
    left: 50%;
    top: 72%;
    background: ${(props) => getLabelBGColors(props.disabled, props.labelBGColor)};
    z-index: -1;
  }
  span {
    color: ${tokens.color_text_danger};
    width: 9px;
    height: 8px;
    font-size: 20px;
    letter-spacing: 0;
    line-height: 14px;
    position: absolute;
    background: none;
    right: -5px;
    top: 2px;
  }
`
