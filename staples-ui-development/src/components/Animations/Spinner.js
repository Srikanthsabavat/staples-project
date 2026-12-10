/* eslint-disable react/destructuring-assignment */
/* eslint-disable react/prop-types */
import PropTypes from 'prop-types'
import React from 'react'
import { SpinnerWrapper, ThemedSpinner } from './Spinner.styles'

/** Component **/

export function Spinner({
  size = 'sm',
  color = 'brand_primary',
  altText = 'loading animation',
  customCSS = null,
  id = '',
  ...props
}) {
  return (
    <SpinnerWrapper
      data-sui
      role="alert"
      aria-busy="true"
      aria-label={altText}
      size={size}
      customCSS={customCSS}
      id={id}
    >
      <ThemedSpinner
        size={size}
        color={color}
        {...props}
      />
    </SpinnerWrapper>
  )
}

/** Props **/

Spinner.propTypes = {
  size: PropTypes.oneOf(['xs', 'sm', 'lg']),
  color: PropTypes.string,
  altText: PropTypes.string,
  customCSS: PropTypes.string,
  id: PropTypes.string,
}
