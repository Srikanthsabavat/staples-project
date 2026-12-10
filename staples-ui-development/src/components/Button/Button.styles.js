import styled from 'styled-components'
import { colors } from '../../styles/colors'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

export const StyledButton = styled.button`
  font-family: ${(props) => (props.variant === 'text' ? typography.type.motiva : typography.type.motiva_medium)};
  display: inline-flex;
  width: ${(props) => props.width};
  height: auto;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  align-items: center;
  justify-content: center;
  border: 0;
  transition: all 0.1s ease-in;
  margin: 10px 10px 10px;
  border-radius: ${(props) => (props.size === 'md' ? '22px' : '20px')};
  ${({ iconOnly, size, variant, qtyBtn }) =>
    iconOnly
      ? {
          padding: `${size === 'md' ? '10px' : size === 'sm' ? '8px' : '4px'};`,
        }
      : variant === 'text'
        ? {
            padding: `${size === 'md' ? '10px 16px' : size === 'sm' ? '8px 16px' : '4px 16px'};`,
          }
        : qtyBtn
          ? {
              padding: `${size === 'md' ? '10px 20px' : size === 'sm' ? '8px 16px' : '4px 12px'};`,
            }
          : variant === 'secondary' || variant === 'outlined' || variant === 'activate'
            ? {
                padding: `${size === 'md' ? '9px 27px' : size === 'sm' ? '7px 19px' : '4px 16px'};`,
              }
            : {
                padding: `${size === 'md' ? '10px 28px' : size === 'sm' ? '8px 20px' : '4px 16px'};`,
              }};
  background-color: ${(props) =>
    props.selected
      ? tokens.background_success
      : props.theme.components
      ? props.theme.components?.button?.background?.[props.variant]
      : 'primary'};
  border: ${(props) =>
    props.variant === 'secondary-alt'
      ? `1px solid ${tokens.color_border_inverse}`
      : props.variant === 'outlined'
      ? `1px solid ${tokens.color_gray_500}`
      : props.variant === 'activate'
      ? `1px solid ${tokens.brand_easy_rewards}`
      : 'none'};
  ${(props) => (props.variant === 'secondary' ? `border: 1px solid ${tokens.color_border_bold};` : '')};

  &:hover:not(:active) {
    background: ${(props) =>
      props.selected
        ? tokens.background_success
        : props.variant === 'easyRewards'
        ? tokens.brand_easy_rewards_tint
        : props.theme.components
        ? props.theme.components?.button?.hover?.[props.variant]
        : 'primary'};
    box-shadow: ${(props) => (props.variant === 'text' ? 'none' : '0 0 6px rgba(155, 155, 155, 0.7)')};
    ${(props) => (props.variant === 'secondary' ? `border: 1px solid ${tokens.color_border_bold};` : '')};
    ${(props) =>
      props.selected &&
      `
    background-color: ${tokens.background_success};
  `};
    ${(props) =>
      props.variant === 'outlined' && {
        'text-decoration': 'underline',
      }};
  }

  :active {
    box-shadow: none;
    background: ${(props) =>
      props.selected
        ? tokens.background_success
        : props.theme.components
        ? props.theme.components?.button?.hover?.[props.variant]
        : 'primary'};
  }

  :focus:not(:focus-visible) {
    outline: none;
  }

  ${({ isLink }) =>
    isLink &&
    `
      &:hover,
      &:focus,
      &:active {
        text-decoration: none;
      }
    `}

  ${(props) =>
    props.disabled
      ? `pointer-events: none;
    cursor: auto;
    background-color: ${props.variant === 'text' ? 'transparent' : tokens.color_gray_200};
    box-shadow: none;
    border: none;
    &:hover:not(:active) { 
      background-color: ${props.variant === 'text' ? 'transparent' : tokens.color_gray_200};
      box-shadow: none;
    }
    :active { 
      background-color: ${props.variant === 'text' ? 'transparent' : tokens.color_gray_200};
      box-shadow: none;
    }
    `
      : ''}
  ${(props) =>
    props.disabled && props.qtyBtn
      ? `pointer-events: none;
        cursor: auto;
        box-shadow: none;
        border: 1px solid ${tokens.color_gray_200};
        background-color: ${tokens.background_primary};
        `
      : ''}
  & div {
    ${(props) =>
      props.iconOnly &&
      `
      height: ${props.size === 'md' ? '24px' : props.size === 'sm' ? '20px' : '16px'};
      width: ${props.size === 'md' ? '24px' : props.size === 'sm' ? '20px' : '16px'};
    `}
  }
  & svg {
    ${(props) =>
      !props.iconOnly
        ? `fill: 
      ${
        props.disabled
          ? tokens.color_icon_subtlest
          : props.theme.components
          ? props.theme.components?.button?.textColor?.[props.variant]
          : 'primary'
      } !important;`
        : ''}
    margin: ${(props) =>
      props.iconOnly
        ? '0 !important'
        : props.iconPosition === 'right'
        ? '0 0 0 7px !important'
        : '0 7px 0 0 !important'};
    padding: 0;
    ${(props) => props.iconOnly && 'top: 0; left: 0;'}
    height: ${(props) => (props.size === 'md' ? '24px' : props.size === 'sm' ? '20px' : '16px')};
    width: ${(props) => (props.size === 'md' ? '24px' : props.size === 'sm' ? '20px' : '16px')};
  }
  ${(props) => (props.customCSS ? props.customCSS : '')}
`

export const StyledText = styled.span`
  padding: 0;
  margin: 0;
  line-height: ${(props) => (props.size === 'md' ? '24px' : '20px')};
  letter-spacing: 0;
  font-size: ${(props) => (props.size === 'md' ? '16px' : '14px')};
  color: ${(props) =>
    props.textColor
      ? tokens[props.textColor] || colors[props.textColor]
      : props.selected
      ? tokens.color_text_primary
      : props.disabled
      ? tokens.color_text_subtlest
      : props.variant === 'activate'
      ? tokens.brand_easy_rewards
      : props.theme.components
      ? props.theme.components?.button?.textColor?.[props.variant]
      : 'primary'};
  display: flex;
  align-items: center;
`
