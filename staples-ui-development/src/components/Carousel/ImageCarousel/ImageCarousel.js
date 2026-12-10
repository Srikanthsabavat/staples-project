import PropTypes from 'prop-types'
import React, {
  useState,
  forwardRef,
  useImperativeHandle,
  useCallback,
  useEffect,
} from 'react'
import CaretLeftIcon from '../../../icons/caret-left'
import CaretRightIcon from '../../../icons/caret-right'
import PlayIcon from '../../../icons/play'
import { omitNativeElementProps } from '../../../utility/reactChildren'
import { Image as SUIImage } from '../../Image/Image'
import { Swipe } from '../../Swipe/Swipe'
import { Arrow } from '../common/Arrow/Arrow'

import {
  CarouselWrapper,
  ImageContainer,
  Image,
  SudoImage,
  DotsWrapper,
  Dot,
  PlayOverlay,
  PlayIconWrapper,
  Ripple,
} from './ImageCarousel.styles'

export const ImageCarousel = forwardRef(
  (
    {
      initialPosition = 0,
      onPositionChange = null,
      showArrows = true,
      showDots = true,
      children = [],
      preRenderRange = 0,
      onPlay = null,
    },
    ref
  ) => {
    const [currentIndex, setCurrentIndex] = useState(initialPosition)
    const [renderedIndices, setRenderedIndices] = useState(new Set([0]))
    const [ripples, setRipples] = useState([])

    // Notify parent (if provided) when the current index changes.
    useEffect(() => {
      if (onPositionChange) onPositionChange(currentIndex)
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentIndex])

    // Track which slides should remain rendered for lazy render.
    useEffect(() => {
      setRenderedIndices((prev) => {
        const newRendered = new Set(prev)

        for (let i = 0; i <= currentIndex; i++) {
          newRendered.add(i)
        }

        return newRendered
      })
    }, [currentIndex])

    // Update current index with bounds checking.
    const updatePosition = useCallback(
      (targetIndex) => {
        let newIndex = parseInt(targetIndex, 10)
        if (isNaN(newIndex)) newIndex = 0
        if (newIndex < 0) newIndex = children.length - 1
        if (newIndex >= children.length) newIndex = 0
        setCurrentIndex(newIndex)
      },
      [children.length]
    )

    const nextSlide = () => updatePosition(currentIndex + 1)
    const prevSlide = () => updatePosition(currentIndex - 1)

    useImperativeHandle(
      ref,
      () => ({
        setPosition: updatePosition,
      }),
      [updatePosition]
    )

    // Lazy Render: Only show images within preRenderRange or those already rendered
    const shouldRenderSlide = (index) => {
      const diff = Math.abs(index - currentIndex)
      return diff <= preRenderRange || renderedIndices.has(index)
    }

    const onPlayClick = (e, i) => {
      const overlay = e.currentTarget // Ensure this element is positioned relative.
      const rippleSize = Math.max(overlay.clientWidth, overlay.clientHeight)
      const offsetX = Number.isFinite(e.nativeEvent.offsetX) ? e.nativeEvent.offsetX : 0
      const offsetY = Number.isFinite(e.nativeEvent.offsetY) ? e.nativeEvent.offsetY : 0
      const x = offsetX - rippleSize + 46 // / 2;
      const y = offsetY - rippleSize + 46 // / 2;
      const newRipple = { x, y, size: rippleSize, key: Date.now() }

      setRipples((prev) => [...prev, newRipple])
      onPlay(i)
      // Clean up the ripple after animation
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.key !== newRipple.key))
      }, 600)
    }

    const findMediaElement = (children) => {
      const childrenArray = React.Children.toArray(children)

      for (const child of childrenArray) {
        if (React.isValidElement(child)) {
          if (
            child.props?.mediaType ||
            child.type === 'img' ||
            child.type === SUIImage ||
            child.props?.src ||
            child.props?.srcSet
          ) {
            return child
          }

          // If the element has children, search inside them recursively
          if (child.props?.children) {
            const nestedMedia = findMediaElement(child.props.children)
            if (nestedMedia) return nestedMedia
          }
        }
      }

      return null
    }

    const getMediaType = (mediaElement) => mediaElement?.props?.mediaType

    return (
      <CarouselWrapper
        data-sui
        data-testid="carousel-wrapper"
      >
        <Arrow
          iconDirection="caret-left"
          direction="left"
          onClick={prevSlide}
          left="10px"
          size="md"
          top="50%"
          showControls={showArrows}
          role="button"
          tabIndex="0"
          aria-label="Show previous image"
          showArrows={showArrows}
          data-testid="left-arrow"
        >
          <CaretLeftIcon
            size={16}
            color="medium_gray"
          />
        </Arrow>
        <Arrow
          iconDirection="caret-right"
          direction="right"
          onClick={nextSlide}
          right="10px"
          size="md"
          top="50%"
          showControls={showArrows}
          role="button"
          tabIndex="0"
          aria-label="Show next image"
          showArrows={showArrows}
          data-testid="right-arrow"
        >
          <CaretRightIcon
            size={16}
            color="medium_gray"
          />
        </Arrow>

        <Swipe
          onSwipeBack={prevSlide}
          onSwipeForward={nextSlide}
        >
          <ImageContainer
            currentIndex={currentIndex}
            numImages={children.length}
          >
            {React.Children.toArray(children).map((child, index) => {
              const mediaElement = findMediaElement(child)
              const mediaType = getMediaType(mediaElement)
              return shouldRenderSlide(index) ? (
                <Image
                  id={`image-container-${index}`}
                  aria-label={`image-desc-${index}`}
                  aria-hidden={index === currentIndex ? false : true}
                  role="group"
                  numImages={children.length}
                  key={index}
                >
                  {omitNativeElementProps(child, ['mediaType'])}
                  {mediaType === 'video' && (
                    <PlayOverlay
                      data-testid={`play-overlay-${index}`}
                      numImages={children.length}
                      onClick={(e) => onPlayClick(e, index)}
                    >
                      <PlayIconWrapper>
                        <PlayIcon
                          color="color_white"
                          size={40}
                        />
                        {ripples.map((ripple) => (
                          <Ripple
                            data-testid="ripple"
                            key={ripple.key}
                            style={{
                              width: ripple.size,
                              height: ripple.size,
                              top: ripple.y,
                              left: ripple.x,
                            }}
                          />
                        ))}
                      </PlayIconWrapper>
                    </PlayOverlay>
                  )}
                </Image>
              ) : (
                <SudoImage
                  numImages={React.Children.toArray(children).length}
                  key={index}
                />
              )
            })}
          </ImageContainer>
        </Swipe>

        <DotsWrapper
          showDots={showDots}
          aria-hidden={true}
          data-testid="dots-wrapper"
        >
          {React.Children.toArray(children).map((_, index) => (
            <Dot
              key={index}
              isActive={index === currentIndex}
              onClick={() => updatePosition(index)}
            />
          ))}
        </DotsWrapper>
      </CarouselWrapper>
    )
  }
)

ImageCarousel.propTypes = {
  initialPosition: PropTypes.number,
  onPositionChange: PropTypes.func,
  showArrows: PropTypes.bool,
  showDots: PropTypes.bool,
  preRenderRange: PropTypes.number,
  children: PropTypes.node,
  onPlay: PropTypes.func,
}
