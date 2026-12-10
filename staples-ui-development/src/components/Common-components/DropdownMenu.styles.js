import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'
import { BREAKPOINTS } from '../../utility/helpers'

export const StyledDropdownMenu = styled.div`
  font-family: ${typography.type.motiva_light};
  margin-top: 8px;
  flex-flow: column nowrap;
  box-shadow: 0 0 6px rgba(155, 155, 155, 0.7);
  position: absolute;
  z-index: 9999;
  background-color: ${tokens.color_white};
  overflow-y: auto;
  overscroll-behavior: contain;
  width: 100%;
  display: ${(props) => (props.isOpen ? 'flex' : 'none')};
  &:focus {
    outline: none;
  }
  ${(props) => (props.align === 'right' ? 'right: 0px;' : '')}
`
export const StyledDropdownItemWrapper = styled.div`
  display: flex;
  justify-content: space-between;

  &:hover {
    background: ${(props) => (props.disabled ? 'transparent' : tokens.color_blue_100)};
  }
  &:focus {
    outline: none;
  }
`

export const StyledDropdownItem = styled.div`
  border: none;
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'pointer')};
  text-align: left;
  font-size: ${(props) => (props.size === 'sm' ? '14px' : '16px')};
  font-family: inherit;
  padding: 7px 9px;
background: ${(props) =>
  props.disabled
    ? tokens.color_gray_100
    : props.index === props.dropdownIndex
      ? tokens.color_blue_100
      : 'transparent'};
  color: ${(props) => (props.disabled ? tokens.color_gray_500 : 'inherit')};
  opacity: ${(props) => (props.disabled ? 0.6 : 1)};
  pointer-events: ${(props) => (props.disabled ? 'none' : 'auto')};

  & > span {
    padding: 6px;
  }
  display: flex;
  width: 100%;
  span {
    padding: 0 6px;
  }
`
export const WithoutIconStyleWrapedit = styled.div`
  min-width: 28px;
  background-color: ${(props) =>
    props.index === props.dropdownIndex ? tokens.color_blue_100 : 'transparent'}; // Apply selection highlight

`

export const WithoutIconStyleWrap = styled.div`
  min-width: 28px;
`
export const BoldSpan = styled.span`
  padding: 0;
  span {
    padding: 0;
    font-family: ${typography.type.motiva_medium};
  }
`

export const AddEntryIcon = styled.span`
  margin-top: -2px;
  transform: rotateZ(45deg);
`

export const SubText = styled.div`
  font-size: 14px;
  color: ${tokens.color_gray_500};
  padding-left: 10px;
  @media all and (max-width: ${BREAKPOINTS.xs}px) {
    padding: 0 6px;
  }
`

export const StyledFlex = styled.div`
  align-items: center;
  display: flex;
  @media all and (max-width: ${BREAKPOINTS.xs}px) {
    flex-direction: column;
  }
`
