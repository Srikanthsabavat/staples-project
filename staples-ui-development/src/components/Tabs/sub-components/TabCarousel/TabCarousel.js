import PropTypes from 'prop-types'
import React, { useState, useRef, useEffect } from 'react'
import { getInitialBreakpoint } from '../../../../utility/helpers'
import { Breakpoint } from '../../../Breakpoint/Breakpoint'
import { Arrow } from '../../../Carousel/common/Arrow/Arrow'
import {
  Container,
  CarouselWrapper,
  CarouselTrackContainer,
  CarouselTrack,
  CarouselTrackItem,
  TabArrowContainer,
} from './TabCarousel.styles'

/**
 * Tab Carousel
 * @param {number} cardWidth
 * @param {array or object} children
 * @param {array or object} thumbnails
 * @param {bool} showControls
 * @param {string} size
 * @returns
 */
export const TabCarousel = ({
  cardHeight = 48,
  cardBreadth = 220,
  carouselHeight = 300,
  children = null,
  thumbnails = [],
  showControls = true,
  size = 'lg',
  id = '',
  isHover = null,
  tilesPerPage = 5,
  variant = 'horizontal',
  leftAlign = false,
  tabIndex = undefined,
  isXSTabReset = false,
}) => {
  const [itemsPerPage, setItemPerPage] = useState(2)
  const [currentBreakpoint, setCurrentBreakpoint] = useState(
    getInitialBreakpoint()
  )
  const [totalPages, setTotalPages] = useState(1)
  const [cardWidth, setCardWidth] = useState(cardBreadth)
  const [move, setMove] = useState(0)
  const [activePage, setActivePage] = useState(1)
  const wrapperEle = useRef(null)
  const trackWidth = children.length * cardWidth
  const trackHeight = children.length * cardHeight
  const arrowSpace = 2
  useEffect(() => {
    if (variant === 'horizontal') {
      // horizontal carousel setup
      const wrapperWidth =
        wrapperEle && wrapperEle.current && wrapperEle.current.clientWidth
      const roundUpItemsPerPage = Math.max(
        Math.round(wrapperWidth / cardBreadth),
        1
      )
      setTotalPages(Math.ceil(thumbnails.length / roundUpItemsPerPage))
      setItemPerPage(roundUpItemsPerPage)
      setCardWidth(wrapperWidth / roundUpItemsPerPage)
    } else {
      // vertical carousel setup
      const wrapperHeight =
        wrapperEle && wrapperEle.current && wrapperEle.current.clientHeight
      const verticalItemsPerPage =
        Math.round(wrapperHeight / cardHeight) - arrowSpace
      setTotalPages(Math.ceil(thumbnails.length / verticalItemsPerPage))
      setItemPerPage(verticalItemsPerPage)
    }
  }, [
    itemsPerPage,
    thumbnails,
    cardBreadth,
    cardHeight,
    tilesPerPage,
    currentBreakpoint,
    variant,
  ])

  useEffect(() => {
    if (
      variant === 'horizontal' &&
      tabIndex !== undefined &&
      itemsPerPage > 0 &&
      isXSTabReset
    ) {
      const calculatePage = Math.floor(tabIndex / itemsPerPage) + 1
      setActivePage(calculatePage)
      setMove(-(calculatePage - 1) * (cardWidth * itemsPerPage))
    }

  }, [tabIndex, itemsPerPage, cardWidth, variant, isXSTabReset])

  const moveLeft = () => {
    setMove(cardWidth * itemsPerPage + move)
    setActivePage(activePage - 1)
  }

  const moveRight = () => {
    setMove(-(cardWidth * itemsPerPage) + move)
    setActivePage(activePage + 1)
  }

  const moveTop = () => {
    setMove(cardHeight * itemsPerPage + move)
    setActivePage(activePage - 1)
  }

  const moveBottom = () => {
    setMove(-(cardHeight * itemsPerPage) + move)
    setActivePage(activePage + 1)
  }

  const carouselArrow = (
    direction,
    moveDirection,
    left,
    right,
    top,
    bottom
  ) => (
    <Arrow
      direction={direction}
      onClick={moveDirection}
      top={top}
      bottom={bottom}
      right={right}
      left={left}
      showControls={showControls}
      size={size}
    />
  )

  const breakpointCallback = (breakpoint) => {
    if (currentBreakpoint !== breakpoint) {
      setCurrentBreakpoint(breakpoint)
      setActivePage(1)
      setMove(0)
    }
  }

  const CarouselControls = () => {
    let arrowControls
    if (variant === 'horizontal') {
      arrowControls = (
        <>
          {move !== 0 && carouselArrow('left', moveLeft, '0')}

          {activePage !== totalPages &&
            carouselArrow('right', moveRight, '', '0')}
        </>
      )
    } else {
      arrowControls = (
        <>
          {move !== 0 && (
            <TabArrowContainer isTop>
              {carouselArrow('top', moveTop, '', '', '25px')}
            </TabArrowContainer>
          )}

          {activePage !== totalPages && (
            <TabArrowContainer>
              {carouselArrow('bottom', moveBottom, '', '', 'initial', '0')}
            </TabArrowContainer>
          )}
        </>
      )
    }
    return arrowControls
  }

  return (
    <>
      <Container
        data-sui
        id={id}
        data-comp="item-carousel-container"
        breakpoint={currentBreakpoint}
        onMouseEnter={() => isHover && isHover(true)}
        onMouseLeave={() => isHover && isHover(false)}
      >
        <CarouselWrapper
          ref={wrapperEle}
          carouselHeight={
            variant === 'vertical' ? `${carouselHeight}px` : '100%'
          }
        >
          {CarouselControls()}
          <CarouselTrackContainer data-comp="track-container">
            <CarouselTrack
              moveDistance={move}
              role="tablist"
              trackWidth={trackWidth}
              trackHeight={trackHeight}
              variant={variant}
              isCentered={activePage === totalPages && move === 0}
              leftAlign={leftAlign}
            >
              {children &&
                React.Children.toArray(children).map((item, index) => (
                  <CarouselTrackItem
                    style={{ width: cardWidth }}
                    key={index}
                    role="presentation"
                  >
                    {item}
                  </CarouselTrackItem>
                ))}
            </CarouselTrack>
          </CarouselTrackContainer>
        </CarouselWrapper>
      </Container>
      <Breakpoint onBreakpointChange={breakpointCallback} />
    </>
  )
}

TabCarousel.propTypes = {
  thumbnails: PropTypes.array,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  id: PropTypes.string,
  tilesPerPage: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  cardBreadth: PropTypes.number,
  cardHeight: PropTypes.number,
  carouselHeight: PropTypes.number,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  showControls: PropTypes.bool,
  isHover: PropTypes.func,
  variant: PropTypes.string,
  leftAlign: PropTypes.bool,
  tabIndex: PropTypes.number,
  isXSTabReset: PropTypes.bool,
}
