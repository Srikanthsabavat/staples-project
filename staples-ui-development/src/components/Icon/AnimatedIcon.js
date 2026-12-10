import PropTypes from 'prop-types'
import React, { useEffect, useState } from 'react'
import { AnimatedWrapper } from './AnimatedIcon.styles'

export function AnimatedIcon({
  children,
  animation = 'shake',
  stopAnimation = false,
  id = 'animated-icon',
  ...rest
}) {
  const [currentAnimation, setCurrentAnimation] = useState(animation)

  useEffect(() => {
    setCurrentAnimation(animation)
  }, [animation])

  useEffect(() => {
    if (stopAnimation)
      setCurrentAnimation(null)
    else
      setCurrentAnimation(animation)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stopAnimation])

  return (
    <AnimatedWrapper
      animation={currentAnimation}
      id={id}
      {...rest}
      data-sui
    >
      { children }
    </AnimatedWrapper>
  )
}

AnimatedIcon.propTypes = {
  animation: PropTypes.oneOf(['spin', 'pulse', 'shake', 'bounce']),
  stopAnimation:PropTypes.bool,
  id: PropTypes.string,
}
