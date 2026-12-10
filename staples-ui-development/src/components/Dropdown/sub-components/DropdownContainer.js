import PropTypes from 'prop-types'
import React, { useState } from 'react'
import {
  useCustomContext,
  DropdownContext,
} from '../../../utility/useCustomContext'
import { StyledDropdownContainer } from '../Dropdown.styles'

export const DropdownContainer = ({
  children = null,
  id = '',
  customCSS = null,
}) => {
  const [focus, setFocus] = useState(false)
  const { disabled, wrapperRef, dropDownType } =
    useCustomContext(DropdownContext)
  return (
    <StyledDropdownContainer
      disabled={disabled}
      {...(disabled && { 'aria-disabled': true })}
      data-sui
      id={id}
      customCSS={customCSS}
      dropDownType={dropDownType}
      ref={wrapperRef}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      focus={focus}
    >
      {children}
    </StyledDropdownContainer>
  )
}

DropdownContainer.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  disabled: PropTypes.bool,
  id: PropTypes.string,
  customCSS: PropTypes.string,
}
