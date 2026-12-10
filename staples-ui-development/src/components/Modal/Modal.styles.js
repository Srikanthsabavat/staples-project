/* eslint-disable no-confusing-arrow */
import styled from 'styled-components'
import { animateModalBottom } from '../../styles/animation'
import { tokens } from '../../styles/tokens'
import { BREAKPOINTS } from '../../utility/helpers'

export const BackDrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: ${(props) => props.placement};
  z-index: 65535;
  visibility: ${(props) => (props.show ? 'visible' : 'hidden')};
  opacity: ${(props) => (props.show ? '1' : '0')};
  background-color: ${(props) => (props.isOverlay ? 'rgba(0, 0, 0, 0.5)' : 'transparent')};
  transition: opacity 500ms ease;
`

const getBorderRadius = (props) => {
  if (props.fullscreen) {
    return 0
  } else if (props.placement === 'bottom') {
    return '12px 12px 0 0'
  } else {
    return '12px'
  }
}

export const Wrapper = styled.div`
  background: ${tokens.color_white};
  width: ${(props) => (props.fullscreen || props.placement === 'bottom' ? '100%' : '648px')};
  height: ${(props) => (props.fullscreen && props.placement === 'center' ? '100%' : 'auto')};
  box-shadow: ${(props) => (props.isOverlay ? 'unset' : '0 0 6px rgba(155, 155, 155, 0.7)')};
  position: fixed;
  border-radius: ${(props) => getBorderRadius(props)};
  visibility: ${(props) => (props.show ? 'visible' : 'hidden')};
  opacity: ${(props) => (props.show ? '1' : '0')};
  animation: ${(props) => (props.placement === 'bottom' && props.show ? animateModalBottom : '')} 0.5s;
  bottom: ${(props) => (props.placement === 'bottom' ? 0 : 'unset')};
  left: ${(props) => (props.placement === 'bottom' ? 0 : 'unset')};
  padding: 24px;
  transition: opacity 500ms ease;
  ${(props) => (props.customCSS ? props.customCSS : '')};

  @media all and (max-width: ${BREAKPOINTS.sm}px) {
    width: ${(props) => (props.fullscreen || props.placement === 'bottom' ? '100%' : '478px')};
    padding: 12px;
  }
  @media all and (max-width: ${BREAKPOINTS.xs}px) {
    width: ${(props) => (props.fullscreen || props.placement === 'bottom' ? '100%' : '288px')};
    padding: 12px;
  }
`

export const Body = styled.div`
  max-height: 90vh;
  overflow: auto;
  ${(props) =>
    props.placement === 'bottom' && {
      height: props.height ? `${props.height}px` : '128px',
    }}
  @media all and (max-width: ${BREAKPOINTS.sm}px) {
    ${(props) =>
      props.placement === 'bottom' && {
        height: props.height ? `${props.height}px` : '152px',
      }}
  }
  @media all and (max-width: ${BREAKPOINTS.xs}px) {
    ${(props) =>
      props.placement === 'bottom' && {
        height: props.height ? `${props.height}px` : '152px',
      }}
  }
`
export const CloseBar = styled.div`
  display: flex;
  justify-content: flex-end;
`

export const CloseBtn = styled.button`
  padding: unset;
  cursor: pointer;
  background: transparent;
  border: none;
  @media all and (max-width: ${BREAKPOINTS.sm}px) {
    margin-top: 0; /* Remove top margin */
    margin-right: 0; /* Remove right margin */
    width: 36px; 
    height: 36px;
  }
  @media all and (max-width: ${BREAKPOINTS.xs}px) {
    padding: 10px;
    width: 36px;
    height: 36px;
  }
  &:focus {
    outline: 1px dashed ${tokens.color_black} !important;
  }
  svg {
    height: 24px;
    width: 24px;
    @media all and (max-width: ${BREAKPOINTS.sm}px) {
      height: 24px;
      width: 24px;
    }
  }
`

export const BtnWrapper = styled.div`
  display: flex;
  padding: 24px;
`

export const AlignBtnTxt = styled.span`
  padding: 0 0 0 5px;
`
export const Header = styled.div`
  display: flex;
  flex-direction: column;
`
export const HeaderTitlte = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`
export const Footer = styled.div`
  padding: 12px 24px;
  margin: 0 -24px -25px;
  box-shadow: 0 0 6px rgba(155, 155, 155, 0.7);
  @media all and (max-width: ${BREAKPOINTS.sm}px) {
    padding: 12px;
    margin: 0 -12px -12px;
  }
  @media all and (max-width: ${BREAKPOINTS.xs}px) {
    padding: 12px;
    margin: 0 -12px -12px;
  }
`
