import PropTypes from 'prop-types'
import React from 'react'
import { GridContainer, CardWrapper } from './UtilityGrid.styles'

/** Component **/

export function UtilityGrid({
  customCSS = null,
  id = null,
  children = null,
}) {

  return (<GridContainer
    data-sui
    id={id}
    customCSS={customCSS}
  >
    {children &&
      React.Children.toArray(children).map((item, index) => (
        <CardWrapper
          name={`grid-card-${index + 1}`}
          key={index}
        >
          {item}
        </CardWrapper>
      ))}
  </GridContainer>)
}

UtilityGrid.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  id: PropTypes.string,
  customCSS: PropTypes.string,
}
