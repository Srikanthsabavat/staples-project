import PropTypes from 'prop-types'
import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
  useRef,
} from 'react'
import PlayIcon from '../../icons/play'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../utility/helpers'
import { Arrow } from './common/Arrow/Arrow'
import {
  VerticalCarouselWrapper,
  VerticalCarouselTrackContainer,
  VerticalCarouselTrack,
  VerticalCarouselSlideCard,
  PlayOverlay,
  PlayIconWrapper,
  PlayOverlayWrapper,
} from './VerticalCarousel.styles'

const CARD_HEIGHT = 76 // 70px image + 6px vertical margins
const THUMBNAIL_PER_PAGE = 5

export const VerticalCarousel = forwardRef(({
  initialPosition = 0,
  onFocusChange = null,
  onPlay = null,
  onArrowClick = () => {},
  showControls = true,
  ariaHidden = false,
  ...rest
}, ref) => {
  const { thumbnails : thumbs } = rest
  const [activePage, setActivePage] = useState(1)
  const [selectedIndex, setSelectedIndex] = useState(initialPosition)
  const totalPages = Math.ceil(thumbs.length / THUMBNAIL_PER_PAGE)

  const trackContainerRef = useRef(null)

  useEffect(() => {
    if (thumbs[selectedIndex]) {
      onFocusChange && onFocusChange(selectedIndex, thumbs[selectedIndex])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIndex])

  useImperativeHandle(ref, () => ({
    setPosition: (newIndex) => {
      if (newIndex < 0 || newIndex >= thumbs.length) return
      const pageSize = THUMBNAIL_PER_PAGE
      const newPage = Math.ceil((newIndex + 1) / pageSize)
      setSelectedIndex(newIndex)
      setActivePage(newPage)

      if (trackContainerRef.current) {
        const scrollPosition = (newPage - 1) * (CARD_HEIGHT * pageSize)
        trackContainerRef.current.scrollTo({
          top: scrollPosition,
          behavior: 'smooth',
        })
      }

      onArrowClick && onArrowClick(newPage)
    },
  }))

  const prevClick = () => {
    if (activePage <= 1) return
    const newPage = activePage - 1
    const firstIndexOnPage = (newPage - 1) * THUMBNAIL_PER_PAGE
    setActivePage(newPage)
    setSelectedIndex(firstIndexOnPage)

    if (trackContainerRef.current) {
      const scrollPosition = (newPage - 1) * (CARD_HEIGHT * THUMBNAIL_PER_PAGE)
      trackContainerRef.current.scrollTo({
        top: scrollPosition,
        behavior: 'smooth',
      })
    }

    onArrowClick && onArrowClick(newPage)
  }

  const nextClick = () => {
    if (activePage >= totalPages) return
    const newPage = activePage + 1
    const firstIndexOnPage = (newPage - 1) * THUMBNAIL_PER_PAGE
    setActivePage(newPage)
    setSelectedIndex(firstIndexOnPage)

    if (trackContainerRef.current) {
      const scrollPosition = (newPage - 1) * (CARD_HEIGHT * THUMBNAIL_PER_PAGE)
      trackContainerRef.current.scrollTo({
        top: scrollPosition,
        behavior: 'smooth',
      })
    }

    onArrowClick && onArrowClick(newPage)
  }

  const selectThumbnailHandler = (index) => {
    if (selectedIndex !== index) {
      setSelectedIndex(index)
    }
  }

  const renderSlide = (thumb, index) => {
    const isSelected = selectedIndex === index
    const ariaLabel =
      thumb.ariaLabel ||
      `View product ${thumb.mediaType}${
        thumb.mediaType === 'video' ? ', button' : ''
      }${isSelected ? ', selected,' : ''}`

    return (
      <VerticalCarouselSlideCard
        data-testid={`vertical-carousel-thumb-${index}`}
        key={index}
        isSelected={isSelected}
        id={`thumb${index}`}
        role="button"
        aria-pressed={isSelected}
        tabIndex="0"
        aria-label={ariaLabel}
        onMouseOver={() => selectThumbnailHandler(index)}
        onKeyDown={(e) => {
          if (getEventKey(e) === CANON_TO_EVENT_KEY.enter && thumb.mediaType === 'video') {
            onPlay && onPlay(index, thumb)
          }
        }}
        onClick={() =>
          thumb.mediaType === 'video' ? onPlay && onPlay(index, thumb) : null
        }
        onFocus={() => {
          const newPage = Math.ceil((index + 1) / THUMBNAIL_PER_PAGE)
          setActivePage(newPage)
          setSelectedIndex(index)

          if (trackContainerRef.current) {
            const scrollPosition = (newPage - 1) * (CARD_HEIGHT * THUMBNAIL_PER_PAGE)
            trackContainerRef.current.scrollTo({
              top: scrollPosition,
              behavior: 'smooth',
            })
          }

          onArrowClick && onArrowClick(newPage)
        }}
        {...(ariaHidden ? { 'aria-hidden': 'true' } : {})}
      >
        <div
          aria-hidden="true"
          style={{
            width: 70,
            height: 70,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {thumb.thumbnailNode ? (
            thumb.thumbnailNode
          ) : (
            <img
              src={thumb.src}
              alt={thumb.alt}
              title={thumb.title}
              aria-hidden="true"
              style={{ width: 70, height: 70 }}
            />
          )}
        </div>
        {thumb.mediaType === 'video' && (
          <PlayOverlayWrapper aria-hidden="true">
            <PlayOverlay isSelected={isSelected} />
            <PlayIconWrapper>
              <PlayIcon
                color="color_white"
                size={28}
              />
            </PlayIconWrapper>
          </PlayOverlayWrapper>
        )}
      </VerticalCarouselSlideCard>
    )
  }

  return (
    <VerticalCarouselWrapper
      {...rest}
      data-sui
    >
      {showControls && activePage > 1 && (
        <Arrow
          iconDirection="caret_up"
          direction="top"
          onClick={prevClick}
          left="22px"
          size="md"
          top="5%"
          showControls={showControls}
          role="button"
          tabIndex="0"
          aria-label="Show previous page of thumbnails"
          id={'Prev-Button'}
        />
      )}

      <VerticalCarouselTrackContainer
        data-testid="vertical-carousel-track-container"
        ref={trackContainerRef}
        onWheel={(e) => e.preventDefault()}
        onTouchMove={(e) => e.preventDefault()}
        onTouchStart={(e) => e.preventDefault()}
      >
        <VerticalCarouselTrack
          thumbnailsCount={thumbs.length}
          role="group"
          aria-label="Thumbnail carousel"
        >
          {thumbs.map(renderSlide)}
        </VerticalCarouselTrack>
      </VerticalCarouselTrackContainer>

      {showControls && activePage < totalPages && (
        <Arrow
          iconDirection="caret_down"
          direction="bottom"
          onClick={nextClick}
          left="22px"
          size="md"
          top="95%"
          showControls={showControls}
          role="button"
          tabIndex="0"
          aria-label="Show next page of thumbnails"
          id={'Next-Button'}
        />
      )}
    </VerticalCarouselWrapper>
  )
})

VerticalCarousel.propTypes = {
  initialPosition: PropTypes.number,
  thumbnails: PropTypes.arrayOf(
    PropTypes.shape({
      src: PropTypes.string,
      alt: PropTypes.string,
      title: PropTypes.string,
      ariaLabel: PropTypes.string,
      mediaType: PropTypes.string,
      thumbnailNode: PropTypes.node,
    })
  ).isRequired,
  onFocusChange: PropTypes.func,
  onPlay: PropTypes.func,
  onArrowClick: PropTypes.func,
  showControls: PropTypes.bool,
  customCSS: PropTypes.string,
  id: PropTypes.string,
  ariaHidden: PropTypes.bool,
}

export default VerticalCarousel
