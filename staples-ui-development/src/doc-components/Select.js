import React from 'react'
import styled from 'styled-components'
import { tokens } from '../styles/tokens'

const SelectButton = styled.button`
  text-align: center;
  font-size: 12px;
  padding: 10px;
  margin: 10px;
  border: 2px solid ${tokens.color_red_600};
  color: ${props => props.active ? tokens.color_white : tokens.color_red_600};
  background: ${props => props.active ? tokens.color_red_600 : tokens.color_white};
  border-radius: 10px;
`

export const Select = (props) => {
  return (
    <SelectButton {...props}>{props.children}</SelectButton>
  )
}