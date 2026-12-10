import PropTypes from 'prop-types'
import React from 'react'
import { StyledTabContentContainer } from '../Tabs.styles'

export const TabContentContainer = ({
  children = '',
  id = '',
}) => {
  return (
    <StyledTabContentContainer
      data-sui
      id={id}
    >
      {children}
    </StyledTabContentContainer>
  )
}

TabContentContainer.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  id: PropTypes.string,
}
