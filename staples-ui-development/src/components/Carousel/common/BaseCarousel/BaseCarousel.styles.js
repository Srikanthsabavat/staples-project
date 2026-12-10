import styled from 'styled-components'
import { tokens } from '../../../../styles/tokens'
import { CarouselTrack } from '../../Carousel.styles'

export const BaseContainer = styled.div`
  ${(props) => (props.customCSS ? props.customCSS : '')};
  ${props => props.isTabs &&
    `${CarouselTrack} > div {
      margin: auto 0 0 20px;
    }`
  }
`

export const CarouselDots = styled.div`
  justify-content: center;
  width: 100%;
  margin: 10px auto 0px;
  display: ${props => props.dots ? 'flex' : 'none'};
  ${({ breakpoint }) => (breakpoint === 'xs' || breakpoint === 'sm') && `
    display: flex;
`}
`

export const CarouselDotsBtn = styled.div`
  background: ${({ isActive }) => (isActive ? tokens.color_gray_600 : tokens.color_gray_200)};
  border: 0;
  border-radius: 50%;
  cursor: pointer;
  height: 16px;
  margin: 0;
  outline: none;
  width: 16px;
  transform: scale(0.5);
`

export const CarouselTitle = styled.h2`
  text-align: ${props => props.titlePosition};
  padding-bottom: 24px;
  font-size: ${(props) => (props.size === 'xs' || props.size === 'sm' ? '26px' :'32px' )};
  line-height: ${(props) => (props.size === 'xs' || props.size === 'sm' ? '32px' : '40px')};
`
