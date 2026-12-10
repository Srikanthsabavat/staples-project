import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'
import { BREAKPOINTS } from '../../utility/helpers'

const borderColor = (props, hover) => {
  if (props.errorMsg) {
    return `1px solid ${tokens.color_red_600}`
  }
  if (props.isWarning) {
    return `1px solid ${tokens.ink_orange}`
  }
  if (!props.disabled && hover) {
    return `2px solid ${tokens.color_blue_500}`
  }
  return `1px solid ${tokens.color_gray_200}`
}

export const DeliveryButtonWrapper = styled.div`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  flex-direction: row;
  border-radius: 4px;
  padding: 16px;
  border: ${(props) => borderColor(props)};
  background: ${tokens.color_white};
  cursor: ${(props) => (!props.disabled ? 'pointer' : 'default')} !important;
  width: 100%;
  margin: 0 auto;
  min-width: 505px;
  @media all and (max-width: ${BREAKPOINTS.md}px) {
    min-width: 318px;
  }
  @media all and (max-width: ${BREAKPOINTS.xs}px) {
    min-width: 336px;
    border-radius: 2px;
    padding: 14px 12px;
  }
  @media all and (max-width: ${BREAKPOINTS.xxs - 1}px) {
    min-width: 100%;
  }

  &:hover,
  &:focus {
    border: ${(props) => borderColor(props, true)};
    outline: none;
  }
`
export const DeliveryButtonIcon = styled.div`
  padding: 4px 16px 0 0;
  @media all and (max-width: ${BREAKPOINTS.xs}px) {
    padding: 0 8px 0 0;
  }
`
export const DeliveryButtonContent = styled.div`
  display: inline-block;
`

export const DeliveryButtonText = styled.div`
  overflow: hidden;
  line-height: ${(props) => (props.size === 'xs' || props.size === 'sm' ? '20px' : '24px')};
  font-size: ${(props) => (props.size === 'xs' || props.size === 'sm' ? '14px' : '16px')};
  margin-bottom: ${(props) => (props.textType === 'label' ? '4px' : '')};
  font-family: ${(props) =>
    props.textType === 'text' && !props.isDatePicker
      ? `${typography.type.motiva_bold}`
      : `${typography.type.motiva_light}`};
  color: ${tokens.color_black};
  max-width: 373px;
  > span {
    font-family: ${typography.type.motiva_bold};
    > svg {
      margin: 0 5px 4px 0;
    }
  }
  ${(props) =>
    props.isDatePicker
      ? 'word-break: break-word;'
      : `text-overflow: ellipsis;
          white-space: nowrap;`}
  @media all and (max-width: ${BREAKPOINTS.xs}px) {
    font-size: 14px;
    line-height: 20px;
    max-width: 236px;
    margin-bottom: ${(props) => (props.textType === 'label' ? '2px' : '')};
  }
  ${(props) =>
    props.disabled &&
    `
    color: ${tokens.color_gray_300};
   `}
`
export const Content = styled.div`
  width: calc(100% - 85px);
  @media all and (max-width: ${BREAKPOINTS.xs}px) {
    width: calc(100% - 65px);
  }
`
export const CarretIcon = styled.div`
  min-width: '25px';
`
