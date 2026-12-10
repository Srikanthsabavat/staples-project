import styled, { css } from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

/* Overlay behind the sheet */
export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;

  opacity: ${props => (props.isVisible ? 1 : 0)};
  transition: opacity 0.3s ease;
  pointer-events: ${props => (props.isVisible ? 'auto' : 'none')};
`


export const Sheet = styled.div`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  background: #fff;
  width: 100%;
  display: flex;
  flex-direction: column;
  box-shadow: 0px 6px 4px 0px rgba(0, 0, 0, 0.03);
  border: 1px solid #F2F3F4;
  overscroll-behavior: contain;

  /* slide up/down from bottom */
  height: ${props => props.currentHeight}px;
  transition: transform 0.25s ease;

  /* rounded when not fully expanded */
  ${props =>
    props.isExpanded
      ? css`
          border-radius: 0;
        `
      : css`
          border-radius: 20px 20px 0 0;
        `}
`


/* Shared block for injecting customCSS */
const withCustomCSS = css`
  ${props => props.customCSS || ''}
`

/* The drag handle bar at the top (visible) */
export const DragHandle = styled.div.attrs(() => ({

}))`
  width: 50px;
  height: 6px;          /* larger hit area for visibility */
  background: #D9D9D9;
  margin: 8px auto;
  border-radius: 100px;
`

/* Header: entire area is draggable (cursor: grab) */
export const Header = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 16px 16px 16px;
  user-select: none;
  cursor: grab;          /* make entire header draggable */

  font-family: ${typography.type.motiva_bold};
  font-size: 18px;
  font-style: normal;
  line-height: 24px;
  border: 1px solid #F2F3F4;
  border-bottom: thin solid ${tokens.color_gray_200};

  /* rounded when not fully expanded */
  ${props =>
    props.isExpanded
      ? css`
          border-radius: 0;
        `
      : css`
          border-radius: 20px 20px 0 0;
        `}


  h1, h2, h3, h4, h5, h6 {
    font-size: 18px;
    font-style: normal;
    line-height: 24px;
  }

  ${withCustomCSS}

  &:active {
    cursor: grabbing;
  }
`

/* Inner container to hold title/close button */
export const HeaderContent = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
`

/* Body: scrollable content area */
export const Body = styled.div`
  flex: 1 1 auto;
  overflow-y: auto;
  padding: 16px;
  ${withCustomCSS}
`

/* Footer: fixed actions area */
export const Footer = styled.div`
  border-top: 1px solid #e0e0e0;
  padding: 16px;
  display: flex;
  justify-content: flex-end;
  background: #F3F3F3;
  box-shadow: 0px -4px 8px 0px rgba(0, 0, 0, 0.25);
  ${withCustomCSS}
`

/* Visually hidden for screen readers */
export const VisuallyHidden = styled.span`
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
`


export const Close = styled.button.attrs((props) => ({
  type: props.type || 'button',
}))`
  display: flex;
  margin-left: auto;
  cursor: pointer;
  background: transparent;
  border: 0;
  ${(props) => (props.customCSS ? props.customCSS : '')};
  &:focus {
    outline: 1px dashed ${tokens.color_black} !important;
  }
`
