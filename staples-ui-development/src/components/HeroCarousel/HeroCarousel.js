import PropTypes from 'prop-types'
import React, { useState, useEffect, useRef } from 'react'
import PauseIcon from '../../icons/pause'
import PlayIcon from '../../icons/play'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../utility/helpers'
import { Breakpoint } from '../Breakpoint/Breakpoint'
import { Arrow } from '../Carousel/common/Arrow/Arrow'
import { Timer } from '../Timer/Timer'
import {
  transitions,
  transitionTime,
  getInitialBreakpoint,
} from './HeroCarousel.config'
import {
  HeroContainer,
  HeroContent,
  HeroControls,
  HeroControlsParent,
  HeroDots,
  HeroDotTimer,
  HeroParent,
  HeroViewport,
  PlayAction,
} from './HeroCarousel.styles'

export const HeroCarousel = ({
  lazyLoad = false,
  timerAction = false,
  slideCallback = () => { },
  id = null,
  className = null,
  size = 'lg',
  transitionDelay = 5000,
  showArrows = true,
  customCSS = null,
  type = 'standard',
  height = '',
  children,
}) => {

  // state
  const [animationBuffer, setAnimationBuffer] = useState(null)
  const [animationState, setAnimationState] = useState({
    position: 0,
    marginLeft: 0,
    transition: transitions.instant,
    play: timerAction,
    clicked: false,
  })
  const [carouselInfo, setCarouselInfo] = useState({
    cardWidth: 0,
    clickType: null,
    isFocussed: false,
  })
  const [breakpoint, setBreakpoint] = useState(getInitialBreakpoint())

  // refs
  const breakpointRef = useRef(getInitialBreakpoint())
  const heroParent = useRef(null)
  const cards = useRef([])
  const scrollLeft = useRef(null)
  const scrollRight = useRef(null)
  const playButtonRef = useRef(null)

  const playCarousel = (play) => {
    setAnimationState({
      ...animationState,
      play: play,
      clicked: true,
    })
  }

  const clearBuffer = () => {
    if (animationBuffer) clearTimeout(animationBuffer)
  }

  const firstToLast = () => {
    const { cardWidth } = carouselInfo
    const numCards = children.length
    const currentWidth = cardWidth || 0
    // jump to appended tile at the end
    setAnimationState({
      ...animationState,
      transition: transitions.instant,
      marginLeft: -(numCards * currentWidth),
    })

    // this buffer allows second set state to chain
    setAnimationBuffer(
      setTimeout(() => {
        // move left to last tile
        setAnimationState({
          ...animationState,
          position: numCards - 1,
          marginLeft: -((numCards - 1) * currentWidth),
          transition: transitions.standard,
        })
      }, 300)
    )
    slideCallback(children.length - 1)
    clearBuffer()
  }

  const moveLeft = () => {
    clearBuffer()
    const { position } = animationState
    const { cardWidth } = carouselInfo
    const currentPosition = position - 1
    const currentWidth = cardWidth || 0

    if (position === 0) {
      firstToLast()
    } else {
      setAnimationState({
        ...animationState,
        position: currentPosition,
        marginLeft: -(currentPosition * currentWidth),
        transition: transitions.standard,
      })
      clearBuffer()
      slideCallback(currentPosition)
    }
  }

  const lastToFirst = () => {
    const { cardWidth } = carouselInfo
    const currentWidth = cardWidth || 0

    // animate from last to first tile by moving right
    setAnimationState({
      ...animationState,
      marginLeft: -(children.length * currentWidth),
      transition: transitions.standard,
    })
    // after animation change position with no transition to last tile
    setAnimationBuffer(
      setTimeout(() => {
        // move left to last tile
        setAnimationState({
          ...animationState,
          position: 0,
          transition: transitions.instant,
          marginLeft: 0,
        })
        slideCallback(0)
      }, transitionTime)
    )
    clearBuffer()
  }

  const moveRight = () => {
    clearBuffer()
    const { position } = animationState
    const { cardWidth } = carouselInfo
    const currentPosition = position + 1
    const currentWidth = cardWidth || 0
    if (currentPosition === children.length) {
      lastToFirst()
    } else {
      setAnimationState({
        ...animationState,
        position: currentPosition,
        marginLeft: -(currentPosition * currentWidth),
        transition: transitions.standard,
      })
      clearBuffer()
      slideCallback(currentPosition)
    }
  }

  const moveToPosition = (e, dotPosition) => {
    const { position } = animationState
    const { cardWidth } = carouselInfo
    const currentWidth = cardWidth || 0
    if (dotPosition !== position) {
      setAnimationState({
        ...animationState,
        position: dotPosition,
        marginLeft: -(dotPosition * currentWidth),
        transition: transitions.standard,
      })
      slideCallback(dotPosition)
      cards.current[dotPosition].focus({ preventScroll: true })
    }
  }

  const keyPressed = (index, e) => {
    if (getEventKey(e) === CANON_TO_EVENT_KEY.left) {
      moveLeft()
    } else if (getEventKey(e) === CANON_TO_EVENT_KEY.right) {
      moveRight()
    } else if (getEventKey(e) === CANON_TO_EVENT_KEY.down) {
      e.preventDefault()
      playButtonRef.current.focus()
    }
  }

  const keyPressHandler = (e, element, index) => {
    if (getEventKey(e) === CANON_TO_EVENT_KEY.tab) {
      setAnimationState({
        ...animationState,
        clickType: e.type,
      })
    }
    if (getEventKey(e) === CANON_TO_EVENT_KEY.enter || getEventKey(e) === CANON_TO_EVENT_KEY.space) {
      e.preventDefault()
      if (element === 'play' && getEventKey(e) !== 32) {
        playCarousel(!animationState.play)
      } else if (element === 'dot') {
        moveToPosition(e, index)
      }
    } else if (getEventKey(e) === CANON_TO_EVENT_KEY.up) {
      e.preventDefault()
      cards.current[animationState.position].focus()
    }
  }

  const breakpointCallback = (newBreakpoint) => {
    if (
      heroParent.current &&
      carouselInfo.cardWidth !== heroParent.current.offsetWidth
    ) {
      // to update width of slider on resize. not requre
      const cardWidth = heroParent.current.offsetWidth
      setCarouselInfo({ ...carouselInfo, cardWidth })
    }
    if (newBreakpoint !== breakpoint) {
      setBreakpoint(newBreakpoint)
    }
  }

  useEffect(() => {
    slideCallback(children.length - 1)
  }, [animationState, children.length, slideCallback])

  useEffect(() => {
    setAnimationState({ ...animationState, play: timerAction })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerAction])

  useEffect(() => {
    if (breakpoint && breakpointRef.current !== breakpoint) {
      setBreakpoint(breakpointRef.current)
    }

    if (carouselInfo.cardWidth === 0 && heroParent.current) {
      const cardWidth = heroParent.current.offsetWidth
      setCarouselInfo({ ...carouselInfo, cardWidth })
    }
    return clearBuffer
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return Array.isArray(children) && children.length > 1 ? (
    <>
      <HeroParent
        data-sui
        role="region"
        ref={heroParent}
        id={id}
        customCSS={customCSS}
        className={className}
        aria-label={`List, ${children.length} items`}
        height={height}
      >
        <HeroViewport size={size}>
          {Array.isArray(children) && size !== 'sm' && showArrows && (
            <div className="left">
              <div ref={scrollLeft}>
                <Arrow
                  direction="left"
                  onClick={moveLeft}
                />
              </div>
            </div>
          )}

          <HeroContainer
            style={{
              marginLeft: `${animationState.marginLeft}px`,
              transition: animationState.transition,
              width: `${type === 'standard'
                  ? `${(children.length + 1) * carouselInfo.cardWidth}px`
                  : `${100 * (children.length + 1)}%`
                }`,
            }}
            aria-atomic="false"
          >
            {React.Children.toArray(children).map((item, index) => (
              <HeroContent
                ref={(ele) => {
                  cards.current[index] = ele
                }}
                onFocus={() => { }}
                onBlur={() => {
                  setCarouselInfo({ ...carouselInfo, isFocussed: false })
                }}
                onMouseOver={() =>
                  animationState.play &&
                  setAnimationState({
                    ...animationState,
                    play: false,
                    clicked: false,
                  })
                }
                onMouseLeave={() =>
                  !animationState.clicked &&
                  setAnimationState({
                    ...animationState,
                    play: true,
                    clicked: false,
                  })
                }
                hideEle={animationState.position !== index}
                borderEle={
                  animationState.position === index && carouselInfo.isFocussed
                }
                role="group"
                aria-live="off"
                aria-label={
                  item.props && (item.props.ariaLabel || item.props['aria-label'])
                    ? item.props.ariaLabel || item.props['aria-label']
                    : ''
                }
                onKeyDown={(e) => keyPressed(index, e)}
                tabIndex={animationState.position === index ? '0' : '-1'}
                key={
                  item.props && item.props.carouselKey
                    ? item.props.carouselKey
                    : index
                }
              >
                {lazyLoad ? animationState.position === index && item : item}
              </HeroContent>
            ))}
            <HeroContent
              hideEle
              aria-hidden
              key={-1}
              tabIndex="-1"
            >
              {children[0]}
            </HeroContent>
          </HeroContainer>
          {Array.isArray(children) && size !== 'sm' && showArrows && (
            <div className="right">
              <div ref={scrollRight}>
                <Arrow
                  direction="right"
                  onClick={moveRight}
                />
              </div>
            </div>
          )}
        </HeroViewport>
        <HeroControlsParent aria-hidden>
          <HeroControls aria-label="Panel group">
            <PlayAction
              ref={playButtonRef}
              role="button"
              tabIndex="0"
              aria-label={
                animationState.play
                  ? 'Pause slide animation, Button'
                  : 'Play slide animation, Button'
              }
              onClick={() => playCarousel(!animationState.play)}
              onKeyDown={(e) => keyPressHandler(e, 'play')}
            >
              {animationState.play ? (
                <PauseIcon
                  color="color_white"
                  size={12}
                />
              ) : (
                <PlayIcon
                  color="color_white"
                  size={12}
                />
              )}
            </PlayAction>
            {React.Children.toArray(children).map((dot, index) => (
              <HeroDots
                active={animationState.position === index}
                key={`dot_${index}`}
                tabIndex="0"
                index={index}
                aria-label={`Slide ${index + 1} of ${children.length}, button`}
                onClick={(e) => moveToPosition(e, index)}
                onKeyDown={(e) => keyPressHandler(e, 'dot', index)}
                role="button"
              >
                {animationState.position === index &&
                  breakpoint != 'sm' &&
                  breakpoint != 'xs' ? (
                  <HeroDotTimer>
                    <Timer
                      start={animationState.play}
                      duration={transitionDelay}
                      size={0}
                      stroke={0}
                      endCallback={animationState.play ? moveRight : undefined}
                    />
                  </HeroDotTimer>
                ) : (
                  ''
                )}
              </HeroDots>
            ))}
          </HeroControls>
        </HeroControlsParent>
      </HeroParent>
      <Breakpoint onBreakpointChange={breakpointCallback} />
    </>
  ) : (
    children
  )
}

HeroCarousel.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
  timerAction: PropTypes.bool,
  slideCallback: PropTypes.func,
  lazyLoad: PropTypes.bool,
  className: PropTypes.string,
  id: PropTypes.string,
  transitionDelay: PropTypes.number,
  size: PropTypes.oneOf(['sm', 'lg']),
  showArrows: PropTypes.bool,
  customCSS: PropTypes.string,
  type: PropTypes.oneOf(['standard', '7030']),
  height: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.string,
  ]),
}

export default HeroCarousel
