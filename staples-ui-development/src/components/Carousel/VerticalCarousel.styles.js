import styled from 'styled-components'
import { tokens } from '../../styles/tokens'

const CARD_HEIGHT = 76
const THUMBNAIL_PER_PAGE = 5

export const VerticalCarouselWrapper = styled.div`
  align-items: flex-start;
  display: flex;
  justify-content: center;
  position: relative;
  overflow: hidden;
  padding: 50px 0;
  height: max-content;
  ${props => (props.customCSS ? props.customCSS : '')}
`

export const VerticalCarouselTrackContainer = styled.div`
  position: relative;
  overflow-y: auto;             /* native vertical scroll (blocked via JS) */
  scroll-behavior: smooth;
  height: ${CARD_HEIGHT * THUMBNAIL_PER_PAGE}px; /* 380px */
  width: 76px;

  /* disable all touch panning/zooming on this element */
  touch-action: none;

  /* hide native scrollbar */
  -ms-overflow-style: none;      /* IE & Edge */
  scrollbar-width: none;         /* Firefox */
  &::-webkit-scrollbar {
    display: none;               /* Chrome, Safari, Opera */
  }
`

export const VerticalCarouselTrack = styled.div`
  padding-left: 2px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  height: auto;

  /* bottom padding so last page has blank space */
  padding-bottom: ${({ thumbnailsCount }) => {
    const remainder = thumbnailsCount % THUMBNAIL_PER_PAGE
    if (remainder === 0) return '0px'
    const missingSlots = THUMBNAIL_PER_PAGE - remainder
    return `${missingSlots * CARD_HEIGHT}px`
  }};
`

export const VerticalCarouselSlideCard = styled.div`
  display: flex;
  flex: 0 0 auto;
  height: 70px;
  width: 70px;
  margin: 3px 0;                /* 6px total vertical margin */
  overflow: hidden;
  position: relative;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 4px;
  border: 2px solid ${(props) => (props.isSelected ? tokens.ink_blue : tokens.color_white)};
  ${(props) =>
    props.isSelected && {
      borderBottom: `2px ${tokens.ink_blue} solid`,
    }}
`

export const PlayOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: ${(props) => (props.isSelected ? 0.6 : 0.4)};
  transition: opacity 0.2s ease-in-out;
`

export const PlayIconWrapper = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 2;
`

export const PlayOverlayWrapper = styled.div`
  pointer-events: none;
`
