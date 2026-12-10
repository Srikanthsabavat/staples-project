import PropTypes from 'prop-types'
import React, { useState, useRef, useEffect } from 'react'
// import { timeoutMove } from './Swipe.config';

const MIN_SWIPE_DISTANCE = 30 // Minimum horizontal movement (in pixels) to trigger a swipe

export const Swipe = ({
  onSwipeForward = () => {},
  onSwipeBack = () => {},
  children,
}) => {
  const [swipeState, setSwipeState] = useState({
    swiping: false,
    start: { x: null, y: null },
    end: { x: null, y: null },
  })
  const timeoutRef = useRef(null)

  // Reset state and re-enable scroll.
  const resetSwipeState = () => {
    setSwipeState({
      swiping: false,
      start: { x: null, y: null },
      end: { x: null, y: null },
    })
  }

  // Determine if movement is primarily vertical.
  const verticalMove = (start, end) => {
    const xDelta = end.x - start.x
    const yDelta = end.y - start.y
    return Math.abs(yDelta) > Math.abs(xDelta)
  }

  const touchStart = (event) => {
    // Clear any pending timeouts
    clearTimeout(timeoutRef.current)
    const isTouch = event.type === 'touchstart'
    const clientX = isTouch ? event.touches[0].clientX : event.clientX
    const clientY = isTouch ? event.touches[0].clientY : event.clientY

    setSwipeState({
      swiping: false,
      start: { x: clientX, y: clientY },
      end: { x: null, y: null },
    })
  }

  const touchMove = (event) => {
    const isTouch = event.type === 'touchmove'
    const clientX = isTouch ? event.touches[0].clientX : event.clientX
    const clientY = isTouch ? event.touches[0].clientY : event.clientY
    setSwipeState(prevState => ({
      ...prevState,
      swiping: true,
      end: { x: clientX, y: clientY },
    }))
  }

  const touchEnd = () => {
    // Use a zero-delay timeout to ensure the last move is processed.
    setTimeout(() => {
      const { start, end, swiping } = swipeState
      if (!swiping || start.x == null || end.x == null) {
        resetSwipeState()
        return
      }
      const xDelta = start.x - end.x
      // Trigger swipe only if the movement is horizontal and exceeds threshold.
      if (!verticalMove(start, end) && Math.abs(xDelta) >= MIN_SWIPE_DISTANCE) {
        if (xDelta > 0) {
          onSwipeForward()
        } else {
          onSwipeBack()
        }
      }
      resetSwipeState()
    }, 0)
  }

  const touchCancel = () => {
    clearTimeout(timeoutRef.current)
    resetSwipeState()
  }

  // Global mouseup listener: if the mouse is released anywhere, finalize the swipe.
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (swipeState.swiping) {
        touchEnd()
      }
    }

    window.addEventListener('mouseup', handleGlobalMouseUp)
    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [swipeState.swiping])

  return (
    <div
      data-sui
      role="presentation"
      onTouchStart={touchStart}
      onTouchMove={touchMove}
      onTouchEnd={touchEnd}
      onTouchCancel={touchCancel}
      onMouseDown={touchStart}
      onMouseMove={touchMove}
      onMouseUp={touchEnd}
      onMouseLeave={touchCancel} // Cancel swipe if pointer leaves the element
      className="swipeable"
    >
      {children}
    </div>
  )
}

Swipe.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
  onSwipeForward: PropTypes.func,
  onSwipeBack: PropTypes.func,
}

export default Swipe
