import styled, { keyframes } from 'styled-components'
import { tokens } from '../../../styles/tokens'

const DEFAULT_GAP = 8 // px

export const CarouselWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  margin: 0 auto;
`

/* 
  ImageContainer is all images appended and it slides horizontally.
  - Its width is numImages × 100%.
  - It applies a transform based on the currentIndex.
  - A 500ms transition creates the smooth scrolling effect.
*/
export const ImageContainer = styled.div`
  display: flex;
  gap: ${({ gap = DEFAULT_GAP }) => `${gap}px`};
  width: ${({ numImages, gap = DEFAULT_GAP }) =>
    `calc(${numImages * 100}% + ${gap * (numImages - 1)}px)`};
  transition: transform 500ms ease-in-out;
  transform: translateX(
    ${({ currentIndex, numImages, gap = DEFAULT_GAP }) =>
      `calc(-${currentIndex * (100 / numImages)}% - ${gap * currentIndex}px)`}
  );
  background-color: #f0f0f0;
`

/*
  Each image is a fraction of total width
*/
export const Image = styled.div`
  flex: 0 0 ${({ numImages }) => `${100 / numImages}%`};
  width: ${({ numImages }) => `${100 / numImages}%`};
  height: auto;
  overflow: hidden;
  object-fit: cover;
`


const pulseAnimation = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
`

const rippleAnimation = keyframes`
  to {
    transform: scale(4);
    opacity: 0;
  }
`

export const Ripple = styled.span`
  position: absolute;
  border-radius: 50%;
  transform: scale(0);
  animation: ${rippleAnimation} 600ms linear;
  background-color: rgba(255, 255, 255, 0.2);
  pointer-events: none;
`

export const PlayOverlay = styled.div`
  position: absolute;
  top: 0;
  flex: 0 0 ${({ numImages }) => 100 / numImages}%;
  width: ${({ numImages }) => 100 / numImages}%;
  height: 100%;
  /* A movie-style vertical gradient overlay */
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0.05) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.3s ease;
  opacity: 0.8;
  cursor: pointer;

  & * {
    pointer-events: none;
  }

  ${ImageContainer}:hover & {
    opacity: 1;
  }
`

export const PlayIconWrapper = styled.div`
  position: absolute;
  z-index: 2; /* Ensure icon is on top */
  display: flex;
  align-items: center;
  justify-content: center;
  width: 92px;   /* Adjust as needed */
  height: 92px;  /* Adjust as needed */
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.95); /* Dark circle */
  animation: ${pulseAnimation} 2s infinite;
`

export const SudoImage = styled.div`
  flex: 0 0 ${({ numImages }) => 100 / numImages}%;
  width: ${({ numImages }) => 100 / numImages}%;
  height: auto;
  object-fit: cover;
  min-height: 1px;
`

export const Arrow = styled.div`
  position: absolute;
  display: ${(props) => props.showArrows
    ? 'flex'
    : 'none'};
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  cursor: pointer;
  background-color: ${tokens.color_white};
  border: 1px solid ${tokens.color_gray_200};
  height: ${(props) =>
    props.size === 'sm' ? '30px' : props.size === 'md' ? '32px' : '44px'};
  width: ${(props) =>
    props.size === 'sm' ? '30px' : props.size === 'md' ? '32px' : '44px'};
  top: 50%;
  transform: translateY(-50%);
  ${(props) => props.direction === 'left' && 'left: 20px;'}
  ${(props) => props.direction === 'right' && 'right: 20px;'}
  z-index: 9;
  box-shadow: 0 4px 16px 0 rgb(0 0 0 / 15%);
  ${(props) => (props.customCSS ? props.customCSS : '')}
`

export const ShareButton = styled.div`
  display: ${(props) => props.onClick
    ? 'flex'
    : 'none'};
  position: absolute;
  bottom: 20px;
  left: 20px;
  border: none;
`

export const DotsWrapper = styled.div`
  display: ${(props) => props.showDots
    ? 'flex'
    : 'none'};
  justify-content: center;
  margin-top: 15px;
`

export const Dot = styled.div`
  width: 10px;
  height: 10px;
  margin: 0 5px;
  background-color: ${(props) =>
    props.isActive ? tokens.color_gray_600 : tokens.color_gray_400};
  border-radius: 50%;
  cursor: pointer;

  @media (max-width: 480px) {
    width: 8px;
    height: 8px;
  }
`

export const MediaMask = styled.div`
  width: 10px;
  height: 10px;
  margin: 0 5px;
  background-color: ${(props) =>
    props.isActive ? tokens.color_gray_600 : tokens.color_gray_400};
  border-radius: 50%;
  cursor: pointer;

  @media (max-width: 480px) {
    width: 8px;
    height: 8px;
  }
`
