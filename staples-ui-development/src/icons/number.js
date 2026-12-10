import PropTypes from 'prop-types'
import React from 'react'
import { AnimatedIcon } from '../components/Icon/AnimatedIcon'
import { Number, NumberWrapper } from '../components/Icon/Icon.styles'

// This text-based icon has no SVG definition to generate.
export function NumberIcon({ children = 0, color = 'color_icon_primary', size = 40, title = null, animation = null, stopAnimation = false, ...rest }) {
  const icon = (
    <NumberWrapper
      {...rest}
      {...(title ? { role: 'img', 'aria-label': title } : {})}
      data-sui
    >
      <Number
        color={color}
        size={size}
        aria-label={title ? undefined : `average rating: ${children}`}
        aria-hidden={title ? true : undefined}
      >
        {children}
      </Number>
    </NumberWrapper>
  )

  return animation == null ? icon : (
    <AnimatedIcon
      data-sui
      animation={animation}
      stopAnimation={stopAnimation}
    >
      {icon}
    </AnimatedIcon>
  )
}

NumberIcon.displayName = 'NumberIcon'
NumberIcon.propTypes = {
  children: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  color: PropTypes.string,
  size: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  title: PropTypes.string,
  animation: PropTypes.oneOf(['spin', 'pulse', 'shake', 'bounce']),
  stopAnimation: PropTypes.bool,
}

export default NumberIcon
