import PropTypes from 'prop-types'
import React from 'react'
import { AnimatedIcon } from './AnimatedIcon'
import { Icon } from './Icon'
import { Badge, BadgeContainer } from './Icon.styles'

/** Component **/
export function QuantityBadge({
  children = '0',
  color = 'background_brand',
  size = 'sm',
  icon = null,
  /**
   * @deprecated Set the color on the rendered `icon` instead.
   */
  iconColor = 'color_icon_primary',
  /**
   * @deprecated Use the `icon` prop with a rendered direct icon instead.
   */
  name,
  customCSS = null,
  ariaLabel = 'Quantity Badge',
  /**
   * @deprecated Set animation on the rendered `icon` instead.
   */
  animation = null,
  /**
   * @deprecated Set stopAnimation on the rendered `icon` instead.
   */
  stopAnimation = false,
}) {
  const renderedIcon = icon || <Icon
    name={name}
    color={iconColor}
    size={size === 'md' ? 24 : 20}
  />

  return (
    <BadgeContainer
      data-sui
      customCSS={customCSS}
      tabIndex={0}
      role="img"
      aria-label={ariaLabel}
    >
      <Badge
        dot={children === ''}
        color={color}
        size={size}
        aria-hidden="true"
      >
        <span>{children}</span>
      </Badge>
      {animation && !icon ?
        <AnimatedIcon
          animation={animation}
          stopAnimation={stopAnimation}
        >
          {renderedIcon}
        </AnimatedIcon> :
        renderedIcon
      }
    </BadgeContainer>
  )
}

/** Props **/

QuantityBadge.propTypes = {
  color: PropTypes.string,
  icon: PropTypes.element,
  /** @deprecated Set the color on `icon` instead. */
  iconColor: PropTypes.string,
  /** @deprecated Use `icon` with a rendered direct icon instead. */
  name: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'md']),
  children: PropTypes.string,
  customCSS: PropTypes.string,
  ariaLabel: PropTypes.string,
  /** @deprecated Set animation on `icon` instead. */
  animation: PropTypes.oneOf(['spin', 'pulse', 'shake', 'bounce']),
  /** @deprecated Set stopAnimation on `icon` instead. */
  stopAnimation:PropTypes.bool,
}
