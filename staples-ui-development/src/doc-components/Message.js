import React from 'react'
import styled from 'styled-components'
import { tokens } from '../styles/tokens'

const Centered = styled.div`
  text-align: center;
  font-size: 12px;
  padding: 10px;
  margin: 10px;
  border: 2px solid ${tokens.color_red_600};
  color: ${tokens.color_red_600};
  background: white;
`

export const Message = (props) => {
  return (
    <Centered>{props.children}</Centered>
  )
}