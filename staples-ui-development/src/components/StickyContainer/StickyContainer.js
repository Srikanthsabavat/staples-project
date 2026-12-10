import PropTypes from 'prop-types'
import React, { useEffect, useState, useRef } from 'react'
import { checkWindow } from '../../utility/helpers'
import { StyledContainer, Spacer } from './StickyContainer.styles'

/** Component **/

export function StickyContainer({
  stickToAbove = true,
  stickToBelow = false,
  topMargin = 0,
  bottomMargin = 0,
  backgroundColor = 'background_primary',
  children = null,
  id = null,
  customCSS = null,
  boxShadow = false,
  height = '',
  ...props
}) {
  const [fixed, setFixed] = useState(false)
  const [seen, setSeen] = useState(false)
  const [direction, setDirection] = useState('down')
  const [isIntersecting, setIsIntersecting] = useState(false)
  const stickyRef = useRef()
  const spacerRef = useRef()

  useEffect(() => {
    if (checkWindow() && spacerRef && spacerRef.current) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          let currentY = entry?.boundingClientRect?.y
          let previousY = 0
          setIsIntersecting(entry?.isIntersecting)

          if (!seen && entry?.isIntersecting) {
            setSeen(true)
          }

          if (previousY > currentY) {
            setDirection('down')
          } else {
            setDirection('up')
          }

          if (stickToAbove && stickToBelow) {
            if (previousY < currentY) {
              setFixed(false)
            }
            if (seen && !entry?.isIntersecting) {
              setFixed(true)
            }
          } else if (stickToAbove) {
            if (previousY < currentY) {
              setFixed(false)
            } else if (!entry?.isIntersecting) {
              setFixed(true)
            }
          } else if (stickToBelow) {
            if (previousY > currentY) {
              if (entry?.isIntersecting) {
                setFixed(false)
              }
            } else if (seen && !entry?.isIntersecting) {
              setFixed(true)
            } else {
              setFixed(false)
            }
          }
        },
        {
          threshold: 1.0,
          rootMargin: '',
        }
      )
      observer.observe(spacerRef.current)

      return () => {

        if (spacerRef.current) {
          // eslint-disable-next-line react-hooks/exhaustive-deps
          observer.unobserve(spacerRef.current)
        }
        observer.disconnect()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isIntersecting])

  return (
    <>
      <Spacer
        data-sui
        ref={spacerRef}
        height={height}
        fixed={fixed}
      >
        <StyledContainer
          ref={stickyRef}
          fixed={fixed}
          direction={direction}
          stickToAbove={stickToAbove}
          stickToBelow={stickToBelow}
          topMargin={topMargin}
          bottomMargin={bottomMargin}
          backgroundColor={backgroundColor}
          id={id}
          customCSS={customCSS}
          boxShadow={boxShadow}
          {...props}
        >
          {children}
        </StyledContainer>
      </Spacer>
    </>
  )
}


StickyContainer.propTypes = {
  stickToAbove: PropTypes.bool,
  stickToBelow: PropTypes.bool,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  height: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.string,
  ]),
  topMargin: PropTypes.number,
  bottomMargin: PropTypes.number,
  backgroundColor: PropTypes.string,
  id: PropTypes.string,
  customCSS: PropTypes.string,
  boxShadow: PropTypes.bool,
}
