import PropTypes from 'prop-types'
import React, { useState } from 'react'
import { useCustomContext, QuantityContext } from '../../../utility/useCustomContext'
import { ContainerWrapper, ErrorMessage } from '../Quantity.styles'

export const Container = ({ children = null }) => {
  const [focus, setFocus] = useState(false)
  const { errorMessage, disabled, errorPosition, width, showQtyButton } = useCustomContext(QuantityContext)
  return (
    <ContainerWrapper
      data-sui
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      focus={focus}
      width={width}
      showQtyButton={showQtyButton}
      disabled={disabled}
    >
      {children}
      {errorMessage && (
        <ErrorMessage errorPosition={errorPosition}>
          {errorMessage}
        </ErrorMessage>
      )}
    </ContainerWrapper>
  )
}

Container.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]).isRequired,
}