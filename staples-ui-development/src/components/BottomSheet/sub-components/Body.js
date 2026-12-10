import PropTypes from 'prop-types'
import React, { useEffect, useRef } from 'react'
import { Body as StyledBody } from '../BottomSheet.styles'

const Body = ({ children, customCSS, scrollEndCallback }) => {
  const bodyRef = useRef()
  useEffect(() => {
    const body = bodyRef.current
    const THRESHOLD = 1 // px
    const scrollHandler = (e) => {
      const { scrollHeight, scrollTop, offsetHeight } = e.target
      if (scrollHeight - (offsetHeight + scrollTop) <= THRESHOLD) {
        scrollEndCallback(e)
      }
    }
    body.addEventListener('scroll', scrollHandler)
    return () => {
      body.removeEventListener('scroll', scrollHandler)
    }
  }, [scrollEndCallback, bodyRef] )
  return <StyledBody
    data-sui
    ref={bodyRef}
    customCSS={customCSS}
    data-testid="body-root"
  >{children}</StyledBody>
}

Body.propTypes = {
  children: PropTypes.node.isRequired,
  customCSS: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  scrollEndCallback: PropTypes.func,
}

export default Body
