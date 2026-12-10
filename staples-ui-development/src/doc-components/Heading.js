import PropTypes from 'prop-types'
import React from 'react'
import styled from 'styled-components'

const StyledHeading = styled.h1`
margin: 40px 0 8px;
padding: 0;
cursor: text;
font-size: 32px;
font-weight: 900;
font-family: "Nunito Sans",-apple-system,".SFNSText-Regular","San Francisco",BlinkMacSystemFont,"Segoe UI","Helvetica Neue",Helvetica,Arial,sans-serif;
`

export const Heading = ({ children = 'Heading' }) => {
  return (
    <StyledHeading>
      {children}
    </StyledHeading>
  )
}

Heading.propTypes = {
  children: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
}