import styled from 'styled-components'
import { tokens } from '../../../../styles/tokens'

const variantMaxWidth = (breakpoint) => {
  switch (breakpoint) {
    case 'lg':
      return '1440px'
    case 'md':
      return '1024px'
    case 'sm':
      return '820px'
    case 'xs':
      return '600px'
    default:
      return '360px'
  }
}

const translateCarousel = (type, distance) => {
  if (type === 'vertical') {
    return `translate3d(0, ${distance}px, 0)`
  }
  return `translate3d(${distance}px, 0, 0)`
}

export const Container = styled.div`
  margin: 0 auto;
  max-width: ${(props) => variantMaxWidth(props.breakpoint)};
  width: 100%;
`

export const CarouselWrapper = styled.div`
  align-items: center;
  display: flex;
  justify-content: center;
  position: relative;
  width: 100%;
  overflow: hidden;
  flex-direction: column;
  height: ${(props) => props.carouselHeight};
`

export const CarouselTrackContainer = styled.div`
  width: 100%;
  position: relative;
  height: 100%;
  overflow: hidden;
`

export const CarouselTrack = styled.div`
  align-items: center;
  display: flex;
  flex-direction: ${(props) => (props.variant === 'vertical' ? 'column' : 'row')};
  height: ${(props) => (props.variant === 'vertical' ? `${props.trackHeight}px` : '100%')};
  position: relative;
  transition: transform 0.25s;
  width: ${(props) => (props.variant === 'vertical' ? '100%' : `${props.trackWidth}px`)};
  transform: ${(props) => translateCarousel(props.variant, props.moveDistance)};
  ${(props) =>
    props.leftAlign && {
      'justify-content': 'left',
    }};
  ${(props) =>
    props.isCentered &&
    !props.leftAlign && {
      'justify-content': 'center',
      margin: '0 auto',
    }};
`

export const CarouselSlideItems = styled.div`
  position: relative;
  transition: all 0.3s;
  width: inherit;
`

export const CarouseInnerWrapper = styled.div`
  display: flex;
  align-items: center;
`

/* Styled component for story and test cases */
export const CarouselSlideCard = styled.div`
  display: flex;
  height: 100%;
  overflow: hidden;
  position: relative;
  flex-direction: column;
  border: 2px solid ${tokens.color_gray_200};
  height: 200px;
  align-items: center;
  justify-content: center;
  font-size: 20px;
`

export const ProductSlideCard = styled.div`
  display: flex;
  overflow: hidden;
  position: relative;
  flex-direction: column;
  border: 1px solid ${tokens.color_gray_200};
  padding: 5px;
  margin: 5px;
`

export const CardTitle = styled.h5`
  margin: 15px 0 10px;
  font-size: 20px;
  text-transform: capitalize;
`

export const CardText = styled.p`
  margin-top: 0;
  margin-bottom: 1rem;
`

export const CardButton = styled.div`
  margin: 0 0 10px;
  display: inline-flex;
`
export const CarouselTrackItem = styled.div`
  &:focus-visible {
    outline: none;
    border: 1px dashed #000;
  }
`
export const TabArrowContainer = styled.div`
  background: linear-gradient(360deg, ${tokens.color_white} 100%, rgba(255, 255, 255, 0.1) 100%);
  bottom: 0;
  display: flex;
  height: 40px;
  justify-content: center;
  position: absolute;
  top: ${(props) => (props.isTop ? '0px' : 'inherit')};
  width: inherit;
  z-index: 1;
`
