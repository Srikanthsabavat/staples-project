import PropTypes from 'prop-types'
import React, { useRef, useEffect, useState } from 'react'
import CheckCircleIcon from '../../icons/check-circle'
import CloseIcon from '../../icons/close'
import ErrorSquareIcon from '../../icons/error-square'
import ErrorSquareOutlineIcon from '../../icons/error-square-outline'
import InfoBubbleIcon from '../../icons/info-bubble'
import InfoBubbleFilledIcon from '../../icons/info-bubble-filled'
import PositiveFilledIcon from '../../icons/positive-filled'
import WarningTriangleIcon from '../../icons/warning-triangle'
import WarningTriangleFilledIcon from '../../icons/warning-triangle-filled'
import { stopProp } from '../../utility/helpers'
import {
  StyledNotificationBubble,
  StyledIconWrapper,
  StyledContent,
  StyledBtn,
  StyledWrapper,
} from './NotificationBubble.styles'

const colorType = (variant) => {
  switch (variant) {
    case 'success':
      return 'color_green_600'
    case 'warning':
      return 'color_orange_500'
    case 'failure':
      return 'color_red_600'
    case 'info':
    default:
      return 'color_blue_500'
  }
}
const iconType = (variant) => {
  switch (variant) {
    case 'success':
      return CheckCircleIcon
    case 'warning':
      return WarningTriangleIcon
    case 'failure':
      return ErrorSquareOutlineIcon
    default:
      return InfoBubbleIcon
  }
}
const filledIconType = (variant) => {
  switch (variant) {
    case 'success':
      return PositiveFilledIcon
    case 'warning':
      return WarningTriangleFilledIcon
    case 'failure':
      return ErrorSquareIcon
    default:
      return InfoBubbleFilledIcon
  }
}
export function NotificationBubble({
  alignItem = 'center',
  maxWidth = false,
  showCloseBtn = false,
  onClose = () => { },
  id = null,
  customCSS = null,
  textSize = 'lg',
  isCustomIcon = false,
  textColor = 'color_text_primary',
  isAnimate = false,
  noBorder = false,
  ...rest
}) {
  const { variant, children } = rest
  const NotificationIcon = noBorder ? filledIconType(variant) : iconType(variant)

  const ref = useRef(null)
  const [maxHeight, setMaxHeight] = useState(0)
  const [countInTimeout, setCountInTimeout] = useState(0)

  useEffect(() => {
    if (isAnimate) {
      setTimeout(() => {
        setCountInTimeout(maxHeight) // count is 0 here
      }, 1000)
      setMaxHeight(ref && ref.current && ref.current.clientHeight * 2) // Update height to be 1 after timeout is scheduled
    }
  }, [maxHeight, isAnimate])

  const closeHandler = (event) => {
    stopProp(event)
    onClose()
  }

  return (
    <StyledWrapper
      data-sui
      role="alert"
      aria-label="Notification Bubble"
      isAnimate={isAnimate}
      style={{ ...(isAnimate ? { maxHeight: `${countInTimeout}px` } : null) }}
    >
      <StyledNotificationBubble
        {...rest}
        {...(id && { id })}
        {...(customCSS && { customCSS })}
        color={textColor}
        variant={variant}
        textSize={textSize}
        maxWidth={maxWidth}
        alignItem={alignItem}
        ref={ref}
        {...(noBorder && { noBorder })}
      >
        {!isCustomIcon ? (
          <>
            <StyledIconWrapper>
              <NotificationIcon
                size={18}
                color={colorType(variant)}
              />
            </StyledIconWrapper>
            <StyledContent textSize={textSize}>{children}</StyledContent>
          </>
        ) : (
          children
        )}

        {showCloseBtn && (
          <StyledBtn
            aria-label="Close Notification"
            onClick={closeHandler}
          >
            <CloseIcon
              size={16}
              color="color_gray_400"
            />
          </StyledBtn>
        )}
      </StyledNotificationBubble>
    </StyledWrapper>
  )
}

NotificationBubble.propTypes = {
  variant: PropTypes.oneOf(['info', 'success', 'warning', 'failure'])
    .isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  maxWidth: PropTypes.bool,
  showCloseBtn: PropTypes.bool,
  onClose: PropTypes.func,
  id: PropTypes.string,
  customCSS: PropTypes.string,
  textSize: PropTypes.oneOf(['lg', 'md']),
  isCustomIcon: PropTypes.bool,
  textColor: PropTypes.string,
  isAnimate: PropTypes.bool,
  noBorder: PropTypes.bool,
}
