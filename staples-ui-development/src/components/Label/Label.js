import PropTypes from 'prop-types'
import React from 'react'
import { StyledLabel } from './Label.styles'

/** Component **/
export function Label({
  title = '',
  customCSS = null,
  id = '',
  ...rest
}) {
  const { variant, children } = rest
  return (
    <StyledLabel
      role="figure"
      aria-label={title}
      title={title}
      variant={variant}
      customCSS={customCSS}
      id={id}
      {...rest}
      data-sui
      style={{
        height: '16px',
      }}
    >
      {children}
    </StyledLabel>
  )
}

/** Props **/

Label.propTypes = {
  children: PropTypes.string.isRequired,
  title: PropTypes.string,
  variant: PropTypes.oneOf(['alert', 'info', 'danger', 'rewards']).isRequired,
  customCSS: PropTypes.string,
  id: PropTypes.string,
}
