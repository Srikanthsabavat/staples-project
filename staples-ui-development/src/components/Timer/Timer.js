import PropTypes from 'prop-types'
import React, { useEffect, useRef, useState } from 'react'
import { checkWindow } from '../../utility/helpers'
import { StyledTimer } from './Timer.styles'

export function Timer({
  customCSS = '',
  size = 100,
  stroke = 5,
  start = false,
  duration = 5000,
  endCallback = () => { },
  id = '',
}) {
  const [count, setCount] = useState(0)
  const requestRef = useRef()
  const previousTimeRef = useRef()

  const animate = (time) => {
    if (previousTimeRef.current !== undefined) {
      const deltaTime = time - previousTimeRef.current
      setCount((prevCount) => prevCount + deltaTime)
    }
    previousTimeRef.current = time
    requestRef.current = requestAnimationFrame(animate)
  }

  useEffect(() => {
    if (start && checkWindow()) {
      requestRef.current = requestAnimationFrame(animate)
    }
    return () => cancelAnimationFrame(requestRef.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start])

  useEffect(() => {
    if (count >= duration) {
      endCallback && endCallback()
      cancelAnimationFrame(requestRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count])

  const radius = size / 2
  const marginRadius = radius - stroke * 2
  const circumference = marginRadius * 2 * Math.PI
  const progress = count / duration
  const strokeDashoffset = circumference - progress * circumference
  return (
    <StyledTimer
      data-sui
      id={id}
      customCSS={customCSS}
      size={size}
    >
      <circle
        strokeDasharray={`${circumference} ${circumference}`}
        style={{ strokeDashoffset }}
        strokeWidth={stroke}
        r={marginRadius}
        cx={radius}
        cy={radius}
      />
    </StyledTimer>
  )
}


Timer.propTypes = {
  customCSS: PropTypes.string,
  size: PropTypes.number,
  stroke: PropTypes.number,
  start: PropTypes.bool,
  duration: PropTypes.number,
  endCallback: PropTypes.func,
  id: PropTypes.string,
}
