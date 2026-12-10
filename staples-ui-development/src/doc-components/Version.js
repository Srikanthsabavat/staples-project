import React from 'react'
import styled from 'styled-components'
import packageData from '../../package.json'
import { typography } from '../styles/fonts'
import { tokens } from '../styles/tokens'

const StyledVersion = styled.div`
  color: ${tokens.brand_staples_blue};
  font-family: ${typography.type.motiva_bold};
  font-style: italic;
`

export const Version = () => (
  <StyledVersion>Staples UI version {packageData.version}</StyledVersion>
)