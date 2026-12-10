import PropTypes from 'prop-types'
import React, { useState } from 'react'
import { getInitialBreakpoint } from '../../utility/helpers'
import { CustomProvider } from '../../utility/useCustomContext'
import { Breakpoint } from '../Breakpoint/Breakpoint'
import { BaseCarousel } from './common/BaseCarousel/BaseCarousel'
import { HorizontalCarousel } from './HorizontalCarousel'
import { ImageCarousel } from './sub-components'
import {
  Container,
  Title,
  Wrapper,
  ContentWrapper,
  HorizontalWrapper,
  Pages,
} from './ThumbNailCarousel.styles'

export const ThumbNailCarousel = ({
  title = '',
  thumbnails = [],
  children = null,
  dots = true,
  size = 'lg',
  showControls = true,
  id = 'thumbnail-carousel-0',
  customCSS = null,
  onArrowClick = () => { },
}) => {

  const [selectedIndex, setSelectedIndex] = useState(0)
  const [currentBreakpoint, setCurrentBreakpoint] = useState(
    getInitialBreakpoint()
  )

  const tabIndex = 0

  const breakpointCallback = (breakpoint) => {
    if (currentBreakpoint !== breakpoint) {
      setCurrentBreakpoint(breakpoint)
    }
  }

  const nextClick = () => {
    const nextSlideIndex =
      thumbnails.length - 1 === selectedIndex ? 0 : selectedIndex + 1
    setSelectedIndex(nextSlideIndex)
    if (onArrowClick) {
      onArrowClick(nextSlideIndex)
    }
  }

  const prevClick = () => {
    const prevSlideIndex =
      selectedIndex === 0 ? thumbnails.length - 1 : selectedIndex - 1
    setSelectedIndex(prevSlideIndex)
    if (onArrowClick) {
      onArrowClick(prevSlideIndex)
    }
  }

  const selectedThumbnail = (thumbIndex) => {
    setSelectedIndex(thumbIndex)
  }
  return (
    <CustomProvider
      value={{
        currentBreakpoint,
        prevClick,
        nextClick,
        dots,
        showControls,
        thumbnails,
        selectedIndex,
        setSelectedIndex,
        size,
        tabIndex,
      }}
    >
      <Container
        data-sui
        id={id}
        customCSS={customCSS}
      >
        <Title breakpoint={currentBreakpoint}>{title}</Title>
        <Wrapper breakpoint={currentBreakpoint}>
          <ImageCarousel />
          <ContentWrapper breakpoint={currentBreakpoint}>
            {children}
          </ContentWrapper>
          <HorizontalWrapper breakpoint={currentBreakpoint}>
            <Pages>
              {selectedIndex + 1} of {thumbnails.length}
            </Pages>
            <BaseCarousel
              onArrowClick={onArrowClick || ''}
              thumbnails={thumbnails}
              cardBreadth={106}
              showControls={showControls}
              size={size}
              dots={dots}
              type="thumbnail"
            >
              <HorizontalCarousel
                selectedCard={selectedIndex}
                selectThumbCallback={selectedThumbnail}
              />
            </BaseCarousel>
          </HorizontalWrapper>
        </Wrapper>

        <Breakpoint onBreakpointChange={breakpointCallback} />
      </Container>
    </CustomProvider>
  )
}

ThumbNailCarousel.propTypes = {
  title: PropTypes.string,
  thumbnails: PropTypes.array,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  dots: PropTypes.bool,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  showControls: PropTypes.bool,
  id: PropTypes.string,
  customCSS: PropTypes.string,
  onArrowClick: PropTypes.func,
}
