import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

export const Wrapper = styled.div`
   width: ${({ showQtyButton, width }) => showQtyButton ? (width ? width : '100%') : 'auto'};
  ${props => props.customCSS ? props.customCSS : ''};
`

export const ContainerWrapper = styled.div`
  position: relative;
  width: ${({ showQtyButton, width }) => showQtyButton ? (width ? width : '100%') : 'max-content'};
  ${(props) =>
    props.disabled &&
    `
      color: ${tokens.color_gray_400};
    `}
`
export const ErrorMessage = styled.div`
  color: ${tokens.brand_primary};
  position: absolute;
  width: 200%;
  ${(props) =>
    (props.errorPosition === 'right' ||
      props.errorPosition === 'left') &&
    `
        top: 13px;
      `}
${(props) =>
    props.errorPosition === 'right' &&
    `
      bottom: 12px;
      left: 92px;
    `}
${(props) =>
    props.errorPosition === 'left' &&
    `
      right: 15px;
    `}
    ${(props) =>
    props.errorPosition === 'top' &&
    `
        bottom: 55px;
      `}
`
export const InputContainer = styled.div`
  display: flex;
  font-family: ${typography.type.motiva_light};
  width: ${({ showQtyButton, width }) => showQtyButton ? (width ? width : '100%') : 'auto'};
`

export const Label = styled.label`
  font-family: inherit;
  font-size: 14px;
  line-height: 14px;
  font-weight: 300;
  background: linear-gradient(
    transparent 80%,
    ${tokens.color_white} 80%,
    ${tokens.color_white} 100%
  );
  position: absolute;
  top: -12px;
  display: block;
  padding: 0 6px;
  margin-left: ${props => props.size === 'xs' || props.size === 'sm' ? '5px' : '9px'};
  width: max-content;
  min-height: auto;
  ${(props) =>
    props.disabled &&
    `
      background: linear-gradient(
        transparent 80%,
        ${tokens.color_gray_100} 80%,
        ${tokens.color_gray_100} 100%
      );
    `}
`
export const QtyNumber = styled.div`
  height: ${props => props.size === 'xs' || props.size === 'sm' ? '30px' : '44px'};
  padding-top: ${props => props.size === 'xs' || props.size === 'sm' ? '3px' : '10px'};
  width: ${props => props.size === 'xs' || props.size === 'sm' ? '28px' : '32px'};
  cursor: text; 
  ${(props) =>
    props.disabled &&
    `
      color: ${tokens.color_gray_400};
    `}
`
export const DropDownBtn = styled.div`
  display: flex;
  flex-direction: row;
  height: ${props => props.size === 'xs' ? '28px' : props.size === 'sm' ? '32px' : '46px'};
  font-family: inherit;
  color: ${tokens.color_black};
  border-radius: 3px;
  padding: 12px 4px 12px 8px;
  border: 1px solid ${tokens.color_gray_400};
  font-size: ${props => props.size === 'xs' || props.size === 'sm' ? '14px' : '16px'};
  width:  ${props => props.size === 'xs' || props.size === 'sm' ? '68px' : '86px'}; 
  background: transparent;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  ${(props) =>
    props.disabled &&
    `
      border-width: 1px;
      border-color: ${tokens.color_gray_400};
      background: ${tokens.color_gray_100};
      cursor: default;
      &:hover {
        border-width: 1px;
        border-color: ${tokens.color_gray_400};
      }
    `}
  ${(props) =>
    props.errorMessage &&
    `
      border-color: ${tokens.brand_primary};
    `}
`

export const OptionsContainer = styled.div`
  background-color: ${tokens.color_white};
  bottom: ${(props) => props.position === 'up' ? 'calc(100% + 15px)' : 'initial'};
  box-shadow: 0 4px 16px 0 rgba(0, 0, 0, 0.25);
  display: none;
  flex-flow: column nowrap;
  font-family: ${typography.type.motiva_light};
  font-size: ${props => props.size === 'xs' || props.size === 'sm' ? '14px' : '16px'};
  margin-top: ${props => props.showQtyButton ? (props.width === '100%' ? '48px' : '-2px') : '8px'};
  min-width: 98px;
  overflow-y: auto;
  position: absolute;
  white-space: nowrap;
  z-index: 9995;
  ${(props) => props.alignment === 'right' && 'right: 0;'}
  ${(props) => props.errorPosition
    ? 'max-height: calc(100% + 15px);'
    : props.maxHeight
      ? `max-height: ${props.maxHeight};`
      : ''
  }
  ${(props) => props.open && 'display: flex;'}
  ${(props) => props.errorPosition === 'left' && 'margin-left: 100%;'}
  &:focus {
    outline: none;
  }`

export const DropDownOption = styled.div`
    background: transparent;
    border: none;
    cursor: pointer;
    font-family: inherit;
    min-height: 38px;
    padding: 7px 20px 7px 28px;
    text-align: left;
    width: auto;
    &:hover,
    &[data-selected="selected"],
    &[data-highlighted="highlighted"] {
      background: ${tokens.color_blue_100};
      outline: none;
    }
    &[data-selected="selected"] {
      padding: ${props => props.isRemove ? '7px 0' : '7px 7px 7px 0'};
    }
    &:focus {
      outline: none;
  }`


