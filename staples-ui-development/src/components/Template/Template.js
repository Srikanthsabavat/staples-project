import PropTypes from 'prop-types'
import React, { useState } from 'react'
import { StyledTemplate } from './Template.styles'

export function Template({
  children = null,
  customCSS = null,
  id = '',
  ...props
}) {
  const [active, setActive] = useState(false)

  return (<StyledTemplate
    active={active}
    customCSS={customCSS}
    id={id}
    {...props}
    data-sui
    onClick={() => setActive(!active)}
  >
    {children}
  </StyledTemplate>)
}

Template.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  customCSS: PropTypes.string,
  id: PropTypes.string,
}