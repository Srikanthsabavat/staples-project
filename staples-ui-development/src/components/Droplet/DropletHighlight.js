import PropTypes from 'prop-types'
import React from 'react'
import { Droplet } from './Droplet'
import {
  Highlight, Title, TextAlign,
} from './Droplet.styles'

/** Component **/

export function DropletHighlight({
  color = 'black',
  number = 1,
  size = 'md',
  yieldType = null,
  pages = null,
  direction = 'vertical',
  ariaLabel = '',
  customCSS = null,
  ...props
}) {
  return (
    <Highlight
      {...props}
      data-sui
      direction={direction}
      customCSS={customCSS}
    >
      <Droplet
        {...props}
        size={size === 'sm' ? 48 : 64}
        color={color}
        ariaLabel={ariaLabel}
        number={number}
        customCSS={customCSS}
        badge={number}
      />
      <Title
        {...props}
        direction={direction}
        size={size}
      >{color.charAt(0).toUpperCase() + color.slice(1)}</Title>
      {yieldType ? <TextAlign
        direction={direction}
        size={size}
        {...props}
      >{yieldType}</TextAlign> : null}
      {pages ? <TextAlign
        direction={direction}
        size={size}
        {...props}
      >{pages} pages</TextAlign> : null}
    </Highlight>
  )
}

DropletHighlight.propTypes = {
  color: PropTypes.string,
  number: PropTypes.number,
  size: PropTypes.oneOf(['sm', 'md']),
  yieldType: PropTypes.string,
  pages: PropTypes.string,
  direction: PropTypes.oneOf(['vertical', 'horizontal']),
  ariaLabel: PropTypes.string,
  customCSS: PropTypes.string,
}