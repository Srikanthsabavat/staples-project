import styled, { css, keyframes } from 'styled-components'
import { slide } from '../../styles/animation'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

const getKeyframes = (open, side, max) => {
  let start = 0
  let end = 0
  const negMax = `-${max}`

  if (side === 'bottom') {
    start = open ? max : 0
    end = open ? 0 : max
    return keyframes`
      from { transform: translateX(-50%) translateY(${start}); }
      to   { transform: translateX(-50%) translateY(${end}); }
    `
  }

  if (side === 'right') {
    start = open ? max : 0
    end = open ? 0 : max
  } else {
    start = open ? negMax : 0
    end = open ? 0 : negMax
  }
  return slide(start, end)
}

const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`
const fadeOut = keyframes`
  from { opacity: 1; }
  to   { opacity: 0; }
`

export const slideAnimation = css`
  animation: ${(props) => getKeyframes(props.isOpen, props.side, '300em')} ${(props) =>
    props.ANIMATION_TIME * .001}s cubic-bezier(1,0.01,0.01,1) forwards;
`
export const fadeInAnimation = css`
  animation: ${fadeIn} ${(props) => props.ANIMATION_TIME * .001}s ease-out forwards;
`
export const fadeOutAnimation = css`
  animation: ${fadeOut} ${(props) => props.ANIMATION_TIME * .001}s ease-out forwards;
`

export const slideFadeInAnimation = css`
  animation: ${fadeIn} ${(props) => props.ANIMATION_TIME * .001}s ease-out forwards,
    ${(props) => getKeyframes(true, props.side, '300em')} ${(props) =>
  props.ANIMATION_TIME * .001}s cubic-bezier(1,0.01,0.01,1) forwards;
`
export const slideFadeOutAnimation = css`
  animation: ${fadeOut} ${(props) => props.ANIMATION_TIME * .001}s ease-out forwards,
    ${(props) => getKeyframes(false, props.side, '300em')} ${(props) =>
  props.ANIMATION_TIME * .001}s cubic-bezier(1,0.01,0.01,1) forwards;
`

const DRAWER_SIZES = {
  xl: '944px',
  lg: '744px',
  md: '600px',
  sm: '480px',
}

export const Container = styled.div`
  width: ${(props) =>
    props.size === 'sm'
      ? DRAWER_SIZES.sm
      : props.size === 'md'
      ? DRAWER_SIZES.md
      : props.size === 'lg'
      ? DRAWER_SIZES.lg
      : DRAWER_SIZES.xl};
  box-shadow: 0 0 6px hsl(0deg 0% 61% / 70%);
  position: fixed;
  border-radius: ${(props) =>
    props.side === 'bottom' ? '15px 15px 0 0' : '3px'};
  
  /* ⬇️ center bottom drawer */
  ${(props) =>
    props.side === 'bottom'
      ? 'bottom: 0; left: 50%;'
      : props.side === 'left'
      ? 'left: 0;'
      : 'right: 0;'}
  top: ${(props) => (props.side === 'bottom' ? 'auto' : '0')};
  height: ${(props) =>
    props.side === 'bottom'
      ? '90vh'
      : '100%'};
  transform: ${(props) => (props.side === 'bottom' ? 'translateX(-50%)' : 'none')};

  z-index: 75540;
  display: flex;
  flex-direction: column;
  background-color: ${tokens.color_white};
  color: ${tokens.color_black};
  ${(props) =>
    props.status &&
    (props.isOpen ? slideFadeInAnimation : slideFadeOutAnimation)}

  @media all and (max-width: ${DRAWER_SIZES.sm}) {
    width: 100vw;
  }
  ${(props) =>
    props.size === 'md'
      ? `@media all and (max-width: ${DRAWER_SIZES.md}) {
      width: 100vw;
    }`
      : ''}
  ${(props) =>
    props.size === 'lg'
      ? `@media all and (max-width: ${DRAWER_SIZES.lg}) {
      width: 100vw;
    }`
      : ''}
  ${(props) =>
    props.size === 'xl'
      ? `@media all and (max-width: ${DRAWER_SIZES.xl}) {
      width: 100vw;
    }`
      : ''}
  ${(props) => (props.customCSS ? props.customCSS : '')};
`

export const Backdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 75535;
  visibility: ${(props) => (props.isOpen ? 'visible' : 'hidden')};
  opacity: ${(props) => (props.isOpen ? (props.isSecondary ? '0' : '1') : '0')};
  transition: opacity 0.4s ease, visibility 0.4s ease;
  background-color: ${(props) => (props.isSecondary ? 'transparent' : 'rgba(0, 0, 0, 0.5)')};
  pointer-events: ${(props) => (props.isOpen ? 'auto' : 'none')};
`

export const Footer = styled.div`
  display: flex;
  width: 100%;
  bottom: 0;
  border-radius: 0;
  box-shadow: 0 0 6px hsla(0, 0%, 61%, 0.7);
  height: auto;
  padding: 12px 24px;
  flex-direction: row;
  justify-content: flex-end;
  position: relative;
  z-index: 9;
  background: ${tokens.color_white};
  button {
    margin-left: 12px;
  }
  ${(props) => (props.customCSS ? props.customCSS : '')};
`

export const StickyHeader = styled.div`
  box-shadow: 0 6px 6px rgba(155, 155, 155, 0.7);
  flex-grow: 0;
  padding: 12px 24px;
  z-index: 12000;
  background: ${tokens.color_white};
  ${(props) => (props.customCSS ? props.customCSS : '')};
`

export const Body = styled.div`
  padding: 12px 24px;
  flex-grow: 1;
  font-size: 14px;
  overflow-y: scroll;
  overflow-x: hidden;
  height: 100%;
  position: relative;
  ${(props) => (props.customCSS ? props.customCSS : '')};
`

export const Title = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 0 24px;
  background: ${tokens.color_white};
  color: ${tokens.color_black};
  letter-spacing: 0.6px;
  text-align: center;
  line-height: 24px;
  font-family: ${typography.type.motiva_medium};
  font-size: 20px;
  flex-grow: 0;
  min-height: 64px;
  height: 64px;
  border-bottom: 1px solid ${tokens.color_gray_400};
  border-radius: ${(props) =>
    props.side === 'bottom' ? '15px 15px 0 0' : '3px'};
  ${(props) =>
    props.centerTitle
      ? `justify-content: space-between;
      div {
        margin-left: auto;
      } `
      : `
   div,
  span {
    padding: 0 12px 0 0;
  }
  `}
  ${(props) => (props.customCSS ? props.customCSS : '')};
  @media all and (max-width: ${DRAWER_SIZES.sm}) {
    padding: 0 12px;
  }
`

export const Close = styled.button.attrs((props) => ({
  type: props.type || 'button',
}))`
  display: flex;
  margin-left: auto;
  right: 24px;
  cursor: pointer;
  padding: 0 12px 0 0;
  background: transparent;
  border: 0;
  ${(props) => (props.customCSS ? props.customCSS : '')};
  @media all and (max-width: ${DRAWER_SIZES.sm}) {
    right: 16px;
  }
  &:focus {
    outline: 1px dashed ${tokens.color_black} !important;
  }
`
