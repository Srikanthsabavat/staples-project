import PropTypes from 'prop-types'
import React, { useState, useEffect } from 'react'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../utility/helpers'
import { useCustomContext, CustomContext } from '../../utility/useCustomContext'
import { Swipe } from '../Swipe/Swipe'
import {
  Wrapper,
  Container,
  Window,
  Thumbnails,
  Thumb,
  ArrowSize,
} from './HorizontalCarousel.styles'

export const HorizontalCarousel = ({ selectedCard = 0, selectThumbCallback = null }) => {
  const {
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
  } = useCustomContext(CustomContext)
  const [currentSelected, setCurrentSelected] = useState(selectedCard)
  const [clickType, setClickType] = useState(null)
  const clickTypeEvent = clickType === 'click' || clickType === null
  const alignCenter = thumbnails.length < itemsPerPage

  const selectThumbnail = (event, id) => {
    if (currentSelected !== id) {
      setCurrentSelected(id)
      selectThumbCallback(id)
      setClickType(event.type)
    } else {
      setClickType(event.type)
    }
  }

  const handleKeyDown = (event, id) => {
    if (event.type === 'keydown') {
      if (getEventKey(e) === CANON_TO_EVENT_KEY.enter || getEventKey(e) === CANON_TO_EVENT_KEY.space) {
        selectThumbnail(event, id)
      } else {
        setClickType(event.type)
      }
    }
  }

  useEffect(() => {
    if (currentSelected !== selectedCard) {
      setCurrentSelected(selectedCard)
      selectThumbCallback(selectedCard)
    }
  }, [currentSelected, selectedCard, setCurrentSelected, selectThumbCallback])

  return (
    <Wrapper data-sui>
      <Container breakpoint={currentBreakpoint}>
        <ArrowSize>{move !== 0 && carouselArrow('left', moveLeft)}</ArrowSize>

        <Window
          breakpoint={currentBreakpoint}
          ref={wrapperEle}
          aria-roledescription="carousel"
          role="region"
          alignCenter={alignCenter}
        >
          <Swipe
            onSwipeForward={moveRight}
            onSwipeBack={moveLeft}
          >
            <Thumbnails
              style={{
                width: thumbnails.length * cardWidth,
                transform: `translate3d(${move}px, 0, 0)`,
              }}
              aria-label={`List, ${thumbnails.length} items`}
            >
              {thumbnails.map((item, index) => (
                <Thumb
                  style={{ width: cardWidth }}
                  selectedImage={currentSelected === index}
                  clickTypeEvent={clickTypeEvent}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  tabIndex="0"
                  key={index}
                  onClick={(e) =>
                    (clickTypeEvent ? selectThumbnail(e, index) : null)
                  }
                >
                  <img
                    src={item.url}
                    alt={item.alt}
                    height="88px"
                    width="88px"
                    aria-label={`Link, ${item.title}, ${index + 1} of ${
                      thumbnails.length
                    }`}
                  />
                </Thumb>
              ))}
            </Thumbnails>
          </Swipe>
        </Window>

        <ArrowSize>
          {activePage !== totalPages && carouselArrow('right', moveRight)}
        </ArrowSize>
      </Container>
      {carouselDots()}
    </Wrapper>
  )
}

HorizontalCarousel.propTypes = {
  selectThumbCallback: PropTypes.func,
  selectedCard: PropTypes.number,
}
     