import React from 'react'
import styled from 'styled-components'
import { tokens } from '../styles/tokens'

const StyledPage = styled.div`
  padding: 24px;
  width: 100%;

  kbd {
    color: ${tokens.color_blue_500};
  }
`

export const Page = (props) => {
  return (
    <StyledPage>{props.children}</StyledPage>
  )
}
