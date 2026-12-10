import PropTypes from 'prop-types'
import React from 'react'
import { StyledBadge } from './Badge.styles'

/** Component **/

export function Badge({
  size = 'lg',
  title = null,
  type = 'price',
  children,
  customCSS = null,
  id = '',
  ...rest
}) {

  const heights = {
    lg: 28,
    sm: 22,
  }[size]

  return (
    <StyledBadge
      {...(title && {
        'aria-label': `This item is ${title}.`,
        title,
      })}
      customCSS={customCSS}
      id={id}
      style={{ height: `${heights}px` }}
      size={size}
      type={type}
      {...rest}
      data-sui
    >
      {children}
    </StyledBadge>
  )
}

// constant
export const badgeTypes = [
  'product',
  'stock',
  'price',
  'primary',
  'premium',
  'select',
  'new',
  'sale',
  'contract',
  'ars',
]

Badge.propTypes = {
  type: PropTypes.oneOf(badgeTypes),
  title: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'lg']),
  children: PropTypes.string.isRequired,
  customCSS: PropTypes.string,
  id: PropTypes.string,
}