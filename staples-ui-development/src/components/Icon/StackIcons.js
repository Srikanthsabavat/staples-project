import PropTypes from 'prop-types'
import React from 'react'
import { Double } from './DoubleIcon.styles'

export function StackIcons({ children, id = null, size = null, ...rest }) {
  const childIcons = React.Children.toArray(children)
  const resolvedSize = size || childIcons[0]?.props.size

  return <Double
    {...rest}
    id={id}
    size={resolvedSize}
    data-sui
  >{children}</Double>
}

StackIcons.propTypes = {
  children: PropTypes.node.isRequired,
  id: PropTypes.string,
  size: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
}
