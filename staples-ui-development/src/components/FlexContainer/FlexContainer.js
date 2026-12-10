import PropTypes from 'prop-types'
import React from 'react'
import { StyledFlexContainer } from './FlexContainer.styles'

export function FlexContainer({
  children = null,
  customCSS = null,
  id = null,
  vertical = 'center',
  horizontal = 'left',
  ...props
}) {
  return (
    <StyledFlexContainer
      customCSS={customCSS}
      id={id}
      vertical={vertical}
      horizontal={horizontal}
      {...props}
      data-sui
    >
      {children}
    </StyledFlexContainer>)
}

FlexContainer.propTypes = {
  id: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  customCSS: PropTypes.string,
  vertical: PropTypes.oneOf(['start', 'center', 'end']),
  horizontal: PropTypes.oneOf(['left', 'center', 'right', 'space-evenly', 'space-between']),
}