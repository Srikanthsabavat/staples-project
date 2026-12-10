import PropTypes from 'prop-types'
import React from 'react'
import {
  useCustomContext,
  CustomContext,
} from '../../../utility/useCustomContext'
import { Swipe } from '../../Swipe/Swipe'
import {
  Container,
  CarouselWrapper,
  CarouselTrackContainer,
  CarouselTrack,
  CarouselTrackItem,
  BackgroundWrapper,
} from '../Carousel.styles'

/**
 * ItemCarousel
 * @param {*} children
 * @returns
 */
export function ItemCarousel({ children = null, alignCenter = false }) {
  const {
    moveLeft,
    moveRight,
    carouselDots,
    carouselArrow,
    totalPages,
    activePage,
    cardWidth,
    move,
    currentBreakpoint,
    wrapperEle,
    isHover,
    backgroundColor,
  } = useCustomContext(CustomContext)

  const CarouselControls = () => (
    <>
      {move !== 0 && carouselArrow('left', moveLeft, '0')}

      {activePage !== totalPages && carouselArrow('right', moveRight, '', '0')}
    </>
  )

  return (
    <Container
      data-sui
      data-comp="item-carousel-container"
      breakpoint={currentBreakpoint}
      onMouseEnter={() => isHover && isHover(true)}
      onMouseLeave={() => isHover && isHover(false)}
    >
      <CarouselWrapper ref={wrapperEle}>
        <CarouselControls />
        <BackgroundWrapper backgroundColor={backgroundColor}>
          <CarouselTrackContainer>
            <Swipe
              onSwipeForward={moveRight}
              onSwipeBack={moveLeft}
            >
              <div style={{ width: cardWidth }}>
                <CarouselTrack
                  tabindex="0"
                  role="list"
                  aria-labelledby="listId"
                  style={{
                    width: children.length * cardWidth,
                    transform: `translate3d(${move}px, 0, 0)`,
                  }}
                  alignCenter={alignCenter}
                >
                  {children &&
                    React.Children.toArray(children).map((item, index) => (
                      <CarouselTrackItem
                        tabIndex="0"
                        role="listitem"
                        style={{ width: cardWidth }}
                        key={index}
                      >
                        {item}
                      </CarouselTrackItem>
                    ))}
                </CarouselTrack>
              </div>
            </Swipe>
          </CarouselTrackContainer>
        </BackgroundWrapper>
      </CarouselWrapper>
      {carouselDots()}
    </Container>
  )
}

ItemCarousel.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  alignCenter: PropTypes.bool,
}
