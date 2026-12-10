import PropTypes from 'prop-types'
import React, { useState, useEffect, useCallback } from 'react'
import { AnimatedIcon } from './AnimatedIcon'
import { Circle } from './CircleIcon.styles'
import { Icon } from './Icon'

/** Component **/

export function CircleIcon({
  id = null,
  icon: IconComponent = null,
  /**
   * @deprecated Use the `icon` prop with a direct icon component instead.
   */
  name = null,
  size = 40,
  color = 'color_black',
  iconColor = null,
  invert = false,
  hover = false,
  shadow = false,
  customCSS = null,
  animation = null,
  stopAnimation = false,
}) {
  // state used to keep track of icon and circle colors as [icon, circle]
  const [colors, setColors] = useState(['', ''])
  const [swapped, setSwapped] = useState(false)

  // used to swap the two colors
  const swapColors = useCallback(() => {
    setSwapped(!swapped)
    setColors([colors[1], colors[0]])
  }, [colors, swapped])

  // useEffect to set original colors and respond if invert prop is sent
  useEffect(() => {
    const icon = (iconColor === 'color_t_white_900' || iconColor === 'transparent') ? 'color_white' : iconColor
    const circle = (color === 'color_t_white_900' || color === 'transparent') ? 'color_white' : color
    setColors([icon, circle])
    if (invert) setColors([circle, icon])
  }, [color, iconColor, invert])

  const renderedIcon = IconComponent ? (
    <IconComponent
      color={colors[0]}
      size={size}
    />
  ) : (
    <Icon
      name={name}
      color={colors[0]}
      size={size}
    />
  )

  return (
    <Circle
      size={size}
      color={colors[1]}
      name={name}
      iconColor={colors[0]}
      customCSS={customCSS}
      border={(color === 'color_t_white_900' && colors[1] === 'color_white') || (color === 'transparent' && colors[1] === 'color_white')}
      shadow={shadow}
      id={id}
      {...(hover && {
        onMouseEnter: swapColors,
        onMouseLeave: swapColors,
      })}
      data-sui
    >
      {animation != null ?
        <AnimatedIcon
          animation={animation}
          stopAnimation={stopAnimation}
        >
          {renderedIcon}
        </AnimatedIcon> :
        renderedIcon
      }
    </Circle>
  )
}



/** Props **/

CircleIcon.propTypes = {
  id: PropTypes.string,
  icon: PropTypes.elementType,
  /** @deprecated Use `icon` with a direct icon component instead. */
  name: PropTypes.string,
  size: PropTypes.number,
  color: PropTypes.string,
  iconColor: PropTypes.string,
  invert: PropTypes.bool,
  hover: PropTypes.bool,
  shadow: PropTypes.bool,
  customCSS: PropTypes.string,
  animation: PropTypes.oneOf(['spin', 'pulse', 'shake', 'bounce']),
  stopAnimation:PropTypes.bool,
}
