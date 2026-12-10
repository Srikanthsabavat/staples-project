import PropTypes from 'prop-types'
import React from 'react'
import ErrorSquareIcon from '../../icons/error-square'
import WarningTriangleIcon from '../../icons/warning-triangle'
import { ErrorText, ErrorWrapper } from './ErrorMessage.styles'

export function ErrorMessage({
  size = 'sm',
  children = '',
  customCSS = '',
  id = null,
  color = 'color_red_600',
  errorRef = null,
  ariaHidden = true,
  fieldNotificationType = 'error',
  height = null,
}) {
  const NotificationIcon = fieldNotificationType === 'error'
    ? ErrorSquareIcon
    : WarningTriangleIcon
  const notificationIconColor = fieldNotificationType
    ? fieldNotificationType === 'error'
      ? 'color_red_600'
      : 'color_yellow_600'
    : color

  return (
    <ErrorWrapper
      customCSS={customCSS}
      size={size}
      color={color}
      id={id}
      ref={errorRef}
      {...(ariaHidden
        ? {
            'aria-hidden': 'true',
          }
        : {
            tabIndex: '0',
            role: 'alert',
          })}
      data-sui
      style={height ? { height: `${height}px` } : {}}
    >
      <div>
        <NotificationIcon
          size={15}
          color={notificationIconColor}
        />
      </div>
      <ErrorText
        color={color}
        size={size}
      >
        {children}
      </ErrorText>
    </ErrorWrapper>
  )
}

ErrorMessage.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  ariaHidden: PropTypes.bool,
  customCSS: PropTypes.string,
  id: PropTypes.string,
  color: PropTypes.string,
  errorRef: PropTypes.oneOfType([
    PropTypes.func,
    PropTypes.shape({ current: PropTypes.elementType }),
  ]),
  fieldNotificationType: PropTypes.oneOf(['error', 'warning']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  height: PropTypes.number,
}
