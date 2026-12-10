import PropTypes from 'prop-types'
import React from 'react'
import { StyledBadge } from './CustomBadge.styles'

/** Component **/

export function CustomBadge({
  size = 'lg',
  title = null,
  customCSS = null,
  id = 'Badge',
  badgeStyle = 'outline',
  color = 'red',
  children = 'Badges',
  ...rest
}) {

  const lineHeight = {
    lg: 20,
    sm: 16,
  }[size]
  return (
    <StyledBadge
      {...(title && {
        'aria-label': `This item is ${title}.`,
        title,
      })}
      customCSS={customCSS}
      id={id}
      style={{ lineHeight: `${lineHeight}px` }}
      size={size}
      badgeStyle={badgeStyle}
      color={color}
      {...rest}
      data-sui
    >
      {children}
    </StyledBadge>
  )
}



CustomBadge.propTypes = {
  badgeStyle: PropTypes.oneOf(['solid', 'outline']),
  color: PropTypes.string,
  title: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'lg']),
  children: PropTypes.string.isRequired,
  customCSS: PropTypes.string,
  id: PropTypes.string,
}
