import styled from 'styled-components'

export const Toggle = styled.div`
  cursor: pointer;
  height: ${(props) => props.size}px;
  width: ${(props) => props.size}px;
  ${(props) => props.customCSS}
`
