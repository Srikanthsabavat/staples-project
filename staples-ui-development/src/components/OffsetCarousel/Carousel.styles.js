import styled, { css } from 'styled-components'
import {
  tokens,
} from '../../styles/tokens'

/* Prevent style-only props from reaching the DOM */
const blockProps = (blocked) => ({
  shouldForwardProp: (prop, defaultValidator) =>
    (typeof defaultValidator === 'function' ? defaultValidator(prop) : true) &&
    !blocked.includes(prop),
})

export const ArrowContainer = styled.div.withConfig(
  blockProps(['dir', 'position'])
)`
  position: absolute;
  display: flex;
  align-self: center;
  ${(p) => (p.dir === 'left' ? 'left: 0px;' : 'right: 0px;')}

  /* Only emit padding when applicable (avoids 'padding:' with no value) */
  ${p => p.position === 'in' && css`padding: 0 12px;`}

  /* Raise above tiles while focused, but suppress the container's own outline */
  &:focus,
  &:focus-visible {
    z-index: 1000;
    outline: none; /* prevent double outline */
  }

  /* Show the dashed ring on the rounded child icon for BOTH keyboard and mouse */
  &:focus > *,
  &:focus-visible > *,
  &[data-sr-focus='true'] > * {
    outline: 1px dashed #000;
    outline-offset: 2px;
  }

  &:has([aria-disabled='true']),
  &:has([disabled]) {
    cursor: not-allowed;
    pointer-events: none;
  }
`

export const ArrowIconDark = styled.div.withConfig(
  blockProps(['size', 'color'])
)`
  height: ${(p) => (p.size === 'lg' ? 80 : 48)}px;
  width: 32px;
  background-color: ${tokens.color_t_black_800};
  color: ${(p) => (p.color ?? 'inherit')};
  border-radius: 8px;
  z-index: 9;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s;

  &:hover { background-color: ${tokens.color_black}; }
  &:active { background-color: ${tokens.color_red_700}; }
  &:focus  { background-color: ${tokens.color_t_black_800}; }

  &[aria-disabled='true'],
  &[disabled] {
    background-color: ${tokens.background_disabled};
    cursor: not-allowed;
    pointer-events: none;
  }
`

export const ArrowIconLight = styled.div.withConfig(
  blockProps(['size', 'color'])
)`
  height: ${(p) => (p.size === 'lg' ? 80 : 48)}px;
  width: 32px;
  background-color: ${tokens.color_t_white_600};
  color: ${(p) => (p.color ?? 'inherit')};
  border-radius: 8px;
  z-index: 9;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s;

  &:hover { background-color: ${tokens.color_white}; }
  &:active { background-color: ${tokens.color_navy_100}; }
  &:focus  { background-color: ${tokens.color_t_white_600}; }

  &[aria-disabled='true'],
  &[disabled] {
    background-color: ${tokens.color_t_white_200};
    cursor: not-allowed;
    pointer-events: none;
  }
`

export const MainContainer = styled.div.withConfig(
  blockProps(['customCSS'])
)`
  max-width: 100%;
  width: 100%;
  margin: 0;
  ${(p) => p.enableScroll ? 'margin-bottom: 22px;' : ''};
  display: flex;
  position: relative;
  flex-direction: column;
  ${(p) => p.customCSS || ''};
`

export const CarouselContainer = styled.div.withConfig(
  blockProps(['padL', 'padR'])
)`
  width: 100%;
  max-width: 100%;
  display: flex;
  flex-direction: row;
  position: relative;
  box-sizing: border-box;
  padding-left:  ${(p) => (p.padL ?? 0)}px;
  padding-right: ${(p) => (p.padR ?? 0)}px;
`

export const Viewport = styled.div`
  flex: 1 1 auto;
  min-width: 0;

  /* clip horizontally, keep vertical fully visible */
  overflow-x: clip;
  overflow-y: visible;

  /* tiny bleed so bottom borders/shadows/focus rings aren’t cut */
  padding-bottom: var(--carousel-y-bleed, 4px);

  /* horizontal overscroll containment only */
  overscroll-behavior-x: contain;

  /* allow vertical page scroll */
  touch-action: pan-y;
  user-select: auto;

  /* Fallback for older browsers */
  @supports not (overflow-x: clip) {
    overflow-x: hidden;
  }
`

export const Content = styled.div.withConfig(
  blockProps(['gap'])
)`
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  width: max-content;
  position: relative;

  ${p => Number.isFinite(p.gap) && css`gap: ${p.gap}px;`}

  /* Move via left so we don't create a containing block that traps page-level drawers */
  left: 0;
  transform: none;
  will-change: auto;
  transition: left 0.25s ease;

  /* While scrubbing (drag/wheel), turn off animation for zero lag */
  &[data-scrubbing='true'] {
    transition: none;
  }
`

export const CarouselItem = styled.div.withConfig(
  blockProps(['cardWidth', 'tileMargin'])
)`
  ${({ cardWidth }) =>
    Number.isFinite(cardWidth)
      ? css`
          @media all and (-ms-high-contrast: none), (-ms-high-contrast: active) {
            min-width: ${cardWidth}px; /* IE Specific */
          }
          @supports not (width: max-content) {
            min-width: ${cardWidth}px;
          }
          width: ${cardWidth}px;
        `
      : ''}

  ${(p) =>
    Number.isFinite(p.tileMargin) &&
    css`
      margin: ${p.tileMargin}px;
    `}

  /* Reserve border space to prevent CLS */
  border: 1px dashed transparent;

  &:focus,
  &:focus-visible {
    outline: none;
    border-color: #000; /* same dashed focus look, no layout shift */
  }

  &[aria-hidden='true'] {
    pointer-events: none;
  }
`

export const Placeholder = styled.div`
  width: 0;
  height: 0;
`

export const DynamicLoadTile = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: max-content;
  align-self: stretch;
  padding: 0 12px;
`

export const DynamicLoadButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 9px 27px;
  border: 1px solid ${tokens.color_border_bold};
  border-radius: 22px;
  background: ${tokens.background_primary};
  color: ${tokens.color_text_primary};
  cursor: pointer;
  font: inherit;
  font-weight: 600;
  line-height: 24px;

  &:hover {
    box-shadow: 0 0 6px rgba(155, 155, 155, 0.7);
  }

  &:focus:not(:focus-visible) {
    outline: none;
  }

  &[data-sr-focus='true'] {
    outline: 1px dashed #000;
    outline-offset: 2px;
  }

  &:disabled,
  &[aria-disabled='true'] {
    cursor: not-allowed;
    pointer-events: none;
    background-color: ${tokens.background_disabled};
    box-shadow: none;
  }
`
