// DEPRECATED

import PropTypes from 'prop-types'
import React from 'react'
import { BaseCarousel } from './common/BaseCarousel/BaseCarousel'
import { ItemCarousel } from './sub-components'

export function Carousel({
  children = null,
  dots = true,
  tilesPerPage = 5,
  size = 'lg',
  showControls = true,
  customCSS = null,
  id = '',
  backgroundColor = null,
  title = null,
  onArrowClick = () => { },
  ...rest
}) {
  return (
    <>
      <BaseCarousel
        thumbnails={children}
        cardBreadth={228}
        dots={dots}
        size={size}
        id={id}
        tilesPerPage={tilesPerPage}
        showControls={showControls}
        customCSS={customCSS}
        backgroundColor={backgroundColor}
        title={title}
        onArrowClick={onArrowClick}
        type="carousel"
        {...rest}
      >
        <ItemCarousel data-comp="item-carousel">{children}</ItemCarousel>
      </BaseCarousel>
    </>
  )
}

Carousel.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  dots: PropTypes.bool,
  tilesPerPage: PropTypes.oneOf([1, 2, 3, 4, 5, 6, 7]),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  showControls: PropTypes.bool,
  customCSS: PropTypes.string,
  id: PropTypes.string,
  backgroundColor: PropTypes.string,
  title: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  onArrowClick: PropTypes.func,
}
