/* eslint-disable react/prop-types */
/* eslint-disable react/destructuring-assignment */
import PropTypes from 'prop-types'
import React, { useContext } from 'react'
import { StyledColumn, StyledRow, StyledContainer } from './Grid.styles'

const NoMarginContext = React.createContext(false)

export const Row = ({
  children = null,
  align = '',
  ...props
}) => {
  const noMargin = useContext(NoMarginContext)
  return <StyledRow
    noMargin={noMargin}
    justifyContent={align}
    {...props}
    data-sui
  >{children}</StyledRow>
}

Row.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  align: PropTypes.string,
}

export const Column = ({
  children = null,
  ...props
}) => {
  const noMargin = useContext(NoMarginContext)
  return <StyledColumn
    noMargin={noMargin}
    {...props}
    data-sui
  >{children}</StyledColumn>
}

Column.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
}


export const Container = ({
  id = null,
  children = null,
  noMargin = false,
  customCSS = null,
  ...props
}) => (
  <NoMarginContext.Provider value={noMargin}>
    <StyledContainer
      customCSS={customCSS}
      id={id}
      {...props}
      data-sui
    >
      {children}
    </StyledContainer>
  </NoMarginContext.Provider>
)

Container.propTypes = {
  id: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  noMargin: PropTypes.bool,
  customCSS: PropTypes.string,
}
