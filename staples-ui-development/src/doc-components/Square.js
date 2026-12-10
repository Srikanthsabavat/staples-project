import PropTypes from 'prop-types'
import React from 'react'
import styled from 'styled-components'
import { tokens } from '../styles/tokens'

const StyledSquare = styled.div`
  height: ${props => props.size}px;
  width: ${props => props.size}px;
  background: ${props => tokens[props.color]};
  margin: 6px;
`

export const Square = ({
  size = 100,
  color = 'color_navy_300',
  ...props
}) => (
  <StyledSquare
    size={size}
    color={color}
    {...props}
  />
)

Square.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  size: PropTypes.number,
  color: PropTypes.string,
}