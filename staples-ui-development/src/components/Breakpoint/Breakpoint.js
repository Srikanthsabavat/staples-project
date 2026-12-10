import PropTypes from 'prop-types'
import { useState, useEffect, useRef } from 'react'
import { checkWindow, getBreakpoint, getInitialBreakpoint } from '../../utility/helpers'

/** Component **/

export function Breakpoint({
  onBreakpointChange = () => { },
  onResize = () => { },
}) {
  const [breakpoint, setBreakpoint] = useState(getInitialBreakpoint())
  const resizeTimeout = useRef(null)

  useEffect(() => {
    const width = window.innerWidth
    const currBreakpoint = getBreakpoint()
    onBreakpointChange(currBreakpoint)
    onResize(width)
    if (checkWindow()) window.addEventListener('resize', resizeThrottler, false)
    return () => {
      if (checkWindow()) window.removeEventListener('resize', resizeThrottler, false)
      if (resizeTimeout.current) {
        clearTimeout(resizeTimeout.current)
        resizeTimeout.current = null
      }
    }
  })

  const handleResize = () => {
    if (checkWindow()) {
      const width = window.innerWidth
      const currBreakpoint = getBreakpoint()
      // Only notify consumers if the breakpoint changes
      if (breakpoint !== currBreakpoint && onBreakpointChange) {
        setBreakpoint(currBreakpoint)
        onBreakpointChange(currBreakpoint)
      }
      if (onResize) {
        onResize(width)
      }
    }
  }

  const resizeThrottler = () => {
    if (!resizeTimeout.current) {
      resizeTimeout.current = setTimeout(() => {
        resizeTimeout.current = null
        handleResize()
      }, TIMEOUT_TIMER)
    }
  }

  return null
}

/** Constants **/

const TIMEOUT_TIMER = 250

Breakpoint.propTypes = {
  onBreakpointChange: PropTypes.func, //send breakpoint as parameter to callback
  onResize: PropTypes.func, //on all resizes, send window size as parameter
}
