import PropTypes from 'prop-types'
import React from 'react'
import { CarouselTitleContainer } from './CarouselTitle.styles'

export function CarouselTitle({
  children = null,
  align = 'left',
  direction = 'row',
  text = '',
  size = 'lg',
  customCSS = null,
  id = '',
  ...rest
}) {

  return (
    <CarouselTitleContainer
      id={id}
      customCSS={customCSS}
      align={align}
      direction={direction}
      size={size}
      {...rest}
      data-sui
    >
      <h2>{text}</h2>
      {children}
    </CarouselTitleContainer>
  )
}

CarouselTitle.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  align: PropTypes.oneOf(['left', 'center', 'right']),
  direction: PropTypes.oneOf(['row', 'column']),
  text: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'lg']),
  customCSS: PropTypes.string,
  id: PropTypes.string,
}
