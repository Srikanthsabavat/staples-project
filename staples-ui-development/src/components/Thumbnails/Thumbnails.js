import PropTypes from 'prop-types'
import React, { useState, useEffect, useId } from 'react'
import { ThumbnailContainer, Thumb } from './Thumbnails.styles'

export function Thumbnails({
  children = null,
  customCSS = null,
  id = '',
  orientation = 'landscape',
  onSelect = () => {},
  layers = 2,
  thumbHeight = 90,
  thumbWidth = 90,
  ...props
}) {
  const [active, setActive] = useState(0)
  const instanceId = useId()
  const thumbnails = React.Children.toArray(children)
  const numThumbs = thumbnails.length

  useEffect(() => {
    onSelect(active)
  }, [active, onSelect])

  return (
    <ThumbnailContainer
      id={id || `thumbnails-${instanceId}`}
      role="group"
      aria-label={`Thumbnails, ${numThumbs} items`}
      num={numThumbs}
      orientation={orientation}
      layers={layers}
      thumbHeight={thumbHeight}
      thumbWidth={thumbWidth}
      customCSS={customCSS}
      {...props}
      data-sui
    >
      {thumbnails.map((thumb, index) => (
        <Thumb
          role="button"
          tabIndex={0}
          aria-label={`Show ${thumb.props?.alt || 'image'}, ${index + 1} of ${numThumbs}`}
          aria-pressed={active === index}
          id={`thumb-${instanceId}-${index}`}
          data-testid={`thumb-${index}`}
          thumbHeight={thumbHeight}
          thumbWidth={thumbWidth}
          key={index}
          active={active === index}
          onClick={() => setActive(index)}
          onKeyDown={(event) => {
            if (event.target === event.currentTarget && ['Enter', ' ', 'Spacebar'].includes(event.key)) {
              event.preventDefault()
              setActive(index)
            }
          }}
        >
          {thumb}
        </Thumb>
      ))}
    </ThumbnailContainer>)
}

Thumbnails.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  customCSS: PropTypes.string,
  id: PropTypes.string,
  orientation: PropTypes.oneOf(['portrait', 'landscape']),
  onSelect: PropTypes.func,
  layers: PropTypes.oneOf([1, 2, 3]),
  thumbHeight: PropTypes.number,
  thumbWidth: PropTypes.number,
}
