import React from 'react'
import { useCustomContext, CustomContext } from '../../../utility/useCustomContext'
import { Arrow } from '../common/Arrow/Arrow'
import { ImageCarouselWrapper } from '../ThumbNailCarousel.styles'


export const ImageCarousel = () => {
  const { currentBreakpoint, prevClick, nextClick, thumbnails, selectedIndex, size, showControls, tabIndex } = useCustomContext(CustomContext)
  return(
    <ImageCarouselWrapper
      data-sui
      breakpoint={currentBreakpoint}
    >
      <Arrow
        direction="left"
        onClick={prevClick}
        size={size}
        left="3px"
        showControls={showControls}
        tabIndex={tabIndex}
      />
      <img
        src={thumbnails[selectedIndex].url}
        alt={thumbnails[selectedIndex].alt}
      />
      <Arrow
        direction="right"
        onClick={nextClick}
        size={size}
        right="3px"
        showControls={showControls}
        tabIndex={tabIndex}
      />
    </ImageCarouselWrapper>
  )
}