import PropTypes from 'prop-types'
import React, { useState, useEffect, useRef } from 'react'
import CheckCircleIcon from '../../icons/check-circle'
import WarningTriangleIcon from '../../icons/warning-triangle'
import {
  StyledToastBar,
  IconWrapper,
  LongerMsgStyle,
  ShorterMsgStyle,
} from './ToastBar.styles'

const iconType = {
  info: {
    Icon: CheckCircleIcon,
    color: 'color_icon_inverse',
  },
  warning: {
    Icon: WarningTriangleIcon,
    color: 'color_icon_primary',
  },
  failure: {
    Icon: WarningTriangleIcon,
    color: 'color_icon_inverse',
  },
  success: {
    Icon: CheckCircleIcon,
    color: 'color_icon_primary',
  },
}

export function ToastBar({
  children = '',
  delay = 5000,
  onClose = () => { },
  variant = 'success',
  customCSS = null,
  id = '',
  marginTop = null,
  showAnimation = 1500,
  hideAnimation = 2500,
  secondLineMsg = '',
  ariaLabel = '',
  ...props
}) {
  const [visible, setVisible] = useState(true)
  const ToastIcon = iconType[variant].Icon

  const openTimer = useRef(null)
  const closeTimer = useRef(null)

  useEffect(() => {
    openTimer.current = setTimeout(() => {
      setVisible(false)
    }, delay + showAnimation)

    closeTimer.current = setTimeout(() => {
      onClose()
    }, delay + hideAnimation)

    return () => {
      clearTimeout(openTimer.current)
      clearTimeout(closeTimer.current)
    }
  }, [delay, hideAnimation, onClose, showAnimation])

  return (
    <StyledToastBar
      {...props}
      data-sui
      variant={variant}
      showAnimation={showAnimation}
      hideAnimation={hideAnimation}
      visible={visible}
      role="alert"
      customCSS={customCSS}
      id={id}
      marginTop={marginTop}
      aria-label={ariaLabel}
    >
      <IconWrapper>
        <ToastIcon
          size={20}
          color={iconType[variant].color}
        />
      </IconWrapper>
      <span {...(ariaLabel && { 'aria-hidden': true })}>
        {children}
        {secondLineMsg.length >= 10 && (
          <>
            <br />
            <LongerMsgStyle>{secondLineMsg}</LongerMsgStyle>
          </>
        )}
      </span>
      {secondLineMsg.length < 10 && (
        <ShorterMsgStyle>{secondLineMsg}</ShorterMsgStyle>
      )}
    </StyledToastBar>
  )
}

ToastBar.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  delay: PropTypes.number,
  onClose: PropTypes.func,
  variant: PropTypes.oneOf(['success', 'failure', 'warning', 'info']),
  customCSS: PropTypes.string,
  id: PropTypes.string,
  marginTop: PropTypes.number,
  showAnimation: PropTypes.number,
  hideAnimation: PropTypes.number,
  secondLineMsg: PropTypes.string,
  ariaLabel: PropTypes.string,
}
