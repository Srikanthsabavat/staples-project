import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

export const StyledToggleContainer = styled.div`
  display: ${(props) => props.variant === 'round' ? 'flex' : 'inline-block'};
  align-items: center;
  ${(props) => (props.customCSS ? props.customCSS : '')};
`

export const StyledToggleButton = styled.button`
  position: relative;
  flex-shrink: 0;
  cursor: pointer;
  border: ${(props) => (props.variant === 'round' ? `1px solid ${tokens.color_black}` : 'none')};
  transition: 0.2s;
  border-radius: ${(props) => (props.variant === 'round' ? '18px' : '4px')};
  background-color: ${(props) => (props.variant === 'round' ? tokens.color_white : tokens.color_gray_100)};
  align-content: stretch;
  justify-content: center;
  align-items: center;
  ${(props) =>
    props.variant === 'round' && {
      width: `${props.size === 'sm' ? '34px' : '45px'}`,
      height: `${props.size === 'sm' ? '18px' : '24px'}`,
    }};
  ${(props) =>
    props.variant === 'square' && {
      padding: '4px',
    }};
  svg {
    margin: -2px 0 0 -18px;
  }
  &:focus {
    transition: none;
  }

  &:hover {
    border-color: ${tokens.color_gray_400};
  }

  &:disabled {
    opacity: ${(props) => (props.variant === 'round' ? 0.4 : 1)};
    cursor: default;
    ${(props) =>
    props.variant !== 'round' && {
      color: 'inherit',
    }};
    &:hover {
      border-color: rgba(0, 0, 0, 0.4);
    }
    &:focus {
      outline: none;
    }
  }

  &[data-checked='true'] {
    background-color: ${(props) => (props.variant === 'round' ? tokens.color_blue_500 : tokens.color_gray_100)};
    border-color: ${(props) => (props.variant === 'round' ? tokens.color_blue_500 : tokens.color_gray_100)};
    &:hover {
      background-color: ${(props) => (props.variant === 'round' ? tokens.color_blue_500 : tokens.color_gray_100)};
      border-color: ${(props) => (props.variant === 'round' ? tokens.color_blue_500 : tokens.color_gray_100)};
    }
    &:disabled {
      background-color: ${tokens.color_gray_300};
      border-color: ${tokens.color_gray_300};
    }
  }
`

export const StyledToggleDot = styled.span`
  position: absolute;
  border-radius: 34px;
  width: ${(props) => (props.size === 'sm' ? '12px' : '18px')};
  height: ${(props) => (props.size === 'sm' ? '12px' : '18px')};
  left: 3px;
  top: 2px;
  background-color: ${tokens.color_black};
  transition: 0.2s;
  &:focus {
    transition: none;
  }
  &:hover {
    background-color: ${tokens.color_gray_600};
  }

  &[data-checked='true'] {
    -ms-transform: ${(props) => (props.size === 'sm' ? 'translateX(15px)' : 'translateX(20px)')};
    transform: ${(props) => (props.size === 'sm' ? 'translateX(15px)' : 'translateX(20px)')};
    background-color: ${tokens.color_white};
    &:hover {
      background-color: ${tokens.color_white};
      border-color: ${tokens.color_white};
    }
  }
`

export const StyledToggleText = styled.label`
  padding: ${(props) => (props.size === 'sm' ? '0 8px' : '2px 8px')};
  margin: ${(props) => (props.size === 'sm' ? '-1px;' : '0')};
  font-size: ${(props) => (props.size === 'sm' ? '14px' : '16px')};
  cursor: pointer;
  &[disabled] {
    opacity: 0.4;
    cursor: default;
    &:focus {
      outline: none;
    }
  }
`

export const StyledToggleSquare = styled.span`
  display: flex;
  transition: 0.2s;
  min-height: ${(props) => (props.size === 'md' ? '32px' : '28px')};
  &:focus {
    transition: none;
  }
`
export const StyledToggleSquareDiv = styled.div`
  font-size: ${(props) => (props.size === 'md' ? '16px' : '14px')};
  padding: ${(props) => (props.size === 'md' ? '4px 12px' : '4px 8px')};
  border-radius: 4px;
  display: flex;
  align-items: center;
  font-family: ${(props) => (props.isChecked ? typography.type.motiva_medium : typography.type.motiva)};
  color: ${(props) => (props.disabled ? tokens.color_gray_300 : tokens.color_black)};
  transition: 0.2s;
  &:hover {
    background: ${(props) =>
    !props.isChecked && props.disabled ? tokens.color_gray_100 : props.isChecked ? 'none' : tokens.color_gray_200};
  }
  svg {
    margin: 0 8px 0 0;
    z-index: 1;
  }
  span {
    z-index: 1;
  }
  & + & {
    margin-left: 8px;
  }
`
export const SquareToggle = styled.div`
  position: absolute;
  min-height: ${(props) => (props.size === 'md' ? '32px' : '28px')};
  background: ${tokens.color_white};
  top: 4px;
  transition: all 0.2s ease-in-out;
  box-shadow: 0 0 6px rgba(155, 155, 155, 0.7);
  border-radius: 4px;
  width: ${(props) => props.isChecked
    ? `${props.widthSquare + 2}px`
    : `${props.widthSquare}px`};
  left: ${(props) => (!props.isChecked
    ? `calc(100% - ${props.widthSquare + 4}px)`
    : '4px')};
`
