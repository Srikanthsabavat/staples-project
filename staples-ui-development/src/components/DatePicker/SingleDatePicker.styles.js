import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

export const SingleCalendarContainer = styled.div`
  border-radius: 6px;
  margin: 8px 0 0 0;
  padding: 16px 10px 0;
  z-index: 9995;
  box-shadow: 0 4px 16px 0 ${tokens.color_t_black_200};
  position: absolute;
  background-color: ${tokens.color_white};
  display: ${(props) => (props.open ? 'flex' : 'none')};
  bottom: ${(props) => (props.dropdownPosition ? 'calc(100% + 15px)' : 'initial')};
  ${(props) => props.singleDatePickerType === 'delivery' && 'width : 100%;'}
  ${(props) => (props.align === 'right' ? 'right: 0;' : props.isCenter ? 'left: 50%; transform: translateX(-50%)' : '')}
`

export const SingleDateContainer = styled.div`
  display: flex;
  flex-flow: column nowrap;
  align-items: flex-start;
  width: fit-content;
  
  @media (min-width: 768px) and (max-width: 820px) {
    width: 100%;
  }
    
  ${(props) => (props.customCSS ? props.customCSS : '')};
`

export const CalendarIconButton = styled.div`
  cursor: pointer;
  display: inline;
  position: absolute;
  top: 22%;
  right: 12px;
  &:focus {
    outline: none;
  }
`

export const SingleInputContainer = styled.div`
  ${(props) => (props.isCenter ? '' : 'position: relative;')}
  width: inherit;
`

export const SingleDateInput = styled.input`
  height: 44px;
  background: ${tokens.color_white};
  border: 1px solid ${tokens.color_gray_400};
  color: ${tokens.color_black};
  font-family: ${typography.type.motiva_light};
  font-size: ${typography.size.lg};
  letter-spacing: 0;
  line-height: 24px;
  border-radius: 4px;
  overflow: hidden;
  padding: 0 10px;
  width: 100%;

  &::placeholder {
    color: ${tokens.color_gray_500};
  }

  &:-ms-input-placeholder {
    color: ${tokens.color_gray_500};
  }

  &:hover {
    border: 1px solid ${tokens.color_blue_500};
  }

  &:active,
  &:focus {
    border: 2px solid;
    border-color: ${tokens.color_blue_500};
    outline: none;
  }
`

export const InputTitle = styled.label`
  font-family: ${typography.type.motiva_light};
  font-size: ${typography.size.md};
  line-height: 14px;
  position: absolute;
  bottom: 54px;
  display: block;
  background-color: transparent;
  padding: 0 6px 0 6px;
  margin: 0 0 -14px 10px;
  z-index: 1;
  width: max-content;
  &::after {
    content: '';
    position: absolute;
    left: 50%;
    top: 70%;
    width: 100%;
    height: 4px;
    background: ${tokens.color_white};
    z-index: -1;
    transform: translate(-50%, -50%);
  }
`

export const ErrorContainer = styled.label`
  display: flex;
  grid-column-start: 2;
  grid-column-end: 4;
  display: ${(props) => (props.errorMessage ? 'flex' : 'none')};
  opacity: ${(props) => (props.errorMessage ? '1' : '0')};
  ${(props) => (props.errorMessage ? 'transition: opacity 500ms ease-in' : '')};
  padding: 8px 0 16px;
`

export const ErrorLabel = styled.label`
  align-self: center;
  color: ${tokens.color_red_600};
  font-family: ${typography.type.motiva_light};
  font-size: ${typography.size.md};
  line-height: 14px;
  margin-left: 8px;
`
