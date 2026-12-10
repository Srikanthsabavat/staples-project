import styled from 'styled-components'
import { tokens } from '../../styles/tokens'

/* block style-only props from hitting the DOM */
const blockProps = (blocked) => ({
  shouldForwardProp: (prop, defaultValidator) =>
    (typeof defaultValidator === 'function' ? defaultValidator(prop) : true) &&
    !blocked.includes(prop),
})

/* helpers */
const railBg = (p) =>
  p.variant === 'light'
    ? tokens.color_t_white_200
    : tokens.color_t_black_300

const thumbBg = (p) =>
  p.variant === 'light'
    ? tokens.color_t_white_500
    : tokens.color_t_black_700

/* Wide, invisible hotspot for easier hover/click/drag */
export const ScrollbarHotspot = styled.div.withConfig(
  blockProps(['padL','padR','padding','offsetY','hotspotH'])
)`
  position: absolute;
  left:  ${(p) => (p.padL != null ? p.padL : (p.padding != null ? p.padding : 8))}px;
  right: ${(p) => (p.padR != null ? p.padR : (p.padding != null ? p.padding : 8))}px;
  bottom: ${(p) => (p.offsetY != null ? p.offsetY : 6)}px;
  height: ${(p) => (p.hotspotH != null ? p.hotspotH : 28)}px;
  background: transparent;
  pointer-events: auto;
  touch-action: none;
  user-select: none;
  z-index: 6;
`

/* Visual rail */
export const ScrollbarRail = styled.div.withConfig(
  blockProps(['padL','padR','padding','offsetY','height','visible','variant'])
)`
  position: absolute;
  left:  ${(p) => (p.padL != null ? p.padL : (p.padding != null ? p.padding : 8))}px;
  right: ${(p) => (p.padR != null ? p.padR : (p.padding != null ? p.padding : 8))}px;
  bottom: ${(p) => (p.offsetY != null ? p.offsetY : 6)}px;
  height: ${(p) => (p.height != null ? p.height : 8)}px;
  border-radius: 4px;
  background: ${(p) => railBg(p)};
  opacity: ${(p) => (p.visible ? 1 : 0)};
  transition: opacity .3s ease;
  pointer-events: auto;
  touch-action: none;
  user-select: none;
  z-index: 7;
`

/* Thumb — animates when p.animate is true (e.g., arrows/page snaps), no animation while scrubbing */
export const ScrollbarThumb = styled.div.withConfig(
  blockProps(['animate','dur','variant'])
)`
  position: absolute;
  bottom: 0;
  height: 100%;
  border-radius: 4px;
  background: ${(p) => thumbBg(p)};
  will-change: transform, width;
  touch-action: none;
  user-select: none;
  cursor: grab;

  transition: ${(p) =>
    p.animate
      ? `transform ${p.dur ?? 200}ms cubic-bezier(.2,.8,.2,1),
         width ${p.dur ?? 200}ms cubic-bezier(.2,.8,.2,1)`
      : 'none'};

  &:active { cursor: grabbing; }

  @media (prefers-reduced-motion: reduce) {
    transition: none !important;
  }
`
