import PropTypes from 'prop-types'
import React, { useState, useRef, useEffect } from 'react'
import { getInitialBreakpoint } from '../../../../utility/helpers'
import { CustomProvider } from '../../../../utility/useCustomContext'
import { Breakpoint } from '../../../Breakpoint/Breakpoint'
import { Arrow } from '../Arrow/Arrow'
import {
  CarouselDotsBtn,
  CarouselDots,
  BaseContainer,
} from './BaseCarousel.styles'

/**
 * Base Carousel
 * @param {array or object} children
 * @param {array or object} thumbnails
 * @param {bool} dots
 * @param {bool} showControls
 * @param {number} cardBreadth
 * @param {string} size
 * @returns
 */
export const BaseCarousel = ({
  children = null,
  dots = true,
  size = 'lg',
  id = '',
  tilesPerPage = 5,
  showControls = true,
  thumbnails = [],
  cardBreadth = 228,
  type = null,
  isHover = null,
  dotsMobile = true,
  isTabs = false,
  customCSS = null,
  backgroundColor = null,
  title = null,
  onArrowClick = () => { },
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

  useEffect(() => {
    const wrapperWidth =
      wrapperEle && wrapperEle.current && wrapperEle.current.clientWidth
    const measuredItemsPerPage = Math.round(wrapperWidth / cardWidth)
    const roundUpItemsPerPage =
      type !== 'carousel' ? Math.max(1, measuredItemsPerPage) : tilesPerPage
    setTotalPages(Math.ceil(thumbnails.length / roundUpItemsPerPage))
    setItemPerPage(roundUpItemsPerPage)
    if (type === 'carousel') {
      setCardWidth(
        wrapperEle.current &&
        wrapperEle.current.offsetWidth / roundUpItemsPerPage
      )
    }
  }, [
    itemsPerPage,
    thumbnails,
    cardWidth,
    type,
    tilesPerPage,
    currentBreakpoint,
  ])

  const moveLeft = () => {
    if (activePage > 1) {
      setMove(cardWidth * itemsPerPage + move)
      setActivePage(activePage - 1)
      if (onArrowClick) {
        onArrowClick(activePage - 1)
      }
    }
  }

  const moveRight = () => {
    if (activePage < totalPages) {
      setMove(-(cardWidth * itemsPerPage) + move)
      setActivePage(activePage + 1)
      if (onArrowClick) {
        onArrowClick(activePage + 1)
      }
    }
  }

  const handleDotClick = (i) => {
    setMove(-(cardWidth * itemsPerPage) * (i - 1))
    setActivePage(i)
  }

  const renderDots = () => {
    const dot = []
    for (let i = 1; i <= totalPages; i++) {
      dot.push(
        <CarouselDotsBtn
          key={i}
          onClick={() => handleDotClick(i)}
          isActive={i === activePage}
        />
      )
    }
    return dot
  }

  const carouselDots = () => (
    <>
      {dotsMobile && totalPages >= 2 ? (
        <CarouselDots
          dots={dots}
          breakpoint={currentBreakpoint}
        >
          {renderDots()}
        </CarouselDots>
      ) : null}
    </>
  )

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

  return (
    <CustomProvider
      value={{
        moveLeft,
        moveRight,
        carouselDots,
        carouselArrow,
        totalPages,
        activePage,
        cardWidth,
        move,
        thumbnails,
        currentBreakpoint,
        itemsPerPage,
        wrapperEle,
        setCardWidth,
        isHover,
        backgroundColor,
      }}
    >
      {title || ''}
      <BaseContainer
        data-sui
        id={id}
        data-comp="base-container"
        customCSS={customCSS}
        isTabs={isTabs}
      >
        {children} <Breakpoint onBreakpointChange={breakpointCallback} />
      </BaseContainer>
    </CustomProvider>
  )
}


BaseCarousel.propTypes = {
  thumbnails: PropTypes.array,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  dots: PropTypes.bool,
  id: PropTypes.string,
  tilesPerPage: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  cardBreadth: PropTypes.number,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  showControls: PropTypes.bool,
  type: PropTypes.string,
  isHover: PropTypes.func,
  dotsMobile: PropTypes.bool,
  isTabs: PropTypes.bool,
  customCSS: PropTypes.string,
  backgroundColor: PropTypes.string,
  title: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  onArrowClick: PropTypes.func,
}
