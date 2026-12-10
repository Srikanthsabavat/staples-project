import styled from 'styled-components'
import { tokens } from '../../styles/tokens'
import { DropDownBtn } from '../Quantity/Quantity.styles'

export const PaginationWrapper = styled.div`
  display: flex;
  flex-direction: column;
  ${(props) => (props.customCSS ? props.customCSS : '')};
`
export const PaginationText = styled.div`
  font-size: 16px;
  margin: 0;
  text-align: center;
  color: ${tokens.color_black};
  & span:nth-child(2) {
    padding: 0 2px;
  }
`
export const PaginationControlWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: ${(props) => (props.showLabel ? '15px' : 0)};
`

export const PaginationControl = styled.button.attrs((props) => ({
  type: props.type || 'button',
}))`
  background: ${tokens.color_white};
  border-radius: 50%;
  box-shadow: 0 0 6px rgba(155, 155, 155, 0.7);
  height: 32px;
  width: 32px;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  border: 0;
  cursor: pointer;
  ${(props) =>
    props.disabled && {
      opacity: '0.5',
      cursor: 'none',
      'pointer-events': 'none',
    }};
  &:focus {
    outline: ${(props) => (props.disabled ? '0' : 'rgb(0, 0, 0) dashed 1px')};
  }
  &:focus:not(:focus-visible) {
    outline: ${(props) => (props.disabled ? '0' : 'rgb(0, 0, 0) dashed 1px')};
  }
`
export const CountText = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 0 20px;
  font-size: 16px;
`

export const ViewAll = styled.button`
  margin-left: 4px;
  font-size: 16px;
  color: ${tokens.ink_blue};
  border: 0;
  background: ${tokens.color_white};
`

export const SelectionContainer = styled.span`
  padding: ${(props) => (props.size === 'sm' ? '0 4px' : '0 16px')};
  ${DropDownBtn} {
    width: ${(props) => (props.size === 'sm' ? '82px' : '90px')};
    height: ${(props) => (props.size === 'sm' ? '32px' : '44px')};
  }
`
export const PageNumber = styled.span`
    padding: 0 5px;
    font-weight: bold;
`

export const FastForwardIconWrapper = styled.span`
  display: inline-flex;
  align-items: center;
  & > * + * {
    margin-left: -6px;
  }
`