export const SelectedOption = styled.span`
  padding: 6px;
`

export const QtyButtonInputStyle = styled.input`
  height: 28px;
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  color: ${tokens.color_black};
  border-radius: 3px;
  width: 100%;
  padding: 12px 4px 12px 8px;
  border: 1px solid ${tokens.color_gray_400};
  background: ${tokens.color_blue_100};
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  text-align: center;
  ::-webkit-outer-spin-button,
  ::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  &:focus-visible {
    outline: none;
  }
  &:focus {
    outline: 0;
    background: ${tokens.color_blue_100};
    border-color: ${(props) =>
    props.errorMessage ? tokens.brand_primary : tokens.ink_blue};
  }
  &:hover {
    border-color: ${(props) =>
    props.errorMessage ? tokens.brand_primary : tokens.ink_blue};
  }
  ${(props) =>
    props.disabled &&
    `
      border-width: 1px;
      border-color: ${tokens.color_gray_400};
      background: ${tokens.color_gray_100};
      cursor: default;
      &:hover {
        border-width: 1px;
        border-color: ${tokens.color_gray_400};
      }
    `}
`

export const InputStyle = styled.input`
  height: ${props => props.size === 'xs' ? '28px' : props.size === 'sm' ? '32px' : '46px'};
  font-family: inherit;
  font-size: ${props => props.size === 'xs' || props.size === 'sm' ? '14px' : '16px'};
  color: ${tokens.color_black};
  border-radius: 3px;
  padding: 12px 4px 12px 8px;
  border: 1px solid ${tokens.color_gray_400};
  width:  ${props => props.size === 'xs' || props.size === 'sm' ? '68px' : '86px'};
  background: transparent;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;

  &:focus-visible {
    outline: none;
  }
  &:focus {
    outline: 0;
    background: ${tokens.color_blue_100};
    border-color: ${(props) =>
    props.errorMessage ? tokens.brand_primary : tokens.ink_blue};
  }
  &:hover {
    border-color: ${(props) =>
    props.errorMessage ? tokens.brand_primary : tokens.ink_blue};
  }
  ${(props) =>
    props.disabled &&
    `
      border-width: 1px;
      border-color: ${tokens.color_gray_400};
      background: ${tokens.color_gray_100};
      cursor: default;
      &:hover {
        border-width: 1px;
        border-color: ${tokens.color_gray_400};
      }
    `}
`
export const PricingDropDownOption = styled.div`
    background: transparent;
    border: none;
    cursor: pointer;
    font-family: inherit;
    padding: 8px 20px 8px 0;
    text-align: left;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 24px;
    border-bottom: 1px solid ${tokens.color_gray_100};
    &:hover,
    &[data-selected="selected"],
    &[data-highlighted="highlighted"] {
      background: ${tokens.color_blue_100};
      outline: none;
    }
   &:focus {
      outline: none;
  }`
export const OptionBox = styled.div`
  background-color: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  line-height: 24px;
  font-size: 16px;
  font-family: ${typography.type.motiva_light};
`
export const PriceLabel = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  padding: 0;
  font-size: 14px;
  line-height: 1.2;
`

export const PriceRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 4px;
  line-height: 21px;
  
  .price {
    font-size: 14px;
    color: ${tokens.color_gray_600};
    font-family: ${typography.type.motiva_bold};
  }
  
  .price-label {
    font-size: 12px;
    line-height: 16px;
    font-family: ${typography.type.motiva_light};
    color: ${tokens.color_gray_600};
  }
`

export const MessageRow = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  line-height: 16px;
  font-family: ${typography.type.motiva_light};
  color: ${tokens.color_gray_600};
`

export const Quantity = styled.span`
margin-left: ${props => props.selected ? '0' : '28px'};
`

export const EditContainer = styled.div`
  display: flex;
  align-items: center;
  border-radius: ${(props) => (props.size === 'md' ? '22px' : '20px')};
  background-color: ${(props) => props.theme?.components?.button?.background?.[props.variant]}; 
  width: ${props => props.width ? `${props.width}` : '129px'};
  margin-top: 8px;
`

export const IconButton = styled.div`
  height: 36px; 
  width: 36px;
  min-width: 36px;
  flex: 0 0 36px;
  display: flex;
  align-items: center;
  justify-content: center;
`

export const InputWrapper = styled.div`
  flex: 1 1 0%;
  min-width: 57px;
  width: auto;
`

export const DropDownBtnWrapper = styled.div`
  ${(props) => (props.showQtyButton ? 'justify-content: center;' : '')};
  display: ${(props) => ((props.showQtyButton && props.width) ? 'flex' : 'block')};
  width: ${({ showQtyButton, width }) => showQtyButton ? (width ? width : '100%') : 'auto'};
`
